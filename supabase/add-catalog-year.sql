-- The starting year of the student's catalog. Existing students choose their own year.
alter table public.profiles add column if not exists catalog_year smallint
  check (catalog_year between 2000 and 2200);
