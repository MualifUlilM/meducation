-- ============================================================
-- MEDUCATION — Initial Schema
-- ============================================================

-- ============================================================
-- EXTENSIONS
-- ============================================================
create extension if not exists "uuid-ossp";

-- ============================================================
-- PROFILES
-- extends auth.users, auto-created saat signup
-- ============================================================
create table public.profiles (
  id             uuid references auth.users on delete cascade primary key,
  name           text,
  avatar_url     text,
  xp             integer not null default 0,
  level          integer not null default 1,
  streak         integer not null default 0,
  longest_streak integer not null default 0,
  last_active    date,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- ============================================================
-- FASE
-- ============================================================
create table public.fase (
  id          uuid default gen_random_uuid() primary key,
  slug        text not null unique,
  title       text not null,
  description text not null,
  icon        text not null,
  order_num   integer not null,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ============================================================
-- TOPIK
-- ============================================================
create table public.topik (
  id          uuid default gen_random_uuid() primary key,
  fase_id     uuid not null references public.fase(id) on delete cascade,
  slug        text not null,
  title       text not null,
  description text not null,
  icon        text not null,
  order_num   integer not null,
  duration    text not null,
  xp_reward   integer not null default 50,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique(fase_id, slug)
);

-- ============================================================
-- MATERI
-- ============================================================
create table public.materi (
  id         uuid default gen_random_uuid() primary key,
  topik_id   uuid not null references public.topik(id) on delete cascade unique,
  content    text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================================
-- QUIZ_SOAL
-- ============================================================
create table public.quiz_soal (
  id          uuid default gen_random_uuid() primary key,
  topik_id    uuid not null references public.topik(id) on delete cascade,
  question    text not null,
  explanation text not null,
  order_num   integer not null default 0,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ============================================================
-- QUIZ_PILIHAN
-- ============================================================
create table public.quiz_pilihan (
  id         uuid default gen_random_uuid() primary key,
  soal_id    uuid not null references public.quiz_soal(id) on delete cascade,
  text       text not null,
  is_correct boolean not null default false,
  order_num  integer not null default 0
);

-- ============================================================
-- BODYMAP_ZONA
-- ============================================================
create table public.bodymap_zona (
  id          uuid default gen_random_uuid() primary key,
  topik_id    uuid references public.topik(id) on delete set null,
  slug        text not null unique,
  name        text not null,
  icon        text not null,
  color       text not null,
  bg_color    text not null,
  description text not null,
  order_num   integer not null default 0
);

-- ============================================================
-- BODYMAP_ORGAN
-- ============================================================
create table public.bodymap_organ (
  id          uuid default gen_random_uuid() primary key,
  zona_id     uuid not null references public.bodymap_zona(id) on delete cascade,
  name        text not null,
  description text not null,
  order_num   integer not null default 0
);

-- ============================================================
-- BODYMAP_GEJALA
-- ============================================================
create table public.bodymap_gejala (
  id       uuid default gen_random_uuid() primary key,
  zona_id  uuid not null references public.bodymap_zona(id) on delete cascade,
  text     text not null,
  order_num integer not null default 0
);

-- ============================================================
-- BODYMAP_REDFLAG
-- ============================================================
create table public.bodymap_redflag (
  id       uuid default gen_random_uuid() primary key,
  zona_id  uuid not null references public.bodymap_zona(id) on delete cascade,
  text     text not null,
  order_num integer not null default 0
);

-- ============================================================
-- BODYMAP_REFERRED_PAIN
-- ============================================================
create table public.bodymap_referred_pain (
  id          uuid default gen_random_uuid() primary key,
  zona_id     uuid not null references public.bodymap_zona(id) on delete cascade,
  source      text not null,
  destination text not null,
  order_num   integer not null default 0
);

-- ============================================================
-- USER_PROGRESS
-- ============================================================
create table public.user_progress (
  id           uuid default gen_random_uuid() primary key,
  user_id      uuid not null references public.profiles(id) on delete cascade,
  topik_id     uuid not null references public.topik(id) on delete cascade,
  is_completed boolean not null default false,
  quiz_score   integer,
  xp_earned    integer not null default 0,
  attempts     integer not null default 0,
  completed_at timestamptz,
  updated_at   timestamptz not null default now(),
  unique(user_id, topik_id)
);

-- ============================================================
-- QUIZ_ATTEMPT
-- ============================================================
create table public.quiz_attempt (
  id         uuid default gen_random_uuid() primary key,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  topik_id   uuid not null references public.topik(id) on delete cascade,
  score      integer not null,
  xp_earned  integer not null default 0,
  answers    jsonb not null default '{}',
  created_at timestamptz not null default now()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

-- profiles
alter table public.profiles enable row level security;
create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);

-- fase, topik, materi, quiz: semua user yang login bisa baca
alter table public.fase enable row level security;
create policy "fase_select_authenticated" on public.fase for select to authenticated using (is_active = true);

alter table public.topik enable row level security;
create policy "topik_select_authenticated" on public.topik for select to authenticated using (is_active = true);

alter table public.materi enable row level security;
create policy "materi_select_authenticated" on public.materi for select to authenticated using (true);

alter table public.quiz_soal enable row level security;
create policy "quiz_soal_select_authenticated" on public.quiz_soal for select to authenticated using (is_active = true);

alter table public.quiz_pilihan enable row level security;
create policy "quiz_pilihan_select_authenticated" on public.quiz_pilihan for select to authenticated using (true);

-- bodymap
alter table public.bodymap_zona enable row level security;
create policy "bodymap_zona_select_authenticated" on public.bodymap_zona for select to authenticated using (true);

alter table public.bodymap_organ enable row level security;
create policy "bodymap_organ_select_authenticated" on public.bodymap_organ for select to authenticated using (true);

alter table public.bodymap_gejala enable row level security;
create policy "bodymap_gejala_select_authenticated" on public.bodymap_gejala for select to authenticated using (true);

alter table public.bodymap_redflag enable row level security;
create policy "bodymap_redflag_select_authenticated" on public.bodymap_redflag for select to authenticated using (true);

alter table public.bodymap_referred_pain enable row level security;
create policy "bodymap_referred_pain_select_authenticated" on public.bodymap_referred_pain for select to authenticated using (true);

-- user_progress & quiz_attempt
alter table public.user_progress enable row level security;
create policy "progress_select_own" on public.user_progress for select using (auth.uid() = user_id);
create policy "progress_insert_own" on public.user_progress for insert with check (auth.uid() = user_id);
create policy "progress_update_own" on public.user_progress for update using (auth.uid() = user_id);

alter table public.quiz_attempt enable row level security;
create policy "attempt_select_own" on public.quiz_attempt for select using (auth.uid() = user_id);
create policy "attempt_insert_own" on public.quiz_attempt for insert with check (auth.uid() = user_id);

-- ============================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================

-- Auto-create profile saat user baru signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Auto-update updated_at
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at before update on public.profiles for each row execute procedure public.handle_updated_at();
create trigger fase_updated_at before update on public.fase for each row execute procedure public.handle_updated_at();
create trigger topik_updated_at before update on public.topik for each row execute procedure public.handle_updated_at();
create trigger materi_updated_at before update on public.materi for each row execute procedure public.handle_updated_at();

-- Fungsi kalkulasi level dari XP
create or replace function public.calculate_level(xp_amount integer)
returns integer
language plpgsql
as $$
begin
  return case
    when xp_amount < 100   then 1
    when xp_amount < 250   then 2
    when xp_amount < 500   then 3
    when xp_amount < 1000  then 4
    else 5
  end;
end;
$$;

-- Fungsi tambah XP dan auto-update level
create or replace function public.add_xp(p_user_id uuid, p_xp integer)
returns void
language plpgsql
security definer
as $$
declare
  new_xp integer;
begin
  update public.profiles
  set
    xp    = xp + p_xp,
    level = public.calculate_level(xp + p_xp),
    updated_at = now()
  where id = p_user_id
  returning xp into new_xp;
end;
$$;

-- Fungsi update streak harian
create or replace function public.update_streak(p_user_id uuid)
returns void
language plpgsql
security definer
as $$
declare
  v_last_active date;
  v_today       date := current_date;
  v_streak      integer;
begin
  select last_active, streak into v_last_active, v_streak
  from public.profiles
  where id = p_user_id;

  if v_last_active = v_today then
    return;
  elsif v_last_active = v_today - interval '1 day' then
    update public.profiles
    set
      streak        = streak + 1,
      longest_streak = greatest(longest_streak, streak + 1),
      last_active   = v_today,
      xp            = xp + 5,
      updated_at    = now()
    where id = p_user_id;
  else
    update public.profiles
    set
      streak      = 1,
      last_active = v_today,
      xp          = xp + 5,
      updated_at  = now()
    where id = p_user_id;
  end if;
end;
$$;
