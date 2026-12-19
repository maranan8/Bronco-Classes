-- Run this once in the Supabase SQL editor for your project.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  major text,
  class_year smallint check (class_year between 2000 and 2200),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- The starting year of the student's catalog. Existing students choose their own year.
alter table public.profiles add column if not exists catalog_year smallint
  check (catalog_year between 2000 and 2200);

create table if not exists public.saved_courses (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_code text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, course_code)
);

create table if not exists public.completed_courses (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_code text not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, course_code)
);

create table if not exists public.major_requests (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  major_name text not null check (char_length(trim(major_name)) between 2 and 120),
  college text,
  comments text,
  status text not null default 'requested' check (status in ('requested', 'planned', 'added', 'closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.bug_reports (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  summary text not null check (char_length(trim(summary)) between 2 and 160),
  location text,
  details text not null check (char_length(trim(details)) between 2 and 1000),
  status text not null default 'reported' check (status in ('reported', 'reviewing', 'fixed', 'closed')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.saved_courses enable row level security;
alter table public.completed_courses enable row level security;
alter table public.major_requests enable row level security;
alter table public.bug_reports enable row level security;

drop policy if exists "Anyone can submit major requests" on public.major_requests;
create policy "Anyone can submit major requests" on public.major_requests
  for insert with check (user_id is null or (select auth.uid()) = user_id);

drop policy if exists "Anyone can submit bug reports" on public.bug_reports;
create policy "Anyone can submit bug reports" on public.bug_reports
  for insert with check (user_id is null or (select auth.uid()) = user_id);

drop policy if exists "Users can read their own profile" on public.profiles;
drop policy if exists "Users can create their own profile" on public.profiles;
drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can read their own profile" on public.profiles
  for select using ((select auth.uid()) = id);
create policy "Users can create their own profile" on public.profiles
  for insert with check ((select auth.uid()) = id);
create policy "Users can update their own profile" on public.profiles
  for update using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

drop policy if exists "Users can read their saved courses" on public.saved_courses;
drop policy if exists "Users can save courses" on public.saved_courses;
drop policy if exists "Users can update their saved courses" on public.saved_courses;
drop policy if exists "Users can remove saved courses" on public.saved_courses;
create policy "Users can read their saved courses" on public.saved_courses
  for select using ((select auth.uid()) = user_id);
create policy "Users can save courses" on public.saved_courses
  for insert with check ((select auth.uid()) = user_id);
create policy "Users can update their saved courses" on public.saved_courses
  for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Users can remove saved courses" on public.saved_courses
  for delete using ((select auth.uid()) = user_id);

drop policy if exists "Users can read their completed courses" on public.completed_courses;
drop policy if exists "Users can add their completed courses" on public.completed_courses;
drop policy if exists "Users can add completed courses" on public.completed_courses;
drop policy if exists "Users can update their completed courses" on public.completed_courses;
drop policy if exists "Users can remove their completed courses" on public.completed_courses;
drop policy if exists "Users can remove completed courses" on public.completed_courses;
create policy "Users can read their completed courses" on public.completed_courses
  for select using ((select auth.uid()) = user_id);
create policy "Users can add completed courses" on public.completed_courses
  for insert with check ((select auth.uid()) = user_id);
create policy "Users can update their completed courses" on public.completed_courses
  for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Users can remove completed courses" on public.completed_courses
  for delete using ((select auth.uid()) = user_id);

create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(
    new.raw_user_meta_data ->> 'display_name',
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'name',
    ''
  ));
  return new;
end;
$$;

drop trigger if exists create_profile_after_signup on auth.users;
create trigger create_profile_after_signup
  after insert on auth.users
  for each row execute procedure public.create_profile_for_new_user();
