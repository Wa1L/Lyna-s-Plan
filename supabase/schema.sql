-- The database behind shared progress, voice notes and reminders (project "linie-a1").
-- Accounts are in public.accounts, passwords as bcrypt hashes only. To set one (never commit it):
--   insert into public.accounts (name, role, pw_hash) values ('lyna', 'learner', extensions.crypt('...', extensions.gen_salt('bf', 11)));
--   update public.accounts set pw_hash = extensions.crypt('...', extensions.gen_salt('bf', 11)), fails = 0, locked_until = null where name = 'lyna';
-- public.access holds one row per signed-in device (SHA-256 of its token). Delete rows to sign devices out.
create extension if not exists pg_cron;
create extension if not exists pg_net;
create table public.config (k text primary key, v text not null);
create table public.access (code_hash text primary key, role text not null check (role in ('learner','coach')), created_at timestamptz not null default now());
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

create table public.accounts (name text primary key, role text not null check (role in ('learner','coach')), pw_hash text not null, fails int not null default 0, locked_until timestamptz);
alter table public.accounts enable row level security;
revoke all on public.accounts from anon, authenticated;
grant all on public.accounts to service_role;
create function public.sign_in(p_name text, p_pw text, p_token_hash text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare a public.accounts;
begin
  select * into a from public.accounts where name = p_name for update;
  if not found then return jsonb_build_object('error', 'login'); end if;
  if a.locked_until > now() then return jsonb_build_object('error', 'wait', 'mins', ceil(extract(epoch from a.locked_until - now()) / 60)); end if;
  if extensions.crypt(p_pw, a.pw_hash) <> a.pw_hash then
    update public.accounts set fails = a.fails + 1, locked_until = case when a.fails >= 4 then now() + make_interval(mins => least(60, (2 ^ least(a.fails - 4, 6))::int)) end where name = p_name;
    return jsonb_build_object('error', 'login');
  end if;
  update public.accounts set fails = 0, locked_until = null where name = p_name;
  insert into public.access (code_hash, role) values (p_token_hash, a.role);
  return jsonb_build_object('role', a.role);
end $$;
revoke all on function public.sign_in(text, text, text) from public, anon, authenticated;
grant execute on function public.sign_in(text, text, text) to service_role;
