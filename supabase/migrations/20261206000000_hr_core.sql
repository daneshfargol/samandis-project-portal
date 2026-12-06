-- Core HR schema for a single project. All personnel data is protected by RLS.

create or replace function public.hr_can_manage(p_project uuid)
returns boolean
language sql
stable
set search_path = public
as 'select exists (
  select 1
  from public.sm_members member
  where member.project_id = p_project
    and member.user_id = auth.uid()
    and member.active = true
    and member.role in (''director'', ''supervisor'')
)';

create or replace function public.hr_touch_updated_at()
returns trigger
language plpgsql
set search_path = public
as 'begin
  new.updated_at = now();
  return new;
end;';

create table if not exists public.hr_units (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.sm_projects(id) on delete cascade,
  name text not null check (length(trim(name)) between 2 and 120),
  code text not null check (length(trim(code)) between 2 and 30),
  parent_id uuid references public.hr_units(id) on delete set null,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(project_id, code)
);

create table if not exists public.hr_positions (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.sm_projects(id) on delete cascade,
  unit_id uuid references public.hr_units(id) on delete set null,
  title text not null check (length(trim(title)) between 2 and 120),
  discipline text not null default '',
  required_skills text[] not null default '{}',
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(project_id, title)
);

create table if not exists public.hr_personnel (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.sm_projects(id) on delete cascade,
  member_id uuid unique references public.sm_members(id) on delete set null,
  personnel_code text not null check (length(trim(personnel_code)) between 1 and 40),
  full_name text not null check (length(trim(full_name)) between 2 and 160),
  national_id text check (national_id is null or national_id ~ '^[0-9]{10}$'),
  phone text,
  discipline text not null default '',
  position_id uuid references public.hr_positions(id) on delete set null,
  unit_id uuid references public.hr_units(id) on delete set null,
  employment_type text not null default 'contractor' check (employment_type in ('employee','contractor','consultant','intern')),
  started_on date,
  ended_on date,
  status text not null default 'active' check (status in ('active','inactive')),
  emergency_contact jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ended_on is null or started_on is null or ended_on >= started_on),
  unique(project_id, personnel_code),
  unique(project_id, national_id)
);

create table if not exists public.hr_attendance_imports (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.sm_projects(id) on delete cascade,
  source_name text not null check (length(trim(source_name)) between 1 and 255),
  source_type text not null check (source_type in ('csv','xlsx','manual','device_api')),
  original_file_path text,
  imported_by uuid references auth.users(id) on delete set null,
  imported_at timestamptz not null default now(),
  column_map jsonb not null default '{}'::jsonb,
  source_hash text,
  row_count integer not null default 0 check (row_count >= 0)
);

create table if not exists public.hr_attendance_entries (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.sm_projects(id) on delete cascade,
  personnel_id uuid not null references public.hr_personnel(id) on delete restrict,
  import_id uuid references public.hr_attendance_imports(id) on delete set null,
  attendance_day date not null,
  check_in_at timestamptz,
  check_out_at timestamptz,
  source_row integer,
  source_payload jsonb not null default '{}'::jsonb,
  entry_status text not null default 'normal' check (entry_status in ('normal','duplicate','incomplete','invalid','corrected')),
  created_at timestamptz not null default now(),
  check (check_out_at is null or check_in_at is null or check_out_at >= check_in_at),
  unique(import_id, source_row)
);

create table if not exists public.hr_attendance_corrections (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.sm_projects(id) on delete cascade,
  attendance_entry_id uuid not null references public.hr_attendance_entries(id) on delete restrict,
  before_value jsonb not null,
  after_value jsonb not null,
  reason text not null check (length(trim(reason)) between 3 and 1000),
  corrected_by uuid references auth.users(id) on delete set null,
  corrected_at timestamptz not null default now()
);

create table if not exists public.hr_work_rules (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.sm_projects(id) on delete cascade,
  title text not null check (length(trim(title)) between 2 and 120),
  effective_from date not null,
  effective_to date,
  workdays smallint[] not null default '{0,1,2,3,4,5}',
  standard_minutes integer not null default 480 check (standard_minutes between 1 and 1440),
  grace_minutes integer not null default 0 check (grace_minutes between 0 and 180),
  overtime_after_minutes integer,
  holidays jsonb not null default '[]'::jsonb,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (effective_to is null or effective_to >= effective_from)
);

create table if not exists public.hr_leave_requests (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.sm_projects(id) on delete cascade,
  personnel_id uuid not null references public.hr_personnel(id) on delete restrict,
  request_type text not null check (request_type in ('leave','mission')),
  starts_on date not null,
  ends_on date not null,
  reason text not null default '',
  status text not null default 'pending' check (status in ('pending','approved','rejected','cancelled')),
  reviewer_id uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  review_note text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_on >= starts_on)
);

create table if not exists public.hr_personnel_contracts (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.sm_projects(id) on delete cascade,
  personnel_id uuid not null references public.hr_personnel(id) on delete restrict,
  contract_number text,
  contract_type text not null default 'employment',
  starts_on date not null,
  ends_on date,
  status text not null default 'active' check (status in ('draft','active','expired','terminated')),
  document_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_on is null or ends_on >= starts_on)
);

create table if not exists public.hr_document_records (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.sm_projects(id) on delete cascade,
  personnel_id uuid not null references public.hr_personnel(id) on delete restrict,
  document_type text not null check (length(trim(document_type)) between 2 and 120),
  title text not null check (length(trim(title)) between 2 and 180),
  expires_on date,
  document_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.hr_training_categories (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.sm_projects(id) on delete cascade,
  name text not null check (length(trim(name)) between 2 and 120),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  unique(project_id, name)
);

create table if not exists public.hr_trainings (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.sm_projects(id) on delete cascade,
  category_id uuid references public.hr_training_categories(id) on delete set null,
  title text not null check (length(trim(title)) between 2 and 240),
  discipline text not null default '',
  level text not null default 'intermediate' check (level in ('introductory','intermediate','advanced')),
  skills text[] not null default '{}',
  summary text not null default '',
  provider text not null default '',
  source_url text,
  published_on date,
  updated_on date,
  duration_minutes integer check (duration_minutes is null or duration_minutes > 0),
  cost numeric(14,2) check (cost is null or cost >= 0),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.hr_personnel_trainings (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.sm_projects(id) on delete cascade,
  personnel_id uuid not null references public.hr_personnel(id) on delete restrict,
  training_id uuid not null references public.hr_trainings(id) on delete restrict,
  status text not null default 'suggested' check (status in ('suggested','saved','enrolled','completed')),
  suggestion_reason text not null default '',
  completed_on date,
  certificate_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(personnel_id, training_id)
);

create table if not exists public.hr_audit_log (
  id bigint generated always as identity primary key,
  project_id uuid not null references public.sm_projects(id) on delete cascade,
  entity_type text not null,
  entity_id uuid,
  action text not null check (action in ('create','update','deactivate','import','correct','review')),
  payload jsonb not null default '{}'::jsonb,
  actor_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists hr_personnel_project_status_idx on public.hr_personnel(project_id, status);
create index if not exists hr_attendance_day_idx on public.hr_attendance_entries(project_id, attendance_day);
create index if not exists hr_contract_expiry_idx on public.hr_personnel_contracts(project_id, ends_on);
create index if not exists hr_document_expiry_idx on public.hr_document_records(project_id, expires_on);
create index if not exists hr_leave_period_idx on public.hr_leave_requests(project_id, starts_on, ends_on);
create index if not exists hr_training_discipline_idx on public.hr_trainings(project_id, discipline, level);

create trigger hr_units_touch before update on public.hr_units for each row execute function public.hr_touch_updated_at();
create trigger hr_positions_touch before update on public.hr_positions for each row execute function public.hr_touch_updated_at();
create trigger hr_personnel_touch before update on public.hr_personnel for each row execute function public.hr_touch_updated_at();
create trigger hr_work_rules_touch before update on public.hr_work_rules for each row execute function public.hr_touch_updated_at();
create trigger hr_leave_requests_touch before update on public.hr_leave_requests for each row execute function public.hr_touch_updated_at();
create trigger hr_contracts_touch before update on public.hr_personnel_contracts for each row execute function public.hr_touch_updated_at();
create trigger hr_documents_touch before update on public.hr_document_records for each row execute function public.hr_touch_updated_at();
create trigger hr_trainings_touch before update on public.hr_trainings for each row execute function public.hr_touch_updated_at();
create trigger hr_personnel_trainings_touch before update on public.hr_personnel_trainings for each row execute function public.hr_touch_updated_at();

alter table public.hr_units enable row level security;
alter table public.hr_positions enable row level security;
alter table public.hr_personnel enable row level security;
alter table public.hr_attendance_imports enable row level security;
alter table public.hr_attendance_entries enable row level security;
alter table public.hr_attendance_corrections enable row level security;
alter table public.hr_work_rules enable row level security;
alter table public.hr_leave_requests enable row level security;
alter table public.hr_personnel_contracts enable row level security;
alter table public.hr_document_records enable row level security;
alter table public.hr_training_categories enable row level security;
alter table public.hr_trainings enable row level security;
alter table public.hr_personnel_trainings enable row level security;
alter table public.hr_audit_log enable row level security;

grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;

create policy hr_units_read on public.hr_units for select to authenticated using (public.sm_has_access(project_id));
create policy hr_units_manage on public.hr_units for all to authenticated using (public.hr_can_manage(project_id)) with check (public.hr_can_manage(project_id));
create policy hr_positions_read on public.hr_positions for select to authenticated using (public.sm_has_access(project_id));
create policy hr_positions_manage on public.hr_positions for all to authenticated using (public.hr_can_manage(project_id)) with check (public.hr_can_manage(project_id));
create policy hr_personnel_read on public.hr_personnel for select to authenticated using (public.sm_has_access(project_id));
create policy hr_personnel_manage on public.hr_personnel for all to authenticated using (public.hr_can_manage(project_id)) with check (public.hr_can_manage(project_id));
create policy hr_attendance_imports_read on public.hr_attendance_imports for select to authenticated using (public.sm_has_access(project_id));
create policy hr_attendance_imports_manage on public.hr_attendance_imports for all to authenticated using (public.hr_can_manage(project_id)) with check (public.hr_can_manage(project_id));
create policy hr_attendance_entries_read on public.hr_attendance_entries for select to authenticated using (public.sm_has_access(project_id));
create policy hr_attendance_entries_manage on public.hr_attendance_entries for all to authenticated using (public.hr_can_manage(project_id)) with check (public.hr_can_manage(project_id));
create policy hr_attendance_corrections_read on public.hr_attendance_corrections for select to authenticated using (public.sm_has_access(project_id));
create policy hr_attendance_corrections_manage on public.hr_attendance_corrections for all to authenticated using (public.hr_can_manage(project_id)) with check (public.hr_can_manage(project_id));
create policy hr_work_rules_read on public.hr_work_rules for select to authenticated using (public.sm_has_access(project_id));
create policy hr_work_rules_manage on public.hr_work_rules for all to authenticated using (public.hr_can_manage(project_id)) with check (public.hr_can_manage(project_id));
create policy hr_leave_requests_read on public.hr_leave_requests for select to authenticated using (public.sm_has_access(project_id));
create policy hr_leave_requests_manage on public.hr_leave_requests for all to authenticated using (public.hr_can_manage(project_id)) with check (public.hr_can_manage(project_id));
create policy hr_contracts_read on public.hr_personnel_contracts for select to authenticated using (public.sm_has_access(project_id));
create policy hr_contracts_manage on public.hr_personnel_contracts for all to authenticated using (public.hr_can_manage(project_id)) with check (public.hr_can_manage(project_id));
create policy hr_documents_read on public.hr_document_records for select to authenticated using (public.sm_has_access(project_id));
create policy hr_documents_manage on public.hr_document_records for all to authenticated using (public.hr_can_manage(project_id)) with check (public.hr_can_manage(project_id));
create policy hr_training_categories_read on public.hr_training_categories for select to authenticated using (public.sm_has_access(project_id));
create policy hr_training_categories_manage on public.hr_training_categories for all to authenticated using (public.hr_can_manage(project_id)) with check (public.hr_can_manage(project_id));
create policy hr_trainings_read on public.hr_trainings for select to authenticated using (public.sm_has_access(project_id));
create policy hr_trainings_manage on public.hr_trainings for all to authenticated using (public.hr_can_manage(project_id)) with check (public.hr_can_manage(project_id));
create policy hr_personnel_trainings_read on public.hr_personnel_trainings for select to authenticated using (public.sm_has_access(project_id));
create policy hr_personnel_trainings_manage on public.hr_personnel_trainings for all to authenticated using (public.hr_can_manage(project_id)) with check (public.hr_can_manage(project_id));
create policy hr_audit_log_read on public.hr_audit_log for select to authenticated using (public.sm_has_access(project_id));
create policy hr_audit_log_manage on public.hr_audit_log for all to authenticated using (public.hr_can_manage(project_id)) with check (public.hr_can_manage(project_id));
