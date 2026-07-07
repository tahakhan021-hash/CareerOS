# CareerOS

AI-powered personal job search CRM.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` from `.env.example`:
```bash
cp .env.example .env.local
```

3. Add Supabase and OpenAI keys.

4. Run Supabase SQL:
Open Supabase SQL Editor and run `supabase/schema.sql`.

5. Start app:
```bash
npm run dev
```

Open http://localhost:3000

## Current Build
- Dashboard
- Timeline
- Resume Library
- Applications table
- AI Job Analyzer API
- Cover Letter API
- LinkedIn Message API
- Supabase schema with RLS

## Next Build Tasks
- Replace sample data with Supabase queries.
- Add create/edit modals for applications and resumes.
- Add Supabase Storage file upload.
- Build Kanban board.
- Persist AI analyses.
