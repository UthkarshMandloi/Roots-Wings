export const databaseSchema = `
create table profiles (
  id uuid primary key references auth.users(id),
  role text check (role in ('student', 'parent')) not null default 'student',
  display_name text,
  age int,
  avatar_url text,
  xp int default 0,
  streak_count int default 0,
  created_at timestamptz default now()
);

create table onboarding_answers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  question_key text not null,
  answer jsonb not null,
  created_at timestamptz default now()
);

create table interests (
  id text primary key,
  title text not null,
  category text not null,
  tags text[] default '{}',
  description text,
  media_url text
);

create table challenges (
  id text primary key,
  interest_id text references interests(id),
  title text not null,
  difficulty text,
  reward_xp int default 0,
  steps jsonb not null default '[]'
);

create table submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  challenge_id text references challenges(id),
  asset_url text,
  reflection text,
  status text default 'submitted',
  created_at timestamptz default now()
);

create table saved_interests (
  user_id uuid references profiles(id) on delete cascade,
  interest_id text references interests(id),
  created_at timestamptz default now(),
  primary key (user_id, interest_id)
);

create table ai_insights (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  insight text not null,
  source jsonb,
  created_at timestamptz default now()
);

create table communities (
  id text primary key,
  name text not null,
  description text,
  tags text[] default '{}'
);

create table community_posts (
  id uuid primary key default gen_random_uuid(),
  community_id text references communities(id),
  user_id uuid references profiles(id),
  body text not null,
  project_url text,
  reactions jsonb default '{}',
  created_at timestamptz default now()
);

create table opportunities (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  organization text not null,
  mode text,
  beginner_friendly boolean default true,
  tags text[] default '{}',
  deadline text,
  apply_url text
);

create table parent_links (
  parent_id uuid references profiles(id),
  student_id uuid references profiles(id),
  status text default 'active',
  primary key (parent_id, student_id)
);
`;
