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
