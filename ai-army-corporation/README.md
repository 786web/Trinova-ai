# AI ARMY CORPORATION

A mobile-responsive command workspace for a multi-department AI operations platform.

## Current implementation
- Responsive command-center dashboard
- MAXIMUS CEO command input with local task queue
- Department directory and workforce planning
- Task creation and setup-readiness indicators
- Secure integration placeholders for GitHub, Vercel, Supabase and AI providers

## Run locally
```bash
npm install
npm run dev
```

## Environment setup
Copy `.env.example` to `.env.local` when backend integrations are added. Never commit real API keys.

## Important status
This is the initial application foundation. AI agents, persistent database storage, OAuth integrations, deployment actions, and provider routing are not live until their server-side integrations are configured and tested. The interface labels pending integrations honestly; no simulated provider connection is presented as live.

## Planned architecture
- Next.js App Router
- Server-side provider gateway with an allowlist of free model IDs
- Supabase authentication, database and row-level security
- GitHub OAuth/App integration with least-privilege repository scope
- Vercel deployment integration
- Human approval for production releases and destructive operations
