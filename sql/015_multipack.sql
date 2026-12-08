CREATE OR REPLACE FUNCTION public._pick_q(p_player uuid, p_limit integer, p_diff integer, p_cat text)
 RETURNS text[]
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare sq jsonb; fresh int; res text[]; bank text[];
begin
  select coalesce(seen_q,'[]'::jsonb) into sq from players where id=p_player;
  select array_agg(id) into bank from quiz_questions where mode='quiz'
    and (coalesce(p_diff,0)=0 or (payload->>'diff')::int=p_diff) and (p_cat is null or p_cat='mixed' or payload->>'cat'=any(string_to_array(p_cat,',')));
  if bank is null then return null; end if;
  select count(*) into fresh from unnest(bank) b where not (sq @> to_jsonb(substr(b,2)::int));
  if fresh < p_limit then
    select coalesce(jsonb_agg(v),'[]'::jsonb) into sq from jsonb_array_elements(sq) v where not (bank @> array['q'||v::text]);
  end if;
  select array_agg(id) into res from (select b as id from unnest(bank) b order by (sq @> to_jsonb(substr(b,2)::int)), random() limit p_limit) x;
  update players set seen_q=(select coalesce(jsonb_agg(distinct v),'[]'::jsonb) from (select jsonb_array_elements(sq) v union select to_jsonb(substr(r,2)::int) from unnest(res) r) u) where id=p_player;
  return res;
end $function$;

CREATE OR REPLACE FUNCTION public.party_create(p_player uuid, p_cat text, p_diff integer, p_count integer, p_max integer)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare cats text[]; qc text; c text; chars text:='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int; nm text; ids text[]; cnt int; mx int; nt int; nq int;
begin
  select username into nm from players where id=p_player; if nm is null then raise exception 'no_player'; end if;
  cnt := least(20,greatest(3,coalesce(p_count,10))); mx := least(8,greatest(2,coalesce(p_max,4)));
  delete from party_rooms where created_at < now()-interval '1 day';
  cats := string_to_array(coalesce(p_cat,'mixed'),',');
  if p_cat='tactical' then
    select array_agg(id) into ids from (select id from quiz_questions where mode='tactical' order by random() limit cnt) x;
  elsif p_cat='mixed' or p_cat is null then
    nt := greatest(1, cnt/4); nq := cnt-nt;
    select array_agg(id order by random()) into ids from (
      (select u as id from unnest(_pick_q(p_player,nq,coalesce(p_diff,0),null)) u)
      union all (select id from quiz_questions where mode='tactical' order by random() limit nt)) x;
  elsif 'tactical' = any(cats) then
    qc := array_to_string(array_remove(cats,'tactical'),',');
    nt := greatest(1, round(cnt::numeric/array_length(cats,1))::int); nq := cnt-nt;
    if qc='' then nt := cnt; nq := 0; end if;
    select array_agg(id order by random()) into ids from (
      (select u as id from unnest(case when nq>0 then _pick_q(p_player,nq,coalesce(p_diff,0),qc) else array[]::text[] end) u)
      union all (select id from quiz_questions where mode='tactical' order by random() limit nt)) x;
  else
    ids := _pick_q(p_player,cnt,coalesce(p_diff,0),p_cat);
  end if;
  if ids is null or array_length(ids,1) < 3 then
    select array_agg(id) into ids from (select id from quiz_questions where mode='quiz' and (p_cat='mixed' or payload->>'cat'=any(string_to_array(p_cat,','))) order by random() limit cnt) x;
  end if;
  if ids is null or array_length(ids,1) < 3 then raise exception 'no_questions'; end if;
  loop
    c := ''; for i in 1..6 loop c := c || substr(chars, 1+floor(random()*length(chars))::int, 1); end loop;
    begin
      insert into party_rooms(code,host,status,state) values (c,p_player,'waiting',
        jsonb_build_object('qids',to_jsonb(ids),'cur',0,'q_start',null,'reveal_at',null,'ans','{}'::jsonb,'score','{}'::jsonb,'correct','{}'::jsonb,
          'max',mx,'cat',coalesce(p_cat,'mixed'),'diff',coalesce(p_diff,0),
          'players',jsonb_build_array(jsonb_build_object('id',p_player,'name',nm))));
      return c;
    exception when unique_violation then null; end;
  end loop;
end $function$;
