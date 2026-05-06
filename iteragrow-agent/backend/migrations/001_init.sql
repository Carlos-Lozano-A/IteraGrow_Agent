create extension if not exists pgcrypto;

create table if not exists app_users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  password_hash text not null,
  role text not null default 'operator',
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists clients (
  id uuid primary key default gen_random_uuid(),
  business_name text not null,
  contact_name text,
  email text,
  city text,
  status text not null default 'received',
  module text not null default 'seguimiento',
  current_phase text not null default 'phase-a',
  accepted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint clients_status_check check (status in ('received', 'accepted', 'archived')),
  constraint clients_module_check check (module in ('seguimiento', 'operacion')),
  constraint clients_current_phase_check check (current_phase in ('phase-a', 'phase-b'))
);

create table if not exists client_phase_records (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  phase text not null,
  status text not null default 'pending',
  form_data jsonb not null default '{}'::jsonb,
  generated_system jsonb not null default '{}'::jsonb,
  production_data jsonb not null default '{}'::jsonb,
  completed_at timestamptz,
  started_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint client_phase_records_phase_check check (phase in ('phase-a', 'phase-b')),
  constraint client_phase_records_status_check check (status in ('pending', 'active', 'completed')),
  constraint client_phase_records_unique_phase unique (client_id, phase)
);

create index if not exists clients_module_idx on clients(module);
create index if not exists clients_status_idx on clients(status);
create index if not exists clients_created_at_idx on clients(created_at desc);
create index if not exists client_phase_records_client_id_idx on client_phase_records(client_id);
