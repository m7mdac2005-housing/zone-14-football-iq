create or replace function create_duel_ex(p_player uuid, p_cat text, p_diff int) returns text language plpgsql security definer set search_path=public as $$
declare c text; chars text:='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int; qa text[]; ta text[]; ids jsonb; nm text;
begin
  select username into nm from players where id=p_player; if nm is null then raise exception 'no_player'; end if;
  delete from matches where status='waiting' and created_at < now()-interval '30 minutes';
  delete from matches where created_at < now()-interval '3 days';
  qa := _pick_q(p_player,5,coalesce(p_diff,0),p_cat);
  select array_agg(id) into ta from (select id from quiz_questions where mode='tactical' order by random() limit 2) x;
  ids := to_jsonb(array[qa[1],qa[2],ta[1],qa[3],qa[4],ta[2],qa[5]]);
  loop
    c := ''; for i in 1..5 loop c := c || substr(chars, 1+floor(random()*length(chars))::int, 1); end loop;
    begin
      insert into matches(code,host,status,state) values (c,p_player,'waiting',
        jsonb_build_object('qids',ids,'cur',0,'q_start',null,'reveal_at',null,'ans','{}'::jsonb,
          'sh',0,'sg',0,'ch',0,'cg',0,'nh',nm,'ng',null,'cat',coalesce(p_cat,'mixed'),'diff',coalesce(p_diff,0)));
      return c;
    exception when unique_violation then null; end;
  end loop;
end $$;
grant execute on function create_duel_ex(uuid,text,int) to anon, authenticated;
