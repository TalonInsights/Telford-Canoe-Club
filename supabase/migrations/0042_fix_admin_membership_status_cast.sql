-- "Add a membership" has never worked. Fixing the one line that stopped it.
--
-- The insert set `status` from `case when p_activate then 'active' else
-- 'pending' end`. A CASE over bare literals resolves to text, and Postgres will
-- not implicitly coerce text into the membership_status enum, so every attempt
-- died with:
--
--   column "status" is of type membership_status but expression is of type text
--
-- This is a regression, not an oversight: the two earlier generations of this
-- function (0018 and 0019) both cast the very same expression with
-- ::membership_status. The cast was dropped when 0028 rewrote the function to
-- take a membership type. Nobody caught it because the screen needs a
-- signed-in admin, so it was never run end to end until Simon tried it.
--
-- Identical body to 0028 otherwise; only the cast is added.
create or replace function admin_create_membership_type(
  p_user_id uuid,
  p_type_id uuid,
  p_source payment_source,
  p_amount_pence int default null,
  p_period_id uuid default null,
  p_note text default null,
  p_family jsonb default '[]'::jsonb,
  p_activate boolean default true
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  t membership_types%rowtype;
  period uuid;
  amount int;
  mem uuid;
  me record;
  self_name text;
  fam jsonb;
  fname text;
  fdob date;
begin
  if not has_role(auth.uid(), 'committee') then
    raise exception 'committee only';
  end if;

  select * into t from membership_types where id = p_type_id;
  if not found then
    raise exception 'no such membership type';
  end if;

  if p_period_id is null then
    select id into period from membership_periods where is_current;
  else
    select id into period from membership_periods where id = p_period_id;
  end if;
  if period is null then
    raise exception 'no such membership period';
  end if;

  amount := coalesce(p_amount_pence, t.price_pence);
  if p_source = 'complimentary' then
    amount := coalesce(p_amount_pence, 0);
  end if;

  select first_name, last_name, date_of_birth into me from profiles where user_id = p_user_id;
  if not found then
    raise exception 'no such member';
  end if;
  self_name := trim(coalesce(me.first_name, '') || ' ' || coalesce(me.last_name, ''));

  insert into memberships (period_id, tier, membership_type_id, status, primary_user_id,
                           amount_pence, source, recorded_by, notes, paid_at)
  values (period, t.legacy_tier, t.id,
          case when p_activate then 'active' else 'pending' end::membership_status,
          p_user_id, amount, p_source, auth.uid(), p_note,
          case when p_activate then now() else null end)
  returning id into mem;

  insert into membership_members (membership_id, user_id, display_name, is_junior, date_of_birth)
  values (mem, p_user_id, self_name, is_junior(me.date_of_birth), me.date_of_birth);

  if t.covers_family then
    for fam in select value from jsonb_array_elements(coalesce(p_family, '[]'::jsonb)) loop
      fname := trim(coalesce(fam->>'name', ''));
      fdob := nullif(fam->>'dob', '')::date;
      if length(fname) > 0 and lower(fname) <> lower(self_name) then
        insert into membership_members
          (membership_id, display_name, date_of_birth, is_junior,
           emergency_contact_name, emergency_contact_phone)
        values
          (mem, fname, fdob, is_junior(fdob),
           nullif(fam->>'emergency_contact_name', ''), nullif(fam->>'emergency_contact_phone', ''))
        on conflict do nothing;
      end if;
    end loop;
  end if;

  perform audit('membership.admin_created', 'memberships', mem, null,
    jsonb_build_object('type', t.slug, 'source', p_source, 'amount_pence', amount,
                       'activated', p_activate));

  return mem;
end;
$$;
