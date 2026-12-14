# AI ARMY CORPORATION — implementation plan

## Operating model
MAXIMUS is the coordinator. A request is classified, converted into a task plan, assigned to a department, and routed to the appropriate tools. Employee records represent specialist roles; they are not 100 separately billed model sessions. Only the workers required for a task should be activated.

## Security boundaries
- Provider secrets belong in server-side environment variables only.
- The command API verifies the caller's Supabase access token before processing.
- Supabase Row Level Security isolates user-owned tasks, approvals and audit records.
- Production deployment, destructive repository/database actions and domain changes require explicit human approval.
- Security testing must be limited to websites and systems the workspace owner is authorized to assess.

## Free-provider policy
The initial router only considers configured providers and explicitly configured model IDs. OpenRouter is accepted only when the model ID ends in `:free`. There is no paid-model fallback. Free tiers still have rate limits, changing availability and provider terms; the app cannot promise unlimited service. When providers are unavailable, tasks should remain queued for later retry.

## Integration stages
1. Configure Supabase project and apply `supabase/migrations/0001_initial.sql`.
2. Set server-side Supabase URL and anon key.
3. Add provider keys and eligible free model IDs in deployment environment variables.
4. Add GitHub App/OAuth with least-privilege repository access.
5. Add Vercel integration and preview deployments.
6. Add background task execution, durable queue, audit logging and approval workflows.
7. Run automated tests and a defensive security review before production use.

## Current scope
This repository contains the responsive dashboard foundation, department/task schema and an authenticated server-side AI provider gateway. GitHub/Vercel automation, persistent task writes, a complete login experience, and worker execution still require the next implementation stages and live credentials.
