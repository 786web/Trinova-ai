import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
type Provider = { name: string; endpoint: string; key: string; model: string; format: "openai" | "gemini" };

function providers(): Provider[] {
  const list: Provider[] = [];
  if (process.env.GROQ_API_KEY && process.env.GROQ_FREE_MODEL) list.push({
    name: "Groq", endpoint: "https://api.groq.com/openai/v1/chat/completions",
    key: process.env.GROQ_API_KEY, model: process.env.GROQ_FREE_MODEL, format: "openai"
  });
  if (process.env.OPENROUTER_API_KEY && process.env.OPENROUTER_FREE_MODEL?.endsWith(":free")) list.push({
    name: "OpenRouter", endpoint: "https://openrouter.ai/api/v1/chat/completions",
    key: process.env.OPENROUTER_API_KEY, model: process.env.OPENROUTER_FREE_MODEL, format: "openai"
  });
  if (process.env.GEMINI_API_KEY && process.env.GEMINI_FREE_MODEL) list.push({
    name: "Gemini", endpoint: `https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_FREE_MODEL}:generateContent`,
    key: process.env.GEMINI_API_KEY, model: process.env.GEMINI_FREE_MODEL, format: "gemini"
  });
  return list;
}

async function callProvider(p: Provider, prompt: string) {
  const system = "You are MAXIMUS, CEO of AI ARMY CORPORATION. Be a careful technical project manager. Break requests into clear tasks, explain dependencies, never claim an action happened unless a connected tool confirms it. Ask for approval before production deployments, destructive changes, database migrations or domain changes. Never suggest paid models or bypass provider limits.";
  const response = p.format === "gemini"
    ? await fetch(`${p.endpoint}?key=${encodeURIComponent(p.key)}`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts: [{ text: prompt }] }] }),
        signal: AbortSignal.timeout(25000)
      })
    : await fetch(p.endpoint, {
        method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${p.key}` },
        body: JSON.stringify({ model: p.model, messages: [{ role: "system", content: system }, { role: "user", content: prompt }], temperature: 0.25 }),
        signal: AbortSignal.timeout(25000)
      });
  if (!response.ok) throw new Error(`${p.name} returned HTTP ${response.status}`);
  const data = await response.json();
  const answer = p.format === "gemini" ? data.candidates?.[0]?.content?.parts?.map((x: {text?: string}) => x.text ?? "").join("\n") : data.choices?.[0]?.message?.content;
  if (!answer) throw new Error(`${p.name} returned an empty response`);
  return answer as string;
}

export async function POST(request: NextRequest) {
  const url = process.env.SUPABASE_URL;
  const anon = process.env.SUPABASE_ANON_KEY;
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!url || !anon || !token) return NextResponse.json({ error: "Sign in with the configured Supabase workspace before using MAXIMUS." }, { status: 401 });
  const auth = await fetch(`${url}/auth/v1/user`, { headers: { apikey: anon, Authorization: `Bearer ${token}` }, cache: "no-store" });
  if (!auth.ok) return NextResponse.json({ error: "Your session is invalid or expired. Please sign in again." }, { status: 401 });
  const body = await request.json().catch(() => null);
  const prompt = typeof body?.prompt === "string" ? body.prompt.trim().slice(0, 12000) : "";
  if (!prompt) return NextResponse.json({ error: "Enter a command first." }, { status: 400 });
  const pool = providers();
  if (!pool.length) return NextResponse.json({ error: "No free AI provider is configured. Add eligible free-tier keys and explicit free model IDs in server environment settings. No paid model will be used." }, { status: 503 });
  const failures: string[] = [];
  for (const provider of pool) {
    try {
      const answer = await callProvider(provider, prompt);
      return NextResponse.json({ answer, provider: provider.name, model: provider.model, mode: "free-provider-pool" });
    } catch (error) {
      failures.push(`${provider.name}: ${error instanceof Error ? error.message : "request failed"}`);
    }
  }
  return NextResponse.json({ error: "All configured free providers are currently unavailable. Retry later; no paid fallback was attempted.", details: failures }, { status: 503 });
}
