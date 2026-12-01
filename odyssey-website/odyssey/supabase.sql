create table if not exists settings (id int primary key, config jsonb not null);
create table if not exists registrations (
  id bigint generated always as identity primary key,
  roll_number text unique not null,
  answers jsonb not null,
  created_at timestamptz default now()
);
alter table settings enable row level security;
alter table registrations enable row level security;
