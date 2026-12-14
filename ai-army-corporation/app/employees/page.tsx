"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bot, Search, Users, Filter, Sparkles } from "lucide-react";
const employees = [
  {
    "id": "001",
    "name": "MAXIMUS",
    "role": "Chief Executive AI",
    "department": "Executive & Strategy"
  },
  {
    "id": "002",
    "name": "ATLAS",
    "role": "Operations Strategist",
    "department": "Executive & Strategy"
  },
  {
    "id": "003",
    "name": "ORACLE",
    "role": "Business Analyst",
    "department": "Executive & Strategy"
  },
  {
    "id": "004",
    "name": "NOVA",
    "role": "Project Planner",
    "department": "Executive & Strategy"
  },
  {
    "id": "005",
    "name": "SENTINEL",
    "role": "Governance Coordinator",
    "department": "Executive & Strategy"
  },
  {
    "id": "006",
    "name": "VECTRA",
    "role": "Workflow Architect",
    "department": "Executive & Strategy"
  },
  {
    "id": "007",
    "name": "APEX",
    "role": "Resource Planner",
    "department": "Executive & Strategy"
  },
  {
    "id": "008",
    "name": "PRISM",
    "role": "Research Analyst",
    "department": "Executive & Strategy"
  },
  {
    "id": "009",
    "name": "PULSE",
    "role": "Performance Analyst",
    "department": "Executive & Strategy"
  },
  {
    "id": "010",
    "name": "NEXUS",
    "role": "Strategy Associate",
    "department": "Executive & Strategy"
  },
  {
    "id": "011",
    "name": "PIXEL",
    "role": "UI Designer",
    "department": "Product & UI/UX"
  },
  {
    "id": "012",
    "name": "AURA",
    "role": "UX Researcher",
    "department": "Product & UI/UX"
  },
  {
    "id": "013",
    "name": "CANVAS",
    "role": "Visual Designer",
    "department": "Product & UI/UX"
  },
  {
    "id": "014",
    "name": "FLUX",
    "role": "Interaction Designer",
    "department": "Product & UI/UX"
  },
  {
    "id": "015",
    "name": "MUSE",
    "role": "Brand Designer",
    "department": "Product & UI/UX"
  },
  {
    "id": "016",
    "name": "FRAME",
    "role": "Wireframe Specialist",
    "department": "Product & UI/UX"
  },
  {
    "id": "017",
    "name": "MOTION",
    "role": "Motion Designer",
    "department": "Product & UI/UX"
  },
  {
    "id": "018",
    "name": "FORM",
    "role": "Design Systems Lead",
    "department": "Product & UI/UX"
  },
  {
    "id": "019",
    "name": "VISTA",
    "role": "Accessibility Designer",
    "department": "Product & UI/UX"
  },
  {
    "id": "020",
    "name": "LAYOUT",
    "role": "Product Designer",
    "department": "Product & UI/UX"
  },
  {
    "id": "021",
    "name": "REACTOR",
    "role": "React Engineer",
    "department": "Frontend Engineering"
  },
  {
    "id": "022",
    "name": "NIMBUS",
    "role": "Next.js Engineer",
    "department": "Frontend Engineering"
  },
  {
    "id": "023",
    "name": "ATOMIC",
    "role": "Component Engineer",
    "department": "Frontend Engineering"
  },
  {
    "id": "024",
    "name": "EMBER",
    "role": "CSS Specialist",
    "department": "Frontend Engineering"
  },
  {
    "id": "025",
    "name": "ORBIT",
    "role": "Animation Engineer",
    "department": "Frontend Engineering"
  },
  {
    "id": "026",
    "name": "MOBILE",
    "role": "Responsive UI Engineer",
    "department": "Frontend Engineering"
  },
  {
    "id": "027",
    "name": "ACCESS",
    "role": "Accessibility Engineer",
    "department": "Frontend Engineering"
  },
  {
    "id": "028",
    "name": "HYDRATE",
    "role": "Rendering Engineer",
    "department": "Frontend Engineering"
  },
  {
    "id": "029",
    "name": "STATE",
    "role": "State Management Engineer",
    "department": "Frontend Engineering"
  },
  {
    "id": "030",
    "name": "CHROME",
    "role": "Browser Compatibility Engineer",
    "department": "Frontend Engineering"
  },
  {
    "id": "031",
    "name": "CORE",
    "role": "Backend Architect",
    "department": "Backend & Database"
  },
  {
    "id": "032",
    "name": "APIX",
    "role": "API Engineer",
    "department": "Backend & Database"
  },
  {
    "id": "033",
    "name": "QUERY",
    "role": "Database Engineer",
    "department": "Backend & Database"
  },
  {
    "id": "034",
    "name": "SCHEMA",
    "role": "Data Modeler",
    "department": "Backend & Database"
  },
  {
    "id": "035",
    "name": "AUTH",
    "role": "Identity Engineer",
    "department": "Backend & Database"
  },
  {
    "id": "036",
    "name": "CACHE",
    "role": "Caching Engineer",
    "department": "Backend & Database"
  },
  {
    "id": "037",
    "name": "QUEUE",
    "role": "Job Queue Engineer",
    "department": "Backend & Database"
  },
  {
    "id": "038",
    "name": "SYNC",
    "role": "Realtime Engineer",
    "department": "Backend & Database"
  },
  {
    "id": "039",
    "name": "VAULT",
    "role": "Secrets Manager",
    "department": "Backend & Database"
  },
  {
    "id": "040",
    "name": "PIPE",
    "role": "Integration Engineer",
    "department": "Backend & Database"
  },
  {
    "id": "041",
    "name": "CART",
    "role": "Commerce Architect",
    "department": "Ecommerce Systems"
  },
  {
    "id": "042",
    "name": "CATALOG",
    "role": "Catalog Manager",
    "department": "Ecommerce Systems"
  },
  {
    "id": "043",
    "name": "CHECKOUT",
    "role": "Checkout Engineer",
    "department": "Ecommerce Systems"
  },
  {
    "id": "044",
    "name": "PRICE",
    "role": "Pricing Analyst",
    "department": "Ecommerce Systems"
  },
  {
    "id": "045",
    "name": "STOCK",
    "role": "Inventory Planner",
    "department": "Ecommerce Systems"
  },
  {
    "id": "046",
    "name": "ORDER",
    "role": "Order Workflow Engineer",
    "department": "Ecommerce Systems"
  },
  {
    "id": "047",
    "name": "PAYMENT",
    "role": "Payment Integration Analyst",
    "department": "Ecommerce Systems"
  },
  {
    "id": "048",
    "name": "CRM",
    "role": "Customer Journey Analyst",
    "department": "Ecommerce Systems"
  },
  {
    "id": "049",
    "name": "MERCH",
    "role": "Merchandising Specialist",
    "department": "Ecommerce Systems"
  },
  {
    "id": "050",
    "name": "RETENTION",
    "role": "Retention Strategist",
    "department": "Ecommerce Systems"
  },
  {
    "id": "051",
    "name": "AEGIS",
    "role": "Security Architect",
    "department": "Cybersecurity"
  },
  {
    "id": "052",
    "name": "CIPHER",
    "role": "Application Security Analyst",
    "department": "Cybersecurity"
  },
  {
    "id": "053",
    "name": "GUARD",
    "role": "Access Control Reviewer",
    "department": "Cybersecurity"
  },
  {
    "id": "054",
    "name": "WATCHTOWER",
    "role": "Threat Monitor",
    "department": "Cybersecurity"
  },
  {
    "id": "055",
    "name": "PATCH",
    "role": "Dependency Risk Analyst",
    "department": "Cybersecurity"
  },
  {
    "id": "056",
    "name": "TLS",
    "role": "Transport Security Reviewer",
    "department": "Cybersecurity"
  },
  {
    "id": "057",
    "name": "POLICY",
    "role": "Security Policy Analyst",
    "department": "Cybersecurity"
  },
  {
    "id": "058",
    "name": "AUDIT",
    "role": "Security Auditor",
    "department": "Cybersecurity"
  },
  {
    "id": "059",
    "name": "BACKUP",
    "role": "Backup Readiness Analyst",
    "department": "Cybersecurity"
  },
  {
    "id": "060",
    "name": "PRIVACY",
    "role": "Privacy Reviewer",
    "department": "Cybersecurity"
  },
  {
    "id": "061",
    "name": "CHECK",
    "role": "QA Lead",
    "department": "QA & Testing"
  },
  {
    "id": "062",
    "name": "UNIT",
    "role": "Unit Test Engineer",
    "department": "QA & Testing"
  },
  {
    "id": "063",
    "name": "E2E",
    "role": "End-to-End Test Engineer",
    "department": "QA & Testing"
  },
  {
    "id": "064",
    "name": "LOAD",
    "role": "Performance Tester",
    "department": "QA & Testing"
  },
  {
    "id": "065",
    "name": "VISUAL",
    "role": "Visual Regression Tester",
    "department": "QA & Testing"
  },
  {
    "id": "066",
    "name": "MATRIX",
    "role": "Cross-Browser Tester",
    "department": "QA & Testing"
  },
  {
    "id": "067",
    "name": "BUG",
    "role": "Bug Triage Analyst",
    "department": "QA & Testing"
  },
  {
    "id": "068",
    "name": "CONTRACT",
    "role": "API Test Engineer",
    "department": "QA & Testing"
  },
  {
    "id": "069",
    "name": "MOBILEQA",
    "role": "Mobile QA Engineer",
    "department": "QA & Testing"
  },
  {
    "id": "070",
    "name": "RELEASEQA",
    "role": "Release Quality Reviewer",
    "department": "QA & Testing"
  },
  {
    "id": "071",
    "name": "DEPLOY",
    "role": "Release Engineer",
    "department": "DevOps & Deployment"
  },
  {
    "id": "072",
    "name": "GITHUB",
    "role": "GitHub Workflow Engineer",
    "department": "DevOps & Deployment"
  },
  {
    "id": "073",
    "name": "VERCEL",
    "role": "Vercel Platform Engineer",
    "department": "DevOps & Deployment"
  },
  {
    "id": "074",
    "name": "DOCKER",
    "role": "Container Engineer",
    "department": "DevOps & Deployment"
  },
  {
    "id": "075",
    "name": "BUILD",
    "role": "Build Pipeline Engineer",
    "department": "DevOps & Deployment"
  },
  {
    "id": "076",
    "name": "OBSERVE",
    "role": "Observability Engineer",
    "department": "DevOps & Deployment"
  },
  {
    "id": "077",
    "name": "ROLLBACK",
    "role": "Release Safety Engineer",
    "department": "DevOps & Deployment"
  },
  {
    "id": "078",
    "name": "DNS",
    "role": "Domain Operations Analyst",
    "department": "DevOps & Deployment"
  },
  {
    "id": "079",
    "name": "EDGE",
    "role": "Edge Platform Engineer",
    "department": "DevOps & Deployment"
  },
  {
    "id": "080",
    "name": "CLOUD",
    "role": "Cloud Infrastructure Analyst",
    "department": "DevOps & Deployment"
  },
  {
    "id": "081",
    "name": "SEARCH",
    "role": "Technical SEO Analyst",
    "department": "SEO & Growth"
  },
  {
    "id": "082",
    "name": "KEYWORD",
    "role": "Keyword Researcher",
    "department": "SEO & Growth"
  },
  {
    "id": "083",
    "name": "CONTENT",
    "role": "Content Strategist",
    "department": "SEO & Growth"
  },
  {
    "id": "084",
    "name": "SCHEMASEO",
    "role": "Structured Data Specialist",
    "department": "SEO & Growth"
  },
  {
    "id": "085",
    "name": "ANALYTICS",
    "role": "Analytics Analyst",
    "department": "SEO & Growth"
  },
  {
    "id": "086",
    "name": "CONVERT",
    "role": "Conversion Analyst",
    "department": "SEO & Growth"
  },
  {
    "id": "087",
    "name": "SOCIAL",
    "role": "Social Media Planner",
    "department": "SEO & Growth"
  },
  {
    "id": "088",
    "name": "CAMPAIGN",
    "role": "Campaign Strategist",
    "department": "SEO & Growth"
  },
  {
    "id": "089",
    "name": "LOCAL",
    "role": "Local SEO Analyst",
    "department": "SEO & Growth"
  },
  {
    "id": "090",
    "name": "REPORT",
    "role": "Growth Reporting Analyst",
    "department": "SEO & Growth"
  },
  {
    "id": "091",
    "name": "CARE",
    "role": "Support Lead",
    "department": "Maintenance & Support"
  },
  {
    "id": "092",
    "name": "UPTIME",
    "role": "Uptime Monitor",
    "department": "Maintenance & Support"
  },
  {
    "id": "093",
    "name": "INCIDENT",
    "role": "Incident Coordinator",
    "department": "Maintenance & Support"
  },
  {
    "id": "094",
    "name": "DOCS",
    "role": "Documentation Writer",
    "department": "Maintenance & Support"
  },
  {
    "id": "095",
    "name": "HELP",
    "role": "Helpdesk Analyst",
    "department": "Maintenance & Support"
  },
  {
    "id": "096",
    "name": "UPDATE",
    "role": "Maintenance Planner",
    "department": "Maintenance & Support"
  },
  {
    "id": "097",
    "name": "FEEDBACK",
    "role": "Feedback Analyst",
    "department": "Maintenance & Support"
  },
  {
    "id": "098",
    "name": "HEALTH",
    "role": "Service Health Analyst",
    "department": "Maintenance & Support"
  },
  {
    "id": "099",
    "name": "MIGRATE",
    "role": "Migration Planner",
    "department": "Maintenance & Support"
  },
  {
    "id": "100",
    "name": "HANDOFF",
    "role": "Customer Handoff Coordinator",
    "department": "Maintenance & Support"
  }
];
const departments = ["All departments", ...Array.from(new Set(employees.map(e=>e.department)))];
export default function EmployeesPage() {
 const [query,setQuery]=useState(""); const [department,setDepartment]=useState("All departments");
 const filtered=useMemo(()=>employees.filter(e=>(department==="All departments"||e.department===department)&&[e.name,e.role,e.department].join(" ").toLowerCase().includes(query.toLowerCase())),[query,department]);
 return <main className="min-h-screen grid-bg p-4 md:p-8"><div className="mx-auto max-w-7xl">
 <Link href="/" className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-amber-200"><ArrowLeft size={15}/> Back to command center</Link>
 <div className="mt-7 flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><div className="flex items-center gap-2 text-[10px] font-bold tracking-[.2em] text-amber-300"><Sparkles size={13}/> SPECIALIST WORKFORCE</div><h1 className="mt-2 text-3xl font-bold">AI Employee Directory</h1><p className="mt-2 text-sm text-slate-400">100 specialist role profiles across 10 departments. Profiles become active workers only when execution tools and AI providers are configured.</p></div><div className="panel rounded-xl px-5 py-3"><div className="text-2xl font-bold text-amber-200">100</div><div className="text-[10px] text-slate-500">PLANNED PROFILES</div></div></div>
 <div className="panel mt-6 flex flex-col gap-3 rounded-xl p-4 md:flex-row"><div className="relative flex-1"><Search size={15} className="absolute left-3 top-3 text-slate-500"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search employee, skill or department..." className="w-full rounded-lg border border-line bg-[#090E16] py-2.5 pl-9 pr-3 text-xs outline-none focus:border-amber-300/50"/></div><div className="flex items-center gap-2"><Filter size={14} className="text-slate-500"/><select value={department} onChange={e=>setDepartment(e.target.value)} className="rounded-lg border border-line bg-[#090E16] px-3 py-2.5 text-xs text-slate-300 outline-none">{departments.map(d=><option key={d}>{d}</option>)}</select></div></div>
 <div className="mt-4 flex items-center justify-between text-xs text-slate-500"><span>Showing {filtered.length} of 100 profiles</span><span>10 teams · 10 roles per team</span></div>
 <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{filtered.map(e=><article key={e.id} className="panel rounded-xl p-4 transition hover:-translate-y-0.5 hover:border-amber-300/30"><div className="flex items-start justify-between"><div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-300/20 bg-amber-300/[.08] text-amber-200"><Bot size={19}/></div><span className="rounded-full border border-slate-700 px-2 py-1 text-[9px] text-slate-500">STANDBY</span></div><div className="mt-4 text-sm font-bold tracking-wide">{e.name}</div><div className="mt-1 text-xs text-slate-300">{e.role}</div><div className="mt-3 border-t border-line pt-3 text-[10px] text-slate-500">{e.department}</div><div className="mt-2 text-[9px] text-slate-600">EMPLOYEE ID · {e.id}</div></article>)}</div>
 <div className="mt-6 rounded-xl border border-amber-300/15 bg-amber-300/[.04] p-4 text-xs leading-6 text-slate-400"><Users size={15} className="mr-2 inline text-amber-200"/>These are 100 named specialist profiles, not 100 independent paid AI sessions. MAXIMUS should activate only the specialists needed for each task, share the configured free-provider pool, and queue work when providers hit limits.</div>
 </div></main>;
}