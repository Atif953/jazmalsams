-- JAZMALSAMS (JZS) — Phase 3 Conversion Engines Schema
-- Parent Entity: Gradorra Private Limited
-- Security: Row Level Security (RLS) enabled on all tables.
-- Inserts and reads are performed exclusively via authenticated server-side API routes
-- using the server-only SUPABASE_SERVICE_ROLE_KEY (never exposed to browser clients).

create extension if not exists "pgcrypto";

-- Shared updated_at trigger function
create or replace function public.jzs_set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. Project Cost Estimator & General Enquiries
create table if not exists public.project_inquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  full_name text not null,
  work_email text not null,
  company_name text not null,
  phone text,
  selected_platform text not null,
  selected_complexity text not null,
  selected_features jsonb not null default '[]'::jsonb,
  selected_amc_tier text not null default 'none',
  estimated_budget_band text not null check (estimated_budget_band in ('$5K–$15K', '$15K–$50K', '$50K+')),
  estimated_min_usd integer not null check (estimated_min_usd >= 0),
  estimated_max_usd integer,
  estimated_timeline_label text not null,
  project_summary text not null,
  nda_requested boolean not null default false,
  status text not null default 'received' check (status in ('received', 'reviewing', 'proposal_sent', 'archived')),
  source_route text not null default '/contact',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_project_inquiries_created_at on public.project_inquiries (created_at desc);
create index if not exists idx_project_inquiries_email on public.project_inquiries (work_email);

drop trigger if exists trg_project_inquiries_updated_at on public.project_inquiries;
create trigger trg_project_inquiries_updated_at
before update on public.project_inquiries
for each row execute function public.jzs_set_updated_at();

alter table public.project_inquiries enable row level security;

-- 2. Mutual NDA Requests & Signature Status Tracking
create table if not exists public.nda_requests (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  company_name text not null,
  company_jurisdiction text not null,
  company_address text not null,
  representative_name text not null,
  representative_title text not null,
  representative_email text not null,
  project_title text not null,
  project_scope text not null,
  effective_date date not null,
  term_months integer not null default 24 check (term_months in (12, 24, 36)),
  document_sha256 text not null,
  client_consent_at timestamptz not null default now(),
  signature_status text not null default 'draft_prepared' check (
    signature_status in (
      'draft_prepared',
      'pending_authorized_signing',
      'awaiting_client_signature',
      'awaiting_company_signature',
      'executed',
      'voided'
    )
  ),
  signing_provider text,
  external_envelope_id text,
  email_delivery_status text not null default 'not_sent' check (
    email_delivery_status in ('not_sent', 'queued', 'sent', 'failed')
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_nda_requests_created_at on public.nda_requests (created_at desc);
create index if not exists idx_nda_requests_status on public.nda_requests (signature_status);

drop trigger if exists trg_nda_requests_updated_at on public.nda_requests;
create trigger trg_nda_requests_updated_at
before update on public.nda_requests
for each row execute function public.jzs_set_updated_at();

alter table public.nda_requests enable row level security;

-- 3. Multi-Timezone Architect Discovery Bookings (15-Minute Sessions)
create table if not exists public.discovery_bookings (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  full_name text not null,
  work_email text not null,
  company_name text not null,
  topic text not null,
  visitor_timezone text not null check (
    visitor_timezone in ('US EST', 'UK GMT', 'UAE GST', 'EU CET', 'India IST')
  ),
  requested_date date not null,
  requested_slot_local text not null,
  slot_iso_utc timestamptz,
  duration_minutes smallint not null default 15 check (duration_minutes = 15),
  booking_status text not null default 'pending_calendar_confirmation' check (
    booking_status in (
      'pending_calendar_confirmation',
      'confirmed',
      'reschedule_requested',
      'cancelled'
    )
  ),
  calendar_provider text,
  external_event_id text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_discovery_bookings_date on public.discovery_bookings (requested_date, visitor_timezone);
create index if not exists idx_discovery_bookings_status on public.discovery_bookings (booking_status);

drop trigger if exists trg_discovery_bookings_updated_at on public.discovery_bookings;
create trigger trg_discovery_bookings_updated_at
before update on public.discovery_bookings
for each row execute function public.jzs_set_updated_at();

alter table public.discovery_bookings enable row level security;

-- 4. 24/7 AMC & Support SLA Configurations
create table if not exists public.amc_configurations (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  full_name text not null,
  work_email text not null,
  company_name text not null,
  application_summary text not null,
  sla_tier text not null check (sla_tier in ('essential', 'growth', 'mission_critical')),
  coverage_window text not null check (coverage_window in ('business_hours', 'extended_16x6', 'follow_the_sun_24x7')),
  response_target text not null check (response_target in ('2h', '45m', '15m')),
  maintenance_modules jsonb not null default '[]'::jsonb,
  billing_cycle text not null check (billing_cycle in ('monthly', 'annual')),
  estimated_monthly_usd integer not null check (estimated_monthly_usd >= 0),
  estimated_annual_usd integer not null check (estimated_annual_usd >= 0),
  sla_status text not null default 'inquiry_submitted' check (
    sla_status in ('inquiry_submitted', 'audit_pending', 'active_contract', 'archived')
  ),
  monitoring_active boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_amc_configurations_created_at on public.amc_configurations (created_at desc);
create index if not exists idx_amc_configurations_status on public.amc_configurations (sla_status);

drop trigger if exists trg_amc_configurations_updated_at on public.amc_configurations;
create trigger trg_amc_configurations_updated_at
before update on public.amc_configurations
for each row execute function public.jzs_set_updated_at();

alter table public.amc_configurations enable row level security;
