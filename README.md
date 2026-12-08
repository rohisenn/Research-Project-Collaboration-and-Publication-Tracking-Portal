# Research Project Collaboration and Publication Tracking Portal

Phase 1 is a responsive React + Vite interface for a college research collaboration workspace.

## Run locally

```bash
npm install
copy .env.example .env.local
npm run dev
```

Supabase is not connected until valid values are added to `.env.local`. Authentication screens are intentionally interface-only in Phase 1.

## Routes

- `/` landing page
- `/login` sign in interface
- `/register` registration interface
- `/forgot-password` password reset interface
- `/admin/dashboard` admin placeholder dashboard preview
- `/faculty/dashboard` faculty placeholder dashboard preview
- `/student/dashboard` student placeholder dashboard preview

## Phase 1 validation

```bash
npm run build
```
