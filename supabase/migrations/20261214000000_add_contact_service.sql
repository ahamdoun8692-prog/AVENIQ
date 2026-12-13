alter table public.contact_submissions
  add column if not exists service text
  check (service is null or service in ('website', 'ecommerce', 'brand', 'digital'));
