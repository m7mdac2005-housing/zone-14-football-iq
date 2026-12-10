-- ZONE 14 IQ - v136: player-name filter, enforced on the server.
-- Names are free text and appear on the leaderboard and in room lists, so the check lives in the database,
-- not only in the form. Existing names that fail are reset to a neutral default instead of blocking login.

create table if not exists name_block(term text primary key);
alter table name_block enable row level security;
revoke all on name_block from anon, authenticated;

-- normalization: lowercase, strip Arabic diacritics and tatweel, unify alef/ya/ta-marbuta forms,
-- map the usual leetspeak digits, drop every separator, then collapse repeated letters.
create or replace function _name_norm(p text) returns text
language plpgsql immutable set search_path=public as $$
declare s text;
begin
  s := lower(coalesce(p,''));
  s := translate(s, 'أإآٱىةؤئـًٌٍَُِّْ٠١٢٣٤٥٦٧٨٩', 'اااايهوياااااااا0123456789');
  s := translate(s, '0134578@$!|', 'oieastbasil');
  s := regexp_replace(s, '[^a-z0-9ا-ي]', '', 'g');
  s := regexp_replace(s, '(.)\1{1,}', '\1', 'g');
  return s;
end $$;

create or replace function _name_ok(p_name text) returns boolean
language plpgsql stable set search_path=public as $$
declare raw text := trim(coalesce(p_name,'')); n text; digits text; t text; tok text;
begin
  if char_length(raw) < 2 or char_length(raw) > 16 then return false; end if;

  -- contact details and links
  if raw ~* '://' or raw ~* 'www\.' or raw ~* '@' then return false; end if;
  if raw ~* '\.(com|net|org|io|me|ly|gg|co|tv|app|link)\M' then return false; end if;
  digits := regexp_replace(raw, '[^0-9]', '', 'g');
  if char_length(digits) >= 7 then return false; end if;

  n := _name_norm(raw);
  if char_length(n) < 2 then return false; end if;

  -- impersonating the game or its staff: the raw compact form too, so digits are not folded away
  if regexp_replace(lower(raw), '[^a-z0-9]', '', 'g') ~ '(zone14|zonefourteen|admin|administrator|moderator|official|support|staff|owner|system)' then return false; end if;
  if n ~ '(zone14|zonefourteen|admin|administrator|moderator|official|support|staff|owner|system)' then return false; end if;
  foreach tok in array regexp_split_to_array(lower(raw), '[^a-z0-9ا-ي]+') loop
    if tok in ('mod','mods','admin','admins','adm','staff','support','owner','official','system','gm','referee') then return false; end if;
  end loop;
  if n ~ '(اداره|الاداره|مشرف|المشرف|دعم|الدعم|رسمي|الرسمي|مسوول|المدير|مدير|مسؤول)' then return false; end if;

  -- blocked terms: substring match for 4+ characters and for Arabic (compact words),
  -- exact-token match for short latin terms so ordinary names are not caught
  for t in select term from name_block loop
    if char_length(t) >= 4 or t ~ '[ا-ي]' then
      if position(t in n) > 0 then return false; end if;
    else
      foreach tok in array regexp_split_to_array(n, '[^a-z0-9ا-ي]+') loop
        if tok = t then return false; end if;
      end loop;
    end if;
  end loop;

  return true;
end $$;

insert into name_block(term)
select distinct _name_norm(x)
from unnest(array[
  'fuck',
  'fuk',
  'fck',
  'shit',
  'bitch',
  'cunt',
  'asshole',
  'bastard',
  'dick',
  'pussy',
  'whore',
  'slut',
  'nigg',
  'fag',
  'retard',
  'rape',
  'porn',
  'sex',
  'hitler',
  'nazi',
  'kike',
  'spic',
  'chink',
  'wanker',
  'twat',
  'prick',
  'cock',
  'penis',
  'vagina',
  'tits',
  'boobs',
  'sharmot',
  'sharmota',
  'kos',
  'koss',
  'teez',
  'zeb',
  'khawal',
  'metnak',
  'neek',
  'nayak',
  'شرموط',
  'شرموطه',
  'كس',
  'كسم',
  'طيز',
  'زب',
  'عرص',
  'خول',
  'متناك',
  'نيك',
  'نياك',
  'قحبه',
  'قحبة',
  'زانيه',
  'زانية',
  'عاهر',
  'عاهره',
  'عاهرة',
  'شاذ',
  'منيوك',
  'غبي',
  'احمق',
  'حمار',
  '3ars',
  'كلب'
]) as x
where _name_norm(x) <> ''
on conflict (term) do nothing;

-- signup now enforces the filter
create or replace function signup_v2(p_username text, p_pin text, p_device text) returns jsonb
language plpgsql security definer set search_path=public,extensions as $$
declare u text := trim(coalesce(p_username,''));
begin
  if char_length(u) < 2 or char_length(u) > 16 then raise exception 'bad_username'; end if;
  if not _name_ok(u) then raise exception 'bad_name'; end if;
  if not _pin_ok(p_pin) then raise exception 'weak_pin'; end if;
  if exists(select 1 from players where lower(username) = lower(u)) then raise exception 'username_taken'; end if;
  insert into players(username, pin_hash) values (u, crypt(p_pin, gen_salt('bf')));
  return login_v2(u, p_pin, p_device);
end $$;

revoke all on function _name_norm(text), _name_ok(text), signup_v2(text,text,text) from public;
grant execute on function signup_v2(text,text,text) to anon, authenticated;

-- existing names that fail the filter are reset to a neutral default; nobody loses access to their account
update players p
   set username = 'لاعب' || lpad(((abs(hashtext(p.id::text)) % 9000) + 1000)::text, 4, '0')
 where not _name_ok(p.username)
   and not exists (
     select 1 from players q
      where lower(q.username) = lower('لاعب' || lpad(((abs(hashtext(p.id::text)) % 9000) + 1000)::text, 4, '0'))
   );
