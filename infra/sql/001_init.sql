-- PlayNight MVP initial tables (simplified)
-- Required extension for gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS member(
  id uuid default gen_random_uuid() primary key,
  tenant_id text,
  name text,
  level int default 1,
  contribution_score int default 0,
  inviter_id uuid,
  join_date timestamptz default now()
);

CREATE TABLE IF NOT EXISTS member_level(
  id serial primary key,
  tenant_id text,
  name text,
  min_spend numeric,
  min_visits int,
  min_referrals int,
  config_json jsonb
);

CREATE TABLE IF NOT EXISTS quest(
  id uuid default gen_random_uuid() primary key,
  tenant_id text,
  role text, -- member|staff
  title text,
  points int,
  repeatable boolean default true,
  expire_at timestamptz
);

CREATE TABLE IF NOT EXISTS quest_log(
  id uuid default gen_random_uuid() primary key,
  tenant_id text,
  quest_id uuid,
  subject_id uuid,
  subject_type text, -- member|staff
  completed_at timestamptz default now()
);

CREATE TABLE IF NOT EXISTS point_account(
  id uuid default gen_random_uuid() primary key,
  tenant_id text,
  member_id uuid,
  balance int default 0
);

CREATE TABLE IF NOT EXISTS point_tx(
  id uuid default gen_random_uuid() primary key,
  tenant_id text,
  account_id uuid,
  type text, -- earn|spend|adjust|rollback
  amount int,
  source text,
  idem_key text,
  created_at timestamptz default now()
);

-- Minimal ticket/pos to hook with
CREATE TABLE IF NOT EXISTS pos_order(
  id uuid default gen_random_uuid() primary key,
  tenant_id text,
  member_id uuid,
  amount numeric,
  state text,
  created_at timestamptz default now()
);

CREATE TABLE IF NOT EXISTS wallet_account(
  id uuid default gen_random_uuid() primary key,
  tenant_id text,
  user_id uuid,
  balance numeric default 0,
  status text
);

CREATE TABLE IF NOT EXISTS wallet_tx(
  id uuid default gen_random_uuid() primary key,
  account_id uuid,
  type text, -- topup|grant|redeem|refund
  amount numeric,
  idem_key text,
  created_at timestamptz default now()
);
