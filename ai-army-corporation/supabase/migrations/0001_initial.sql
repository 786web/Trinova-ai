-- AI ARMY CORPORATION: initial data model
create extension if not exists pgcrypto;

create table if not exists public.departments (
  id text primary key,
  name text not null,
  description text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.employees (
  id text primary key,
  name text not null,
  role text not null,
  department_id text not null references public.departments(id),
  specialty text not null default '',
  status text not null default 'standby' check (status in ('standby','working','review','offline')),
  created_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  instruction text not null default '',
  department_id text references public.departments(id),
  status text not null default 'queued' check (status in ('draft','queued','running','review','completed','blocked','failed')),
  priority text not null default 'normal' check (priority in ('low','normal','high','urgent')),
  result jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.approvals (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  task_id uuid references public.tasks(id) on delete cascade,
  action_type text not null,
  summary text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  decided_at timestamptz
);

create table if not exists public.audit_logs (
  id bigint generated always as identity primary key,
  owner_id uuid references auth.users(id) on delete set null,
  actor text not null default 'system',
  action text not null,
  resource text not null default '',
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.tasks enable row level security;
alter table public.approvals enable row level security;
alter table public.audit_logs enable row level security;
alter table public.departments enable row level security;
alter table public.employees enable row level security;

create policy "users read own tasks" on public.tasks for select to authenticated using (auth.uid() = owner_id);
create policy "users create own tasks" on public.tasks for insert to authenticated with check (auth.uid() = owner_id);
create policy "users update own tasks" on public.tasks for update to authenticated using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "users read own approvals" on public.approvals for select to authenticated using (auth.uid() = owner_id);
create policy "users decide own approvals" on public.approvals for update to authenticated using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "users read own audit logs" on public.audit_logs for select to authenticated using (auth.uid() = owner_id);
create policy "authenticated read departments" on public.departments for select to authenticated using (true);
create policy "authenticated read employees" on public.employees for select to authenticated using (true);

insert into public.departments (id, name, description) values
('executive','Executive & Strategy','Company direction, planning and orchestration'),
('product','Product & UI/UX','Product discovery, research and user experience'),
('frontend','Frontend Engineering','Web interfaces and client applications'),
('backend','Backend & Database','APIs, data models and integrations'),
('commerce','Ecommerce Systems','Catalogues, checkout and commerce operations'),
('security','Cybersecurity','Defensive security reviews and hardening'),
('quality','QA & Testing','Quality assurance and automated testing'),
('devops','DevOps & Deployment','CI/CD, hosting and release management'),
('growth','SEO & Growth','Search visibility, analytics and growth'),
('support','Maintenance & Support','Monitoring, incidents and customer support')
on conflict (id) do nothing;


-- Seed the 100 named specialist role profiles (not 100 separate model instances).
insert into public.employees (id, name, role, department_id, specialty, status) values
('001','MAXIMUS','Chief Executive AI','executive','Chief Executive AI','standby'),
('002','ATLAS','Operations Strategist','executive','Operations Strategist','standby'),
('003','ORACLE','Business Analyst','executive','Business Analyst','standby'),
('004','NOVA','Project Planner','executive','Project Planner','standby'),
('005','SENTINEL','Governance Coordinator','executive','Governance Coordinator','standby'),
('006','VECTRA','Workflow Architect','executive','Workflow Architect','standby'),
('007','APEX','Resource Planner','executive','Resource Planner','standby'),
('008','PRISM','Research Analyst','executive','Research Analyst','standby'),
('009','PULSE','Performance Analyst','executive','Performance Analyst','standby'),
('010','NEXUS','Strategy Associate','executive','Strategy Associate','standby'),
('011','PIXEL','UI Designer','product','UI Designer','standby'),
('012','AURA','UX Researcher','product','UX Researcher','standby'),
('013','CANVAS','Visual Designer','product','Visual Designer','standby'),
('014','FLUX','Interaction Designer','product','Interaction Designer','standby'),
('015','MUSE','Brand Designer','product','Brand Designer','standby'),
('016','FRAME','Wireframe Specialist','product','Wireframe Specialist','standby'),
('017','MOTION','Motion Designer','product','Motion Designer','standby'),
('018','FORM','Design Systems Lead','product','Design Systems Lead','standby'),
('019','VISTA','Accessibility Designer','product','Accessibility Designer','standby'),
('020','LAYOUT','Product Designer','product','Product Designer','standby'),
('021','REACTOR','React Engineer','frontend','React Engineer','standby'),
('022','NIMBUS','Next.js Engineer','frontend','Next.js Engineer','standby'),
('023','ATOMIC','Component Engineer','frontend','Component Engineer','standby'),
('024','EMBER','CSS Specialist','frontend','CSS Specialist','standby'),
('025','ORBIT','Animation Engineer','frontend','Animation Engineer','standby'),
('026','MOBILE','Responsive UI Engineer','frontend','Responsive UI Engineer','standby'),
('027','ACCESS','Accessibility Engineer','frontend','Accessibility Engineer','standby'),
('028','HYDRATE','Rendering Engineer','frontend','Rendering Engineer','standby'),
('029','STATE','State Management Engineer','frontend','State Management Engineer','standby'),
('030','CHROME','Browser Compatibility Engineer','frontend','Browser Compatibility Engineer','standby'),
('031','CORE','Backend Architect','backend','Backend Architect','standby'),
('032','APIX','API Engineer','backend','API Engineer','standby'),
('033','QUERY','Database Engineer','backend','Database Engineer','standby'),
('034','SCHEMA','Data Modeler','backend','Data Modeler','standby'),
('035','AUTH','Identity Engineer','backend','Identity Engineer','standby'),
('036','CACHE','Caching Engineer','backend','Caching Engineer','standby'),
('037','QUEUE','Job Queue Engineer','backend','Job Queue Engineer','standby'),
('038','SYNC','Realtime Engineer','backend','Realtime Engineer','standby'),
('039','VAULT','Secrets Manager','backend','Secrets Manager','standby'),
('040','PIPE','Integration Engineer','backend','Integration Engineer','standby'),
('041','CART','Commerce Architect','commerce','Commerce Architect','standby'),
('042','CATALOG','Catalog Manager','commerce','Catalog Manager','standby'),
('043','CHECKOUT','Checkout Engineer','commerce','Checkout Engineer','standby'),
('044','PRICE','Pricing Analyst','commerce','Pricing Analyst','standby'),
('045','STOCK','Inventory Planner','commerce','Inventory Planner','standby'),
('046','ORDER','Order Workflow Engineer','commerce','Order Workflow Engineer','standby'),
('047','PAYMENT','Payment Integration Analyst','commerce','Payment Integration Analyst','standby'),
('048','CRM','Customer Journey Analyst','commerce','Customer Journey Analyst','standby'),
('049','MERCH','Merchandising Specialist','commerce','Merchandising Specialist','standby'),
('050','RETENTION','Retention Strategist','commerce','Retention Strategist','standby'),
('051','AEGIS','Security Architect','security','Security Architect','standby'),
('052','CIPHER','Application Security Analyst','security','Application Security Analyst','standby'),
('053','GUARD','Access Control Reviewer','security','Access Control Reviewer','standby'),
('054','WATCHTOWER','Threat Monitor','security','Threat Monitor','standby'),
('055','PATCH','Dependency Risk Analyst','security','Dependency Risk Analyst','standby'),
('056','TLS','Transport Security Reviewer','security','Transport Security Reviewer','standby'),
('057','POLICY','Security Policy Analyst','security','Security Policy Analyst','standby'),
('058','AUDIT','Security Auditor','security','Security Auditor','standby'),
('059','BACKUP','Backup Readiness Analyst','security','Backup Readiness Analyst','standby'),
('060','PRIVACY','Privacy Reviewer','security','Privacy Reviewer','standby'),
('061','CHECK','QA Lead','quality','QA Lead','standby'),
('062','UNIT','Unit Test Engineer','quality','Unit Test Engineer','standby'),
('063','E2E','End-to-End Test Engineer','quality','End-to-End Test Engineer','standby'),
('064','LOAD','Performance Tester','quality','Performance Tester','standby'),
('065','VISUAL','Visual Regression Tester','quality','Visual Regression Tester','standby'),
('066','MATRIX','Cross-Browser Tester','quality','Cross-Browser Tester','standby'),
('067','BUG','Bug Triage Analyst','quality','Bug Triage Analyst','standby'),
('068','CONTRACT','API Test Engineer','quality','API Test Engineer','standby'),
('069','MOBILEQA','Mobile QA Engineer','quality','Mobile QA Engineer','standby'),
('070','RELEASEQA','Release Quality Reviewer','quality','Release Quality Reviewer','standby'),
('071','DEPLOY','Release Engineer','devops','Release Engineer','standby'),
('072','GITHUB','GitHub Workflow Engineer','devops','GitHub Workflow Engineer','standby'),
('073','VERCEL','Vercel Platform Engineer','devops','Vercel Platform Engineer','standby'),
('074','DOCKER','Container Engineer','devops','Container Engineer','standby'),
('075','BUILD','Build Pipeline Engineer','devops','Build Pipeline Engineer','standby'),
('076','OBSERVE','Observability Engineer','devops','Observability Engineer','standby'),
('077','ROLLBACK','Release Safety Engineer','devops','Release Safety Engineer','standby'),
('078','DNS','Domain Operations Analyst','devops','Domain Operations Analyst','standby'),
('079','EDGE','Edge Platform Engineer','devops','Edge Platform Engineer','standby'),
('080','CLOUD','Cloud Infrastructure Analyst','devops','Cloud Infrastructure Analyst','standby'),
('081','SEARCH','Technical SEO Analyst','growth','Technical SEO Analyst','standby'),
('082','KEYWORD','Keyword Researcher','growth','Keyword Researcher','standby'),
('083','CONTENT','Content Strategist','growth','Content Strategist','standby'),
('084','SCHEMASEO','Structured Data Specialist','growth','Structured Data Specialist','standby'),
('085','ANALYTICS','Analytics Analyst','growth','Analytics Analyst','standby'),
('086','CONVERT','Conversion Analyst','growth','Conversion Analyst','standby'),
('087','SOCIAL','Social Media Planner','growth','Social Media Planner','standby'),
('088','CAMPAIGN','Campaign Strategist','growth','Campaign Strategist','standby'),
('089','LOCAL','Local SEO Analyst','growth','Local SEO Analyst','standby'),
('090','REPORT','Growth Reporting Analyst','growth','Growth Reporting Analyst','standby'),
('091','CARE','Support Lead','support','Support Lead','standby'),
('092','UPTIME','Uptime Monitor','support','Uptime Monitor','standby'),
('093','INCIDENT','Incident Coordinator','support','Incident Coordinator','standby'),
('094','DOCS','Documentation Writer','support','Documentation Writer','standby'),
('095','HELP','Helpdesk Analyst','support','Helpdesk Analyst','standby'),
('096','UPDATE','Maintenance Planner','support','Maintenance Planner','standby'),
('097','FEEDBACK','Feedback Analyst','support','Feedback Analyst','standby'),
('098','HEALTH','Service Health Analyst','support','Service Health Analyst','standby'),
('099','MIGRATE','Migration Planner','support','Migration Planner','standby'),
('100','HANDOFF','Customer Handoff Coordinator','support','Customer Handoff Coordinator','standby')
on conflict (id) do nothing;
