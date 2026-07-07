create extension if not exists "uuid-ossp";

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  email text,
  job_search_started_at date default current_date,
  target_role text,
  target_locations text[],
  created_at timestamptz default now()
);

create table public.resumes (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  sector text,
  region text,
  file_url text,
  version text default 'v1.0',
  notes text,
  created_at timestamptz default now()
);

create table public.applications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  company_name text not null,
  role_title text not null,
  country text,
  sector text,
  job_url text,
  salary_range text,
  status text default 'Wishlist',
  resume_id uuid references public.resumes(id) on delete set null,
  applied_date date,
  follow_up_date date,
  notes text,
  created_at timestamptz default now()
);

create table public.contacts (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  company text,
  role text,
  email text,
  linkedin_url text,
  contact_type text,
  last_contacted_at date,
  next_follow_up_at date,
  notes text,
  created_at timestamptz default now()
);

create table public.interviews (
  id uuid primary key default uuid_generate_v4(),
  application_id uuid references public.applications(id) on delete cascade not null,
  interview_date timestamptz,
  interview_type text,
  interviewers text,
  questions text,
  answers text,
  feedback text,
  confidence_score integer check (confidence_score between 1 and 10),
  next_steps text,
  created_at timestamptz default now()
);

create table public.timeline_events (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  application_id uuid references public.applications(id) on delete cascade,
  event_type text not null,
  title text not null,
  description text,
  event_date date default current_date,
  created_at timestamptz default now()
);

create table public.ai_analyses (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  application_id uuid references public.applications(id) on delete set null,
  resume_id uuid references public.resumes(id) on delete set null,
  job_description text not null,
  match_score integer,
  missing_keywords text[],
  suggested_resume_edits text,
  recommended_resume_id uuid references public.resumes(id) on delete set null,
  cover_letter text,
  linkedin_message text,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
alter table public.resumes enable row level security;
alter table public.applications enable row level security;
alter table public.contacts enable row level security;
alter table public.interviews enable row level security;
alter table public.timeline_events enable row level security;
alter table public.ai_analyses enable row level security;

create policy "profiles own rows" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "resumes own rows" on public.resumes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "applications own rows" on public.applications for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "contacts own rows" on public.contacts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "timeline own rows" on public.timeline_events for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "ai analyses own rows" on public.ai_analyses for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "interviews via application owner" on public.interviews for all using (
  exists (select 1 from public.applications a where a.id = application_id and a.user_id = auth.uid())
) with check (
  exists (select 1 from public.applications a where a.id = application_id and a.user_id = auth.uid())
);
