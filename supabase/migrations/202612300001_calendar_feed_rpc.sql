drop function if exists public.calendar_events_for_token(uuid);
create function public.calendar_events_for_token(p_token uuid)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
 select case
   when exists (select 1 from public.profiles p where p.feed_token = p_token)
   then coalesce(
     (select jsonb_agg(jsonb_build_object(
       'id',e.id,'title',e.title,'description',e.description,'location',e.location,
       'category',e.category,'start_at',e.start_at,'end_at',e.end_at
     ) order by e.start_at) from public.events e),
     '[]'::jsonb
   )
   else null
 end;
$$;
revoke all on function public.calendar_events_for_token(uuid) from public;
grant execute on function public.calendar_events_for_token(uuid) to anon, authenticated;
