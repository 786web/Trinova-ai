"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity, ArrowUpRight, Bot, Boxes, BriefcaseBusiness, CheckCircle2, ChevronDown, Loader2,
  CircleHelp, Command, Cpu, Database, Github, Globe2, LayoutDashboard, LockKeyhole,
  Menu, MessageSquareText, Play, Plus, Search, Settings2, ShieldCheck, Sparkles,
  TerminalSquare, Users, Workflow, X, Zap
} from "lucide-react";

const departments = [
  { name: "Executive & Strategy", count: 5, icon: BriefcaseBusiness, color: "text-amber-300" },
  { name: "Product & UI/UX", count: 7, icon: Sparkles, color: "text-violet-300" },
  { name: "Frontend Engineering", count: 8, icon: Globe2, color: "text-sky-300" },
  { name: "Backend & Database", count: 8, icon: Database, color: "text-emerald-300" },
  { name: "Ecommerce Systems", count: 6, icon: Boxes, color: "text-pink-300" },
  { name: "Cybersecurity", count: 7, icon: ShieldCheck, color: "text-red-300" },
  { name: "QA & Testing", count: 7, icon: CheckCircle2, color: "text-lime-300" },
  { name: "DevOps & Deployment", count: 7, icon: Workflow, color: "text-cyan-300" },
  { name: "SEO & Growth", count: 7, icon: ArrowUpRight, color: "text-orange-300" },
  { name: "Maintenance & Support", count: 8, icon: Settings2, color: "text-indigo-300" }
];
const initialTasks = [
  { id: 1, title: "Initialize AI Army workspace", dept: "Executive & Strategy", status: "Ready", priority: "High" },
  { id: 2, title: "Connect GitHub repository", dept: "DevOps & Deployment", status: "Waiting for setup", priority: "High" },
  { id: 3, title: "Configure secure AI provider gateway", dept: "Backend & Database", status: "API keys pending", priority: "Medium" }
];
const nav = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "CEO Command", icon: Command },
  { label: "AI Employees", icon: Users },
  { label: "Departments", icon: Boxes },
  { label: "Projects & Tasks", icon: Workflow },
  { label: "Engineering Studio", icon: TerminalSquare },
  { label: "Security Center", icon: ShieldCheck },
  { label: "Integrations", icon: Zap },
  { label: "Activity Logs", icon: Activity }
];
export default function Home() {
  const [active, setActive] = useState("Overview");
  const [command, setCommand] = useState("");
  const [tasks, setTasks] = useState(initialTasks);
  const [showTask, setShowTask] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [notice, setNotice] = useState("");
  const [aiAnswer, setAiAnswer] = useState("");
  const [selectedAgent, setSelectedAgent] = useState<{name:string;role:string;dept:string;task:string;color:string}|null>(null);
  const agents = [
    {name:"MAXIMUS",role:"Chief Executive AI",dept:"Executive",task:"Plan this request, select the right specialist teams, and coordinate the work.",color:"from-amber-300 to-orange-600"},
    {name:"FALCON",role:"Frontend Engineer",dept:"Engineering",task:"Build or improve the frontend interface and responsive user experience.",color:"from-sky-400 to-blue-700"},
    {name:"BLAZE",role:"UI/UX Designer",dept:"Design",task:"Create a polished UI/UX design system and page layout.",color:"from-fuchsia-400 to-purple-700"},
    {name:"ARES",role:"Backend Engineer",dept:"Backend",task:"Plan and implement secure backend APIs and database workflows.",color:"from-orange-400 to-red-700"},
    {name:"TITAN",role:"QA Specialist",dept:"Quality",task:"Create a test plan and inspect the application for functional issues.",color:"from-cyan-300 to-blue-700"},
    {name:"AXEL",role:"DevOps Engineer",dept:"Deployment",task:"Review the deployment pipeline and prepare a safe Vercel release.",color:"from-emerald-300 to-teal-700"},
    {name:"HUNTER",role:"Security Analyst",dept:"Security",task:"Perform a defensive security review and recommend fixes.",color:"from-rose-400 to-red-800"},
    {name:"NOLAN",role:"SEO Strategist",dept:"Growth",task:"Prepare a technical SEO and content growth plan.",color:"from-indigo-300 to-violet-700"}
  ];
  const [working, setWorking] = useState(false);
  const totalEmployees = useMemo(() => departments.reduce((n, d) => n + d.count, 0), []);
  async function submitCommand() {
    if (!command.trim() || working) return;
    const prompt = command.trim();
    setTasks(current => [{ id: Date.now(), title: prompt, dept: "CEO Command", status: "Submitted", priority: "Normal" }, ...current]);
    setWorking(true); setAiAnswer(""); setNotice("");
    try {
      const token = localStorage.getItem("ai_army_access_token");
      if (!token) { setNotice("Please sign in first to use MAXIMUS."); return; }
      const response = await fetch("/api/command", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + token }, body: JSON.stringify({ prompt }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "MAXIMUS could not process this request.");
      if (data.answer) { setAiAnswer(data.answer); setNotice("MAXIMUS responded using " + data.provider + " (" + data.model + ")."); } else { setNotice(data.error || "Command saved to queue."); }
    } catch (error) { setNotice(error instanceof Error ? error.message : "Command failed."); }
    finally { setWorking(false); setCommand(""); }
  }
  function addTask() {
    if (!taskTitle.trim()) return;
    setTasks(current => [{ id: Date.now(), title: taskTitle.trim(), dept: "Unassigned", status: "Draft", priority: "Normal" }, ...current]);
    setTaskTitle(""); setShowTask(false); setNotice("Task added to your workspace.");
  }
  return <main className="min-h-screen grid-bg">
    <div className="flex min-h-screen">
      {mobileNav && <button aria-label="Close navigation" onClick={() => setMobileNav(false)} className="fixed inset-0 z-30 bg-black/70 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-line bg-[#0B1019] transition-transform lg:static lg:translate-x-0 ${mobileNav ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-[78px] items-center gap-3 border-b border-line px-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-200 to-amber-600 text-black shadow-glow"><Bot size={22}/></div>
          <div><div className="text-sm font-black tracking-[.16em]">AI ARMY</div><div className="text-[9px] font-semibold tracking-[.25em] text-amber-300">CORPORATION</div></div>
          <button onClick={() => setMobileNav(false)} className="ml-auto text-slate-400 lg:hidden"><X size={18}/></button>
        </div>
        <div className="px-4 pt-5"><div className="rounded-xl border border-amber-400/20 bg-amber-300/[.06] p-3"><div className="flex items-center gap-2 text-xs font-semibold text-amber-200"><Sparkles size={14}/> COMMAND WORKSPACE</div><div className="mt-1 text-[11px] text-slate-500">Centralized AI operations</div></div></div>
        <div className="px-5 pb-2 pt-6 text-[9px] font-bold tracking-[.22em] text-slate-600">WORKSPACE</div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3">{nav.map(item => { const Icon = item.icon; return <button key={item.label} onClick={() => {setActive(item.label);setMobileNav(false);if(item.label === "AI Employees") window.location.href = "/employees";}} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs transition ${active === item.label ? "border border-amber-300/20 bg-amber-300/10 text-amber-200" : "text-slate-400 hover:bg-white/[.04] hover:text-white"}`}><Icon size={16}/>{item.label}{item.label === "AI Employees" && <span className="ml-auto rounded-md bg-white/5 px-1.5 py-0.5 text-[10px]">100</span>}</button>})}</nav>
        <div className="border-t border-line p-4"><div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-300/30 bg-amber-300/10 text-xs font-bold text-amber-200">A</div><div className="min-w-0"><div className="truncate text-xs font-semibold">Administrator</div><div className="text-[10px] text-slate-500">Workspace owner</div></div><Settings2 className="ml-auto text-slate-500" size={16}/></div></div>
      </aside>
      <section className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-[78px] items-center justify-between border-b border-line bg-[#080B12]/90 px-4 backdrop-blur-xl md:px-8">
          <div className="flex items-center gap-3"><button onClick={() => setMobileNav(true)} className="text-slate-300 lg:hidden"><Menu/></button><div><div className="text-xs text-slate-500">Workspace / <span className="text-slate-300">{active}</span></div><div className="mt-1 text-sm font-bold tracking-wide">{active === "Overview" ? "Command Center" : active}</div></div></div>
          <div className="flex items-center gap-2"><Link href="/login" className="rounded-lg border border-line px-3 py-2 text-[10px] text-slate-300 hover:border-amber-300/40">Sign in</Link><div className="hidden items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[10px] text-slate-400 sm:flex"><span className="h-1.5 w-1.5 rounded-full bg-amber-400"/><span>SETUP MODE</span></div><button className="rounded-lg border border-line p-2 text-slate-400"><Search size={16}/></button><div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-amber-200 to-amber-600 text-xs font-black text-black">A</div></div>
        </header>
        <div className="mx-auto max-w-[1500px] space-y-6 p-4 md:p-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><div className="mb-2 flex items-center gap-2 text-[10px] font-bold tracking-[.2em] text-amber-300"><span className="h-px w-6 bg-amber-300"/> AI OPERATIONS PLATFORM</div><h1 className="text-2xl font-bold tracking-tight md:text-3xl">Good to see you, <span className="text-amber-200">Commander.</span></h1><p className="mt-2 max-w-2xl text-xs leading-6 text-slate-400">Your central command for coordinating AI teams, engineering workflows and digital operations.</p></div><button onClick={() => setShowTask(true)} className="flex items-center justify-center gap-2 rounded-lg bg-amber-300 px-4 py-2.5 text-xs font-bold text-[#111] transition hover:bg-amber-200"><Plus size={15}/> Create task</button></div>
          <section className="hero-command panel relative overflow-hidden rounded-2xl p-5 md:p-7"><div className="absolute inset-0 bg-[radial-gradient(ellipse_at_28%_50%,rgba(0,132,255,.28),transparent_42%)]"/><div className="relative grid items-center gap-5 lg:grid-cols-[1.1fr_1fr_.9fr]"><div className="flex items-center gap-4"><div className="max-w-[150px] flex-1 overflow-hidden rounded-2xl border border-cyan-300/40 bg-[#071a31] shadow-[0_0_35px_rgba(0,145,255,.4)]"><img src="https://i.pravatar.cc/320?img=12" alt="MAXIMUS AI commander portrait" className="aspect-[4/5] w-full object-cover"/></div><div className="min-w-0"><div className="text-[10px] font-bold tracking-[.2em] text-cyan-300">WELCOME BACK</div><h2 className="mt-1 text-3xl font-black tracking-tight text-sky-300 md:text-4xl">MAXIMUS</h2><p className="mt-2 max-w-[230px] text-xs leading-5 text-slate-300">Your AI Army is ready to serve. Give your command and coordinate specialist teams.</p><div className="mt-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[10px] text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-400"/> SYSTEM ONLINE</div></div></div><div className="rounded-xl border border-cyan-400/20 bg-[#061326]/80 p-4"><div className="flex items-center gap-2 text-sm font-semibold"><ShieldCheck size={17} className="text-emerald-400"/> PC SCAN & SYSTEM HEALTH</div><div className="mt-4 grid grid-cols-2 gap-3 text-[11px]"><div><div className="text-slate-500">AI Employees</div><div className="mt-1 text-lg font-bold text-cyan-200">100</div></div><div><div className="text-slate-500">Departments</div><div className="mt-1 text-lg font-bold text-cyan-200">10</div></div><div><div className="text-slate-500">Database</div><div className="mt-1 font-semibold text-emerald-300">Connected</div></div><div><div className="text-slate-500">AI Providers</div><div className="mt-1 font-semibold text-amber-300">Setup pending</div></div></div><div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800"><div className="h-full w-[78%] rounded-full bg-gradient-to-r from-blue-500 to-cyan-300"/></div><div className="mt-2 text-[9px] text-slate-500">Workspace setup · AI provider keys still required</div></div><div className="rounded-xl border border-cyan-400/20 bg-[#061326]/80 p-4 text-center"><div className="text-xs font-semibold text-slate-200">LIVE COMMAND LINK</div><div className="mx-auto my-4 flex h-20 w-20 items-center justify-center rounded-full border-2 border-cyan-300 text-cyan-200 shadow-[0_0_28px_rgba(0,160,255,.5)]"><MessageSquareText size={32}/></div><div className="text-[11px] text-cyan-200">MAXIMUS ready</div><button onClick={()=>document.getElementById("command-console")?.scrollIntoView({behavior:"smooth"})} className="mt-3 w-full rounded-lg bg-blue-600 px-3 py-2 text-[10px] font-bold text-white hover:bg-blue-500">OPEN COMMAND CONSOLE</button></div></div></section>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {label:"AI EMPLOYEE PROFILES",value:"100 / 100",sub:"10 teams · 100 specialist profiles",icon:Users},
              {label:"ACTIVE PROJECTS",value:"01",sub:"Workspace initialized",icon:BriefcaseBusiness},
              {label:"TASKS IN QUEUE",value:String(tasks.length).padStart(2,"0"),sub:"Awaiting integrations",icon:Workflow},
              {label:"AI PROVIDERS",value:"0 connected",sub:"Add free API keys later",icon:Cpu}
            ].map((s,i)=>{const Icon=s.icon;return <div key={s.label} className="panel rounded-xl p-4"><div className="flex items-center justify-between"><span className="text-[9px] font-bold tracking-[.16em] text-slate-500">{s.label}</span><Icon size={16} className="text-amber-200"/></div><div className="mt-4 text-2xl font-bold">{s.value}</div><div className="mt-1 text-[10px] text-slate-500">{s.sub}</div></div>})}
          </div>
          <section className="panel rounded-2xl p-5">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end"><div><div className="text-sm font-semibold">Meet your AI command team</div><p className="mt-1 text-[10px] text-slate-500">Choose a specialist to view their role and prepare a task.</p></div><Link href="/employees" className="text-[10px] text-amber-200">All 100 employee profiles <ArrowUpRight size={12} className="inline"/></Link></div>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8">{agents.map(agent=><button key={agent.name} onClick={()=>setSelectedAgent(agent)} className="group rounded-xl border border-line bg-[#0A101A] p-3 text-left transition hover:-translate-y-1 hover:border-amber-300/40 hover:bg-white/[.04]"><div className="mx-auto aspect-square w-full max-w-[88px] overflow-hidden rounded-full border-2 border-cyan-300/60 bg-[#071321] shadow-[0_0_22px_rgba(34,211,238,.28)]"><img src={`https://i.pravatar.cc/160?img=${agents.indexOf(agent)*7+12}`} alt={`${agent.name} AI profile`} className="h-full w-full object-cover" loading="lazy"/></div><div className="mt-3 text-center text-[11px] font-bold tracking-wide">{agent.name}</div><div className="mt-1 text-center text-[9px] leading-4 text-slate-500">{agent.role}</div><div className="mt-2 flex items-center justify-center gap-1 text-[9px] text-amber-200"><span className="h-1.5 w-1.5 rounded-full bg-amber-300"/> Profile ready</div></button>)}</div>
            <p className="mt-3 text-[10px] text-slate-600">Illustrative specialist profiles. They share the MAXIMUS command gateway; independent autonomous execution is not enabled yet.</p>
          </section>
          <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
            <div id="command-console" className="panel overflow-hidden rounded-2xl">
              <div className="border-b border-line p-5"><div className="flex items-center gap-2 text-sm font-semibold"><div className="rounded-lg bg-amber-300/10 p-2 text-amber-200"><Command size={16}/></div> MAXIMUS <span className="text-slate-500">/ CEO COMMAND</span><span className="ml-auto rounded-full border border-amber-300/20 px-2 py-1 text-[9px] text-amber-200">AI CONNECTION PENDING</span></div><p className="mt-3 text-xs leading-5 text-slate-400">Give MAXIMUS an instruction. It will be stored as a task until an AI provider is securely connected.</p></div>
              <div className="p-5"><textarea value={command} onChange={e=>setCommand(e.target.value)} placeholder="Example: Plan and build a premium ecommerce website..." className="min-h-[112px] w-full resize-y rounded-xl border border-line bg-[#090E16] p-4 text-sm outline-none placeholder:text-slate-600 focus:border-amber-300/50"/><div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><span className="text-[10px] text-slate-600">MAXIMUS routes commands through your authenticated server-side free-provider pool.</span><button onClick={submitCommand} className="flex items-center justify-center gap-2 rounded-lg bg-amber-300 px-4 py-2.5 text-xs font-bold text-black hover:bg-amber-200">{working ? <Loader2 size={14} className="animate-spin"/> : <Play size={14}/>} {working ? "MAXIMUS is working..." : "Submit command"}</button></div>{aiAnswer && <div className="mt-5 rounded-xl border border-emerald-300/20 bg-emerald-300/[.04] p-4"><div className="mb-2 text-[10px] font-bold tracking-wider text-emerald-200">MAXIMUS RESPONSE</div><div className="whitespace-pre-wrap text-xs leading-6 text-slate-200">{aiAnswer}</div></div>}</div>
            </div>
            <div className="panel rounded-2xl p-5"><div className="flex items-center gap-2 text-sm font-semibold"><Activity size={16} className="text-amber-200"/> System readiness</div><div className="mt-5 space-y-4">{[{name:"Dashboard interface",status:"Ready",ok:true},{name:"Employee directory",status:"Profile setup",ok:true},{name:"GitHub source",status:"Repository connected",ok:true},{name:"AI provider gateway",status:"Free API keys pending",ok:false},{name:"Supabase database",status:"Project & schema ready",ok:true},{name:"Vercel deployment",status:"Production deployed",ok:true}].map(x=><div key={x.name} className="flex items-center justify-between gap-2"><span className="text-xs text-slate-300">{x.name}</span><span className={`flex items-center gap-1.5 text-[10px] ${x.ok?"text-emerald-300":"text-amber-200"}`}><span className={`h-1.5 w-1.5 rounded-full ${x.ok?"bg-emerald-300":"bg-amber-300"}`}/>{x.status}</span></div>)}</div><div className="mt-5 rounded-lg border border-amber-300/15 bg-amber-300/[.05] p-3 text-[10px] leading-5 text-slate-400"><LockKeyhole size={13} className="mr-1 inline text-amber-200"/> Credentials are not requested or stored in this frontend. Secure server-side setup will be added with backend integration.</div></div>
          </div>
          <div className="grid gap-5 xl:grid-cols-[1.15fr_1fr]">
            <div className="panel rounded-2xl p-5"><div className="flex items-center justify-between"><div><div className="text-sm font-semibold">Department directory</div><div className="mt-1 text-[10px] text-slate-500">10 specialized divisions · planned workforce</div></div><button onClick={()=>setActive("Departments")} className="text-[10px] text-amber-200">View all <ArrowUpRight size={12} className="inline"/></button></div><div className="mt-4 grid gap-2 sm:grid-cols-2">{departments.slice(0,8).map(d=>{const Icon=d.icon;return <div key={d.name} className="flex items-center gap-3 rounded-lg border border-line bg-white/[.015] p-3"><Icon size={16} className={d.color}/><div className="min-w-0 flex-1"><div className="truncate text-[11px] font-medium">{d.name}</div><div className="mt-1 text-[10px] text-slate-600">{d.count} planned roles</div></div></div>})}</div><div className="mt-3 text-[10px] text-slate-600">Workforce directory target: 100 AI employee profiles. Profiles are not autonomous agents until providers and tools are connected.</div></div>
            <div className="panel rounded-2xl p-5"><div className="flex items-center justify-between"><div><div className="text-sm font-semibold">Task board</div><div className="mt-1 text-[10px] text-slate-500">Recent workspace activity</div></div><span className="rounded-md border border-line px-2 py-1 text-[9px] text-slate-500">{tasks.length} items</span></div><div className="mt-4 space-y-3">{tasks.slice(0,4).map(t=><div key={t.id} className="rounded-lg border border-line bg-white/[.015] p-3"><div className="text-xs font-medium">{t.title}</div><div className="mt-2 flex flex-wrap items-center justify-between gap-2"><span className="text-[10px] text-slate-500">{t.dept}</span><span className="rounded-md bg-amber-300/10 px-2 py-1 text-[9px] text-amber-200">{t.status}</span></div></div>)}</div></div>
          </div>
          <div className="panel rounded-xl p-4"><div className="flex flex-col gap-2 text-[10px] text-slate-500 sm:flex-row sm:items-center sm:justify-between"><span><span className="font-semibold text-slate-300">AI ARMY CORPORATION</span> · Command infrastructure v1.0</span><span>Setup build · No live AI providers connected</span></div></div>
        </div>
      </section>
    </div>
    {selectedAgent && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"><div className="panel w-full max-w-md rounded-2xl p-5"><div className="flex items-start justify-between"><div><div className="text-[10px] font-bold tracking-[.18em] text-amber-200">SPECIALIST PROFILE</div><div className="mt-2 text-xl font-bold">{selectedAgent.name}</div><div className="mt-1 text-xs text-slate-400">{selectedAgent.role} · {selectedAgent.dept}</div></div><button onClick={()=>setSelectedAgent(null)} className="text-slate-400"><X size={18}/></button></div><p className="mt-5 rounded-lg border border-line bg-black/20 p-3 text-xs leading-5 text-slate-300">{selectedAgent.task}</p><div className="mt-4 flex justify-end gap-2"><button onClick={()=>setSelectedAgent(null)} className="rounded-lg border border-line px-3 py-2 text-xs text-slate-300">Close</button><button onClick={()=>{setCommand(selectedAgent.name + ": " + selectedAgent.task);setSelectedAgent(null);document.getElementById("command-console")?.scrollIntoView({behavior:"smooth",block:"center"});}} className="rounded-lg bg-amber-300 px-4 py-2 text-xs font-bold text-black">Assign a command</button></div></div></div>}
    {notice && <div className="fixed bottom-4 right-4 z-50 max-w-sm rounded-xl border border-amber-300/20 bg-[#151C28] px-4 py-3 text-xs text-slate-200 shadow-2xl">{notice}<button onClick={()=>setNotice("")} className="ml-3 text-amber-200">Dismiss</button></div>}
    {showTask && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"><div className="panel w-full max-w-md rounded-2xl p-5"><div className="flex items-center justify-between"><div className="font-semibold">Create workspace task</div><button onClick={()=>setShowTask(false)}><X size={18}/></button></div><input autoFocus value={taskTitle} onChange={e=>setTaskTitle(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addTask()} placeholder="Enter task title..." className="mt-5 w-full rounded-lg border border-line bg-[#090E16] px-3 py-3 text-sm outline-none focus:border-amber-300/50"/><div className="mt-4 flex justify-end gap-2"><button onClick={()=>setShowTask(false)} className="rounded-lg border border-line px-3 py-2 text-xs text-slate-300">Cancel</button><button onClick={addTask} className="rounded-lg bg-amber-300 px-4 py-2 text-xs font-bold text-black">Add task</button></div></div></div>}
  </main>;
}