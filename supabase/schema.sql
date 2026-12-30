-- The database behind shared progress, voice notes and reminders (project "linie-a1").
-- Codes are stored as SHA-256 hashes only. To make a new one:
--   update public.access set code_hash = encode(extensions.digest('lyna-xxxxx-xxxxx-xxxxx-xxxxx','sha256'),'hex') where role = 'learner';
create extension if not exists pg_cron;
create extension if not exists pg_net;
create table public.config (k text primary key, v text not null);
create table public.access (code_hash text primary key, role text not null check (role in ('learner','coach')));
create table public.progress (id int primary key default 1 check (id = 1), doc jsonb not null default '{}', rev int not null default 0, tz text not null default 'UTC', updated_at timestamptz not null default now());
create table public.notes (id uuid primary key default gen_random_uuid(), title text not null check (length(title) between 1 and 120), unlock_on date not null, path text not null, mime text not null, secs int not null default 0, created_at timestamptz not null default now(), heard_at timestamptz);
create table public.devices (endpoint text primary key, p256dh text not null, auth text not null, role text not null check (role in ('learner','coach')), tz text not null default 'UTC', last_sent date, created_at timestamptz not null default now());
create index notes_unlock on public.notes (unlock_on);
alter table public.config enable row level security;
alter table public.access enable row level security;
alter table public.progress enable row level security;
alter table public.notes enable row level security;
alter table public.devices enable row level security;
revoke all on public.config, public.access, public.progress, public.notes, public.devices from anon, authenticated;
grant all on public.config, public.access, public.progress, public.notes, public.devices to service_role;
insert into public.progress (id) values (1);
insert into public.config (k, v) values ('cron_secret', encode(extensions.gen_random_bytes(32), 'hex'));
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('notes', 'notes', false, 6291456, array['audio/mp4','audio/webm','audio/mpeg','audio/ogg','audio/aac','audio/x-m4a','audio/wav']);
select cron.schedule('linie-a1-reminders', '*/5 * * * *', $$
  select net.http_post(
    url := 'https://dfcmhvohyhchixsjtteq.supabase.co/functions/v1/line',
    headers := jsonb_build_object('content-type','application/json','x-cron',(select v from public.config where k='cron_secret')),
    body := '{}'::jsonb, timeout_milliseconds := 20000)
  where exists (select 1 from public.devices)
$$);

-- Writing corner and speaking points
create table public.texts (id uuid primary key default gen_random_uuid(), task text not null, body text not null check (length(body) <= 3000), sent_at timestamptz not null default now(), fixed text, comment text, points numeric check (points between 0 and 10), fixed_at timestamptz, seen_at timestamptz);
create unique index texts_waiting on public.texts (task) where fixed_at is null;
create table public.scores (test int primary key check (test between 1 and 3), points numeric not null check (points between 0 and 15), note text, at timestamptz not null default now());
alter table public.texts enable row level security;
alter table public.scores enable row level security;
revoke all on public.texts, public.scores from anon, authenticated;
grant all on public.texts, public.scores to service_role;
