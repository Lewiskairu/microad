-- Profiles table
create table profiles (
  id uuid references auth.users on delete cascade,
  full_name text,
  email text unique,
  role text check (role in ('admin', 'client')) default 'client',
  company text,
  phone text,
  created_at timestamp default now(),
  primary key (id)
);

-- Leads table
create table leads (
  id uuid default gen_random_uuid() primary key,
  full_name text not null,
  email text not null,
  phone text,
  company text,
  service_interest text,
  message text,
  status text check (status in ('new', 'contacted', 'qualified', 'closed')) default 'new',
  created_at timestamp default now()
);

-- Projects table
create table projects (
  id uuid default gen_random_uuid() primary key,
  client_id uuid references profiles(id),
  title text not null,
  description text,
  service_type text,
  status text check (status in ('discovery', 'planning', 'execution', 'optimization', 'complete')) default 'discovery',
  start_date date,
  end_date date,
  kpis jsonb,
  created_at timestamp default now()
);

-- Reports table
create table reports (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references projects(id),
  client_id uuid references profiles(id),
  title text not null,
  file_url text,
  summary text,
  created_at timestamp default now()
);

-- Testimonials table
create table testimonials (
  id uuid default gen_random_uuid() primary key,
  client_name text not null,
  company text,
  industry text,
  quote text not null,
  impact_metric text,
  is_published boolean default false,
  created_at timestamp default now()
);

-- Services table
create table services (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  features jsonb,
  is_active boolean default true,
  display_order int,
  created_at timestamp default now()
);

-- Row Level Security (RLS) Setup
alter table profiles enable row level security;
alter table leads enable row level security;
alter table projects enable row level security;
alter table reports enable row level security;
alter table testimonials enable row level security;
alter table services enable row level security;

-- Admin Policy Function (returns true if auth user has 'admin' role)
create or replace function public.is_admin()
returns boolean as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$ language sql security definer;

-- Profiles Policies
create policy "Users can view their own profile" on profiles for select using (auth.uid() = id);
create policy "Admins can view all profiles" on profiles for all using (is_admin());

-- Leads Policies
create policy "Anyone can insert leads" on leads for insert with check (true);
create policy "Admins can manage leads" on leads for all using (is_admin());

-- Projects Policies
create policy "Clients can view their own projects" on projects for select using (auth.uid() = client_id);
create policy "Admins can manage all projects" on projects for all using (is_admin());

-- Reports Policies
create policy "Clients can view their own reports" on reports for select using (auth.uid() = client_id);
create policy "Admins can manage all reports" on reports for all using (is_admin());

-- Testimonials & Services Policies
create policy "Anyone can view published testimonials" on testimonials for select using (is_published = true);
create policy "Admins can manage testimonials" on testimonials for all using (is_admin());
create policy "Anyone can view active services" on services for select using (is_active = true);
create policy "Admins can manage services" on services for all using (is_admin());

-- Performance Indexes
create index idx_projects_client_id on projects(client_id);
create index idx_reports_client_id on reports(client_id);
create index idx_leads_status on leads(status);
