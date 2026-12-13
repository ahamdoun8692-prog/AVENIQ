create table if not exists public.contact_submissions (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) between 3 and 254),
  phone text check (phone is null or char_length(phone) <= 40),
  service text check (service is null or service in ('website', 'ecommerce', 'brand', 'digital')),
  message text not null check (char_length(message) between 10 and 5000),
  created_at timestamptz not null default now()
);

alter table public.contact_submissions enable row level security;

revoke all on table public.contact_submissions from anon, authenticated;
grant insert on table public.contact_submissions to anon;

drop policy if exists "Public can submit contact requests"
  on public.contact_submissions;

create policy "Public can submit contact requests"
  on public.contact_submissions
  for insert
  to anon
  with check (
    char_length(trim(name)) between 2 and 120
    and char_length(trim(email)) between 3 and 254
    and position('@' in email) > 1
    and char_length(trim(message)) between 10 and 5000
    and (phone is null or char_length(phone) <= 40)
    and (service is null or service in ('website', 'ecommerce', 'brand', 'digital'))
  );
