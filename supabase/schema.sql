-- Supabase SQL Editor에서 실행하세요.
create extension if not exists pgcrypto;
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 email text,
 role text not null default 'member' check (role in ('member','admin')),
 feed_token uuid not null default gen_random_uuid() unique,
 created_at timestamptz not null default now()
);
create table if not exists public.events (
 id uuid primary key default gen_random_uuid(),
 title text not null,
 description text,
 location text,
 category text not null default 'other' check(category in ('school','exam','other')),
 start_at timestamptz not null,
 end_at timestamptz not null,
 created_by uuid references auth.users(id),
 created_at timestamptz not null default now(),
 check(end_at >= start_at)
);
alter table public.profiles enable row level security;
alter table public.events enable row level security;
create policy "members read own profile" on public.profiles for select to authenticated using (auth.uid()=id);
create policy "all signed-in users read events" on public.events for select to authenticated using (true);
-- 일반 회원의 insert/update/delete 정책은 만들지 않습니다.
-- 서버의 service role 키는 절대 브라우저에 노출하지 마세요.
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin
 insert into public.profiles(id,email,role)
 values(new.id,new.email,
   case when lower(new.email)=lower(coalesce(current_setting('app.admin_email',true),'')) then 'admin' else 'member' end);
 return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();
-- 최초 관리자 계정 생성 후 아래 SQL을 실제 관리자 이메일로 실행하세요.
-- update public.profiles p set role='admin' from auth.users u
-- where p.id=u.id and lower(u.email)=lower('you@example.com');
