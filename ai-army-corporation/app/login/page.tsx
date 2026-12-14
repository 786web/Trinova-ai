"use client";
import { useState } from "react";
import Link from "next/link";
import { Bot, ArrowLeft, Loader2, ShieldCheck } from "lucide-react";
export default function LoginPage(){
 const [mode,setMode]=useState<"signin"|"signup">("signin");
 const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
 const [busy,setBusy]=useState(false); const [message,setMessage]=useState("");
 async function submit(){
  setMessage("");
  if(!email.trim()||password.length<8){setMessage("Enter a valid email and a password with at least 8 characters.");return;}
  const base=process.env.NEXT_PUBLIC_SUPABASE_URL; const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if(!base||!key){setMessage("Supabase public URL and anon key are not configured yet. Add them to the Vercel environment before signing in.");return;}
  setBusy(true);
  try{
   const endpoint=mode==="signup"?"/auth/v1/signup":"/auth/v1/token?grant_type=password";
   const response=await fetch(base.replace(/\/$/,"")+endpoint,{method:"POST",headers:{"Content-Type":"application/json",apikey:key},body:JSON.stringify({email:email.trim(),password})});
   const data=await response.json();
   if(!response.ok) throw new Error(data.msg||data.message||data.error_description||data.error||"Authentication failed");
   if(data.access_token){localStorage.setItem("ai_army_access_token",data.access_token);if(data.refresh_token)localStorage.setItem("ai_army_refresh_token",data.refresh_token);window.location.href="/";}
   else setMessage("Account created. Check your email for the verification link, then sign in.");
  }catch(e){setMessage(e instanceof Error?e.message:"Unable to sign in.");}
  finally{setBusy(false);}
 }
 return <main className="grid-bg flex min-h-screen items-center justify-center p-4"><div className="w-full max-w-md"><Link href="/" className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-amber-200"><ArrowLeft size={14}/> Back to command center</Link><div className="panel mt-5 rounded-2xl p-6 md:p-8"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-200 to-amber-600 text-black"><Bot size={25}/></div><div className="mt-5 text-[10px] font-bold tracking-[.2em] text-amber-200">AI ARMY CORPORATION</div><h1 className="mt-2 text-2xl font-bold">{mode==="signin"?"Welcome back":"Create workspace account"}</h1><p className="mt-2 text-xs leading-5 text-slate-400">Secure workspace authentication powered by your Supabase project.</p><div className="mt-6 flex rounded-lg border border-line bg-[#090E16] p-1"><button onClick={()=>{setMode("signin");setMessage("");}} className={`flex-1 rounded-md py-2 text-xs ${mode==="signin"?"bg-amber-300 text-black font-bold":"text-slate-400"}`}>Sign in</button><button onClick={()=>{setMode("signup");setMessage("");}} className={`flex-1 rounded-md py-2 text-xs ${mode==="signup"?"bg-amber-300 text-black font-bold":"text-slate-400"}`}>Create account</button></div><label className="mt-5 block text-xs text-slate-400">Email address</label><input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full rounded-lg border border-line bg-[#090E16] px-3 py-3 text-sm outline-none focus:border-amber-300/50" placeholder="you@example.com"/><label className="mt-4 block text-xs text-slate-400">Password</label><input type="password" autoComplete={mode==="signin"?"current-password":"new-password"} value={password} onChange={e=>setPassword(e.target.value)} onKeyDown={e=>e.key==="Enter"&&submit()} className="mt-2 w-full rounded-lg border border-line bg-[#090E16] px-3 py-3 text-sm outline-none focus:border-amber-300/50" placeholder="At least 8 characters"/><button disabled={busy} onClick={submit} className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-amber-300 py-3 text-xs font-bold text-black disabled:opacity-60">{busy&&<Loader2 size={15} className="animate-spin"/>}{mode==="signin"?"Sign in securely":"Create account"}</button>{message&&<div className="mt-4 rounded-lg border border-amber-300/20 bg-amber-300/[.05] p-3 text-xs leading-5 text-amber-100">{message}</div>}<div className="mt-5 flex gap-2 text-[10px] leading-5 text-slate-500"><ShieldCheck size={14} className="mt-0.5 shrink-0 text-emerald-300"/> Your password is sent directly to Supabase Auth over HTTPS and is not stored by this app.</div></div></div></main>;
}