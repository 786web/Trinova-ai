import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
type Provider = { name: string; endpoint: string; key: string; model: string; format: "openai" | "gemini" };

function readKeys(prefix: "GROQ" | "GEMINI"): string[] {
  const plural = process.env[`${prefix}_API_KEYS`] ?? "";
  const numbered = [1, 2, 3, 4].map((n) => process.env[`${prefix}_API_KEY_${n}`] ?? "");
  const legacy = process.env[`${prefix}_API_KEY`] ?? "";
  return Array.from(new Set([...plural.split(/[\\n,;]+/), ...numbered, legacy].map((key) => key.trim()).filter(Boolean)));
}

function providers(): Provider[] {
  const list: Provider[] = [];
  const groqModel = process.env.GROQ_FREE_MODEL;
  if (groqModel) { const keys = readKeys("GROQ"); for (let index = 0; index < keys.length; index++) { const key = keys[index]; list.push({ name: `Groq key ${index + 1}`, endpoint: "https://api.groq.com/openai/v1/chat/completions", key, model: groqModel, format: "openai" }); } }
  if (process.env.OPENROUTER_API_KEY && process.env.OPENROUTER_FREE_MODEL?.endsWith(":free")) list.push({ name: "OpenRouter", endpoint: "https://openrouter.ai/api/v1/chat/completions", key: process.env.OPENROUTER_API_KEY, model: process.env.OPENROUTER_FREE_MODEL, format: "openai" });
  const geminiModel = process.env.GEMINI_FREE_MODEL;
  if (geminiModel) { const keys = readKeys("GEMINI"); for (let index = 0; index < keys.length; index++) { const key = keys[index]; list.push({ name: `Gemini key ${index + 1}`, endpoint: `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent`, key, model: geminiModel, format: "gemini" }); } }
  return list;
}

async function callProvider(p: Provider, prompt: string) {
  const system = "You are MAXIMUS, CEO of AI ARMY CORPORATION. Act as an orchestrator: understand the goal, make a numbered plan, identify the specialist departments needed, list required integrations and approvals, and state what can actually be executed. Never claim an action happened unless a connected tool confirms it. Ask for approval before production deployments, destructive changes, database migrations or domain changes. Never use paid models or bypass provider limits.";
  const response = p.format === "gemini"
    ? await fetch(`${p.endpoint}?key=${encodeURIComponent(p.key)}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts: [{ text: prompt }] }] }), signal: AbortSignal.timeout(25000) })
    : await fetch(p.endpoint, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${p.key}` }, body: JSON.stringify({ model: p.model, messages: [{ role: "system", content: system }, { role: "user", content: prompt }], temperature: 0.25 }), signal: AbortSignal.timeout(25000) });
  if (!response.ok) { const error = new Error(`${p.name} returned HTTP ${response.status}`) as Error & { status?: number }; error.status = response.status; throw error; }
  const data = await response.json();
  const answer = p.format === "gemini" ? data.candidates?.[0]?.content?.parts?.map((x: { text?: string }) => x.text ?? "").join("\n") : data.choices?.[0]?.message?.content;
  if (!answer) throw new Error(`${p.name} returned an empty response`);
  return answer as string;
}

export async function POST(request: NextRequest) {
  const url = process.env.SUPABASE_URL;
  const anon = process.env.SUPABASE_ANON_KEY;
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!url || !anon || !token) return NextResponse.json({ error: "Supabase is not configured. Sign in after the workspace credentials are added." }, { status: 503 });

  const auth = await fetch(`${url}/auth/v1/user`, { headers: { apikey: anon, Authorization: `Bearer ${token}` }, cache: "no-store" });
  if (!auth.ok) return NextResponse.json({ error: "Your session is invalid or expired. Please sign in again." }, { status: 401 });

  const body = await request.json().catch(() => null);
  const prompt = typeof body?.prompt === "string" ? body.prompt.trim().slice(0, 12000) : "";
  if (!prompt) return NextResponse.json({ error: "Enter a command first." }, { status: 400 });

  // Persist the request first. RLS ensures it belongs to the signed-in user.
  const taskResponse = await fetch(`${url}/rest/v1/tasks`, {
    method: "POST",
    headers: { apikey: anon, Authorization: `Bearer ${token}`, "Content-Type": "application/json", Prefer: "return=representation" },
    body: JSON.stringify({ title: prompt.slice(0, 180), instruction: prompt, department_id: "executive", status: "queued", priority: "normal" }),
    cache: "no-store"
  });
  if (!taskResponse.ok) return NextResponse.json({ error: "Could not save this command to the workspace task queue. Apply the Supabase database migration and try again." }, { status: 503 });
  const saved = await taskResponse.json();
  const taskId = saved?.[0]?.id as string | undefined;
  if (!taskId) return NextResponse.json({ error: "The task queue did not return a task ID." }, { status: 503 });

  const pool = providers();
  if (!pool.length) return NextResponse.json({ taskId, status: "queued", error: "Task saved. No free AI provider is configured yet; it will remain queued until an eligible free provider is added. No paid model will be used." }, { status: 202 });

  const failures: string[] = [];
  for (const provider of pool) {
    try {
      const answer = await callProvider(provider, prompt);
      await fetch(`${url}/rest/v1/tasks?id=eq.${encodeURIComponent(taskId)}`, {
        method: "PATCH",
        headers: { apikey: anon, Authorization: `Bearer ${token}`, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({ status: "review", result: { answer, provider: provider.name, model: provider.model }, updated_at: new Date().toISOString() }),
        cache: "no-store"
      });
      return NextResponse.json({ taskId, answer, provider: provider.name, model: provider.model, status: "review", mode: "free-provider-pool" });
    } catch (error) {
      failures.push(`${provider.name}: ${error instanceof Error ? error.message : "request failed"}`);
      // Do not rotate keys to evade provider rate limits. Keep the task queued on HTTP 429.
      if (typeof error === "object" && error !== null && "status" in error && (error as { status?: number }).status === 429) break;
    }
  }
  return NextResponse.json({ taskId, status: "queued", error: "Task saved. All configured free providers are unavailable right now; retry later. No paid fallback was attempted.", details: failures }, { status: 202 });
}
