-- Run this in Supabase Dashboard → SQL Editor to enable cross-device sync.

-- Balance (single row)
create table if not exists public.balance (
  id text primary key default 'default',
  value real not null default 2000
);

insert into public.balance (id, value) values ('default', 2000)
on conflict (id) do nothing;

-- Transactions
create table if not exists public.transactions (
  id text primary key,
  amount real not null,
  description text not null,
  date text not null,
  type text not null check (type in ('income', 'expense'))
);

-- Allow anonymous read/write for the app (use RLS in production if you add auth)
alter table public.balance enable row level security;
alter table public.transactions enable row level security;

create policy "Allow all for balance" on public.balance for all using (true) with check (true);
create policy "Allow all for transactions" on public.transactions for all using (true) with check (true);
