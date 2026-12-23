-- ═══════════════════════════════════════════════════════════════════
-- Rollback of 20261130120000_seed_cloud_copy.sql ONLY.
--
-- NOT a migration: it lives outside supabase/migrations/ so the CLI never
-- applies it by accident. Owner approval only.
--
-- It restores exactly the state of 20261127000000 (migration 9), whose
-- protections stay in force: the withdrawal trigger, the withdrawal marker,
-- the upload guard, the profile-first lock order and the consent cap.
--   * drops seed_cloud_copy(), push_cloud_rows(), fill_empty_cloud_copy() and atlas_write_cloud_rows();
--   * restores begin_cloud_withdrawal(), withdraw_cloud_copies() and
--     atlas_cloud_withdrawal() with migration 9's bodies, byte for byte
--     (before the columns they would reference are dropped: PL/pgSQL doesn't
--     record column dependencies);
--   * gives students back INSERT and UPDATE on the six cloud tables (as
--     20261120000000 granted them), guarded by migration 9's upload guard
--     and Row Level Security;
--   * drops profiles.cloud_seeded_at and profiles.cloud_seed_id.
-- Cloud copies, profiles and consent history are kept.
--
-- READ FIRST: without this migration, the database no longer decides which
-- device creates a new cloud copy, and no longer checks that a write is for
-- the current cloud copy (generation). Two devices could again combine their
-- uploads. So:
--   * it REFUSES while cloud sync is switched on
--     (app_config.adult_sync_permitted = 'true');
--   * cloud sync must stay OFF after this rollback (owner decision D8);
--   * it refuses while a newer migration is recorded as applied.
--
-- Step 1 of the full rollback procedure (student_accounts_down.sql): this is
-- the newest migration, so roll it back FIRST. withdraw_cloud_copies_down.sql
-- refuses to run while it is still applied.
--
-- Afterwards, remove the migration's row from the CLI history:
--   delete from supabase_migrations.schema_migrations where version = '20261130120000';
-- Tested in src/lib/__tests__/db-seed-cloud-copy.test.ts and db-rollback.test.ts.
-- ═══════════════════════════════════════════════════════════════════
begin;

do $$
declare
  newer text;
begin
  if coalesce((select a.value = 'true' from public.app_config a where a.key = 'adult_sync_permitted'), false) then
    raise exception 'Rollback refused: cloud sync is switched on (app_config.adult_sync_permitted = true). Switch it off first; it must stay off after this rollback.';
  end if;
  -- The CLI's history table exists only where the CLI applied migrations; read it dynamically.
  if to_regclass('supabase_migrations.schema_migrations') is not null then
    execute $q$select min(version) from supabase_migrations.schema_migrations where version > '20261130120000'$q$ into newer;
    if newer is not null then
      raise exception 'Rollback refused: migration % is newer than 20261130120000. Roll back % first.', newer, newer;
    end if;
  end if;
end $$;

drop function if exists public.seed_cloud_copy(uuid, uuid, jsonb);
drop function if exists public.push_cloud_rows(uuid, text, jsonb);
drop function if exists public.fill_empty_cloud_copy(uuid, uuid, jsonb);
drop function if exists public.atlas_write_cloud_rows(uuid, text, jsonb, boolean);

-- Migration 9's definitions, exactly (20261127000000_withdraw_cloud_copies.sql).
create or replace function public.begin_cloud_withdrawal() returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in' using errcode = '42501'; end if;
  update public.profiles set sync_enabled = false, cloud_copy_withdrawn_at = now(), cloud_generation = gen_random_uuid() where user_id = auth.uid();
  return found;
end $$;

create or replace function public.withdraw_cloud_copies() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  recorded boolean := false;
  deleted jsonb;
begin
  if me is null then raise exception 'not signed in' using errcode = '42501'; end if;

  -- a. First statement: lock the profile row (waits for in-flight uploads), turn sync off, set the marker,
  --    and replace the cloud generation (the deletion below leaves no tombstones).
  update public.profiles set sync_enabled = false, cloud_copy_withdrawn_at = now(), cloud_generation = gen_random_uuid() where user_id = me;

  -- b. Delete the cloud copy BEFORE recording (owner decision O-4): only this student's rows, only the
  --    six tables, so the counts are what this call deleted.
  deleted := public.atlas_delete_cloud_copy(me);

  -- c. Record the withdrawal (no second row if the latest decision already is one). The cap never refuses
  --    it (section 4); the trigger (section 7) runs again and finds nothing left. Any other failure is
  --    caught: the deletion stands, and the marker above still blocks sync.
  if public.latest_consent('cloud-sync') then
    begin
      insert into public.consents (user_id, kind, version, granted)
        values (me, 'cloud-sync', (select a.value from public.app_config a where a.key = 'consent_version'), false);
    exception when others then
      null;
    end;
  end if;
  -- "withdrawal_recorded": the consent history now shows no current cloud-copy grant.
  recorded := not public.latest_consent('cloud-sync');

  return jsonb_build_object('withdrawn', true, 'withdrawal_recorded', recorded, 'deleted', deleted);
end $$;

create or replace function public.atlas_cloud_withdrawal() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.version is distinct from (select a.value from public.app_config a where a.key = 'consent_version') then
    return null;
  end if;
  update public.profiles set sync_enabled = false, cloud_copy_withdrawn_at = now(), cloud_generation = gen_random_uuid()
   where user_id = new.user_id;
  perform public.atlas_delete_cloud_copy(new.user_id);
  return null;
end $$;

-- Migration 1's student write privileges on the six cloud tables.
grant insert, update on public.bookmarks, public.checklist_items, public.revision_rounds,
  public.mistakes, public.goals, public.streaks to authenticated;

-- Only now the columns (nothing above refers to them any more).
alter table public.profiles drop column if exists cloud_seed_id;
alter table public.profiles drop column if exists cloud_seeded_at;

commit;
