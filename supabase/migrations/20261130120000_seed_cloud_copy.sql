-- ═══════════════════════════════════════════════════════════════════
-- Atomic cloud seeding and function-only cloud writes (owner decisions
-- D1, D3a, D4, D5a, D8; Stage 4B, 2026-11-30).
--
-- Why. After a withdrawal (migration 20261127000000) the account has no
-- cloud copy. Two of the student's devices could each decide to upload
-- their own progress as the new copy, and their uploads would combine.
-- Checks in the browser can't prevent that. This migration makes the
-- database decide, and makes every cloud write prove which copy it is for.
--
-- 1. Seed state on the profile (students can read it, never write it: no
--    column privilege):
--      cloud_seeded_at  when the current cloud copy was created (null: the
--                       account has no cloud copy yet, or it was withdrawn);
--      cloud_seed_id    the client's id for the seed that created it, so a
--                       retry after a lost response is recognised.
--
-- 2. public.seed_cloud_copy(expected_generation, seed_id, cloud_copy): ONE
--    transaction that creates the whole cloud copy, or nothing. Its first
--    database operation locks the student's profile row (FOR NO KEY UPDATE),
--    so two devices are serialised and exactly one can succeed. Then, in
--    this order:
--      a. a retry of the seed that already succeeded (same seed_id, still
--         seeded) returns "seeded" with the current generation, BEFORE any
--         generation check, so a lost response never looks like a failure;
--      b. the database must allow sync now (public.sync_allowed());
--      c. the account must not have a cloud copy already ("already-exists");
--      d. expected_generation must equal profiles.cloud_generation
--         ("generation-changed");
--      e. the six cloud tables must hold no row for the student ("not-empty");
--      f. the payload must be at most 1 MB ("payload-too-large", provisional
--         limit, owner decision D5a; the provider's real request-size and
--         timeout limits are verified separately, on staging);
--      g. every row is validated and written (public.atlas_write_cloud_rows);
--      h. the profile is marked seeded and gets a NEW cloud generation, so a
--         device that last saw the empty copy can't write into this one.
--    Status answers (a–f) write nothing. Any error in g (a type or CHECK
--    violation, a row limit, a duplicate key, a tombstone, an unknown key, a
--    timeout) aborts the whole call: no row and no seed state remain.
--
-- 3. public.push_cloud_rows(expected_generation, cloud_table, cloud_rows):
--    every ordinary cloud write after the seed. First database operation: the
--    profile row FOR NO KEY UPDATE, like the seed, so every write for one
--    student (push, seed, withdrawal, purge) runs one at a time. That makes
--    the per-student row limits exact: the limit trigger (atlas_row_cap, which
--    takes no lock of its own) counts only after every earlier write for the
--    student has committed, so two devices pushing at once can't both pass a
--    nearly full limit. (With FOR SHARE, two pushes ran side by side and each
--    count missed the other's uncommitted rows: a student at 49 goals could
--    end with 51. Owner review of Stage 4D, 2026-12-04.) It also means two of
--    a student's pushes can't lock cloud rows in opposite orders, so they
--    can't deadlock each other. Then: sync allowed, the copy seeded
--    ("not-seeded"), expected_generation equal to the current generation
--    ("generation-changed"), a known table, at most 1 MB, then one upsert
--    with the adapters' existing semantics (insert, or update the row with
--    the same key; tombstones allowed). A push that started before a seed or
--    withdrawal committed sees the new generation once it gets the lock, and
--    writes nothing; one that got the lock first commits before them, and a
--    withdrawal then deletes what it wrote.
--
-- 3b. public.fill_empty_cloud_copy(expected_generation, seed_id, cloud_copy):
--    uploads a never-linked device's progress into the account's EXISTING
--    cloud copy only if that copy is completely empty (no row in any of the
--    six cloud-copy tables). Same lock, generation and seed-id rules as the
--    seed; refuses "not-seeded" or "not-empty" (and the seed's other answers)
--    without writing anything; never deletes or overwrites a cloud row. See
--    section 3b below (owner decision, Stage 4D, 2026-12-04).
--
-- 4. Function-only writes: students lose INSERT and UPDATE on the six cloud
--    tables (SELECT stays), so no direct API request can write a cloud row,
--    whatever it sends. The upload guard of 20261127000000 stays as defence in
--    depth; inside these two functions the writes run as the function owner,
--    so the guard (which checks only the authenticated role) doesn't fire
--    there, and the functions perform the same checks themselves, under the
--    same profile lock, plus the generation and seed checks.
--
-- 5. Withdrawal clears the seed state: begin_cloud_withdrawal(),
--    withdraw_cloud_copies() and the withdrawal trigger function
--    atlas_cloud_withdrawal() are redefined with ONE change each: they also
--    set cloud_seeded_at and cloud_seed_id to null. Account deletion deletes
--    the profile row (purge_user_data()), so a re-created profile starts
--    unseeded; purge_user_data() and request_account_deletion() are unchanged.
--
-- Lock order stays profile-first on every path (all three functions take the
-- profile row before any cloud row). No advisory lock is taken here.
--
-- Privileges: every function here is security definer with search_path
-- pinned to '' and every object schema-qualified. EXECUTE on
-- seed_cloud_copy(), push_cloud_rows() and fill_empty_cloud_copy(): authenticated only (revoked from
-- PUBLIC, anon and service_role). The internal atlas_write_cloud_rows():
-- no client role and not service_role. No function takes a user id: the
-- student is always auth.uid().
--
-- Depends on 20261127000000. Rollback: supabase/rollback/seed_cloud_copy_down.sql
-- (the newest migration, so step 1 of the full rollback procedure). It
-- refuses while app_config.adult_sync_permitted is 'true'; cloud sync stays
-- off after it. Tested in src/lib/__tests__/db-seed-cloud-copy.test.ts.
-- ═══════════════════════════════════════════════════════════════════

-- ── 1. Seed state ───────────────────────────────────────────────────
alter table public.profiles add column cloud_seeded_at timestamptz;
alter table public.profiles add column cloud_seed_id uuid;
-- A profile that already holds cloud rows counts as seeded (none exist before release; defensive).
update public.profiles p set cloud_seeded_at = now()
 where exists (select 1 from public.bookmarks x where x.user_id = p.user_id)
    or exists (select 1 from public.checklist_items x where x.user_id = p.user_id)
    or exists (select 1 from public.revision_rounds x where x.user_id = p.user_id)
    or exists (select 1 from public.mistakes x where x.user_id = p.user_id)
    or exists (select 1 from public.goals x where x.user_id = p.user_id)
    or exists (select 1 from public.streaks x where x.user_id = p.user_id);

-- ── Shared validation and write (internal) ──────────────────────────
-- Validates one table's rows and upserts them for `target`, with an explicit column list per table: only the
-- columns the adapters send (lib/sync/adapters.ts toRow()). user_id comes from `target`, updated_at from the
-- table's trigger; any user_id or updated_at in the payload is ignored. When seeding, tombstones are refused.
-- One statement per table, so duplicate keys in the payload fail it ("cannot affect row a second time").
create function public.atlas_write_cloud_rows(target uuid, cloud_table text, cloud_rows jsonb, seeding boolean) returns integer
language plpgsql security definer set search_path = '' as $$
declare
  n integer := 0;
begin
  if target is null then raise exception 'invalid cloud rows: no student' using errcode = '22023'; end if;
  if cloud_rows is null or jsonb_typeof(cloud_rows) <> 'array' then
    raise exception 'invalid cloud rows for %: not an array', cloud_table using errcode = '22023';
  end if;
  if exists (select 1 from jsonb_array_elements(cloud_rows) e where jsonb_typeof(e) <> 'object') then
    raise exception 'invalid cloud rows for %: every row must be an object', cloud_table using errcode = '22023';
  end if;
  if seeding and exists (select 1 from jsonb_array_elements(cloud_rows) e where e ? 'deleted_at' and e -> 'deleted_at' <> 'null'::jsonb) then
    raise exception 'invalid cloud copy: a new cloud copy holds no deleted records (%)', cloud_table using errcode = '22023';
  end if;

  if cloud_table = 'bookmarks' then
    insert into public.bookmarks (user_id, bookmark_id, cls, slug, type, chapter_name, label, path, bookmarked_at, deleted_at)
    select target, r.bookmark_id, r.cls, r.slug, r.type, r.chapter_name, r.label, r.path, r.bookmarked_at, r.deleted_at
      from jsonb_to_recordset(cloud_rows) as r(bookmark_id text, cls text, slug text, type text, chapter_name text, label text, path text, bookmarked_at timestamptz, deleted_at timestamptz)
    on conflict (user_id, bookmark_id) do update set
      cls = excluded.cls, slug = excluded.slug, type = excluded.type, chapter_name = excluded.chapter_name,
      label = excluded.label, path = excluded.path, bookmarked_at = excluded.bookmarked_at, deleted_at = excluded.deleted_at;
  elsif cloud_table = 'checklist_items' then
    if seeding and exists (select 1 from jsonb_array_elements(cloud_rows) e where e -> 'done' is distinct from 'true'::jsonb) then
      raise exception 'invalid cloud copy: a new cloud copy holds only ticked checklist items' using errcode = '22023';
    end if;
    insert into public.checklist_items (user_id, cls, slug, item, done)
    select target, r.cls, r.slug, r.item, r.done
      from jsonb_to_recordset(cloud_rows) as r(cls text, slug text, item text, done boolean)
    on conflict (user_id, cls, slug, item) do update set done = excluded.done;
  elsif cloud_table = 'revision_rounds' then
    insert into public.revision_rounds (user_id, cls, slug, round, completed_at, deleted_at)
    select target, r.cls, r.slug, r.round, r.completed_at, r.deleted_at
      from jsonb_to_recordset(cloud_rows) as r(cls text, slug text, round smallint, completed_at timestamptz, deleted_at timestamptz)
    on conflict (user_id, cls, slug, round) do update set completed_at = excluded.completed_at, deleted_at = excluded.deleted_at;
  elsif cloud_table = 'mistakes' then
    insert into public.mistakes (user_id, id, cls, slug, chapter_name, resource_type, question_ref, category, concept_tag, difficulty, note, created_at, resolved_at, deleted_at)
    select target, r.id, r.cls, r.slug, r.chapter_name, r.resource_type, r.question_ref, r.category, r.concept_tag, r.difficulty, r.note, r.created_at, r.resolved_at, r.deleted_at
      from jsonb_to_recordset(cloud_rows) as r(id uuid, cls text, slug text, chapter_name text, resource_type text, question_ref text, category text, concept_tag text, difficulty text, note text, created_at timestamptz, resolved_at timestamptz, deleted_at timestamptz)
    on conflict (user_id, id) do update set
      cls = excluded.cls, slug = excluded.slug, chapter_name = excluded.chapter_name, resource_type = excluded.resource_type,
      question_ref = excluded.question_ref, category = excluded.category, concept_tag = excluded.concept_tag,
      difficulty = excluded.difficulty, note = excluded.note, created_at = excluded.created_at,
      resolved_at = excluded.resolved_at, deleted_at = excluded.deleted_at;
  elsif cloud_table = 'goals' then
    insert into public.goals (user_id, goal_type, activated_at, deleted_at)
    select target, r.goal_type, r.activated_at, r.deleted_at
      from jsonb_to_recordset(cloud_rows) as r(goal_type text, activated_at timestamptz, deleted_at timestamptz)
    on conflict (user_id, goal_type) do update set activated_at = excluded.activated_at, deleted_at = excluded.deleted_at;
  elsif cloud_table = 'streaks' then
    if jsonb_array_length(cloud_rows) > 1 then
      raise exception 'invalid cloud rows: a student has one study streak' using errcode = '22023';
    end if;
    insert into public.streaks (user_id, current_days, longest_days, last_active_date)
    select target, r.current_days, r.longest_days, r.last_active_date
      from jsonb_to_recordset(cloud_rows) as r(current_days integer, longest_days integer, last_active_date date)
    on conflict (user_id) do update set
      current_days = excluded.current_days, longest_days = excluded.longest_days, last_active_date = excluded.last_active_date;
  else
    raise exception 'invalid cloud rows: unknown cloud table' using errcode = '22023';
  end if;
  get diagnostics n = row_count;
  return n;
end $$;

-- ── 2. The atomic seed ──────────────────────────────────────────────
create function public.seed_cloud_copy(expected_generation uuid, seed_id uuid, cloud_copy jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  p record;
  t text;
  n integer;
  inserted jsonb := '{}'::jsonb;
  next_generation uuid := gen_random_uuid();
begin
  if me is null then raise exception 'not signed in' using errcode = '42501'; end if;

  -- First database operation: the student's profile row (profile-first; serialises every seed, push,
  -- withdrawal and purge for this student).
  select pr.cloud_generation, pr.cloud_seeded_at, pr.cloud_seed_id into p
    from public.profiles pr where pr.user_id = me for no key update;
  if not found then return jsonb_build_object('status', 'no-profile'); end if;

  -- a. This seed already succeeded (the response was lost): same answer, before any generation check.
  if seed_id is not null and p.cloud_seed_id = seed_id and p.cloud_seeded_at is not null then
    return jsonb_build_object('status', 'seeded', 'generation', p.cloud_generation, 'replayed', true);
  end if;
  if expected_generation is null or seed_id is null or cloud_copy is null then
    raise exception 'invalid cloud copy: missing argument' using errcode = '22023';
  end if;

  if not coalesce(public.sync_allowed(), false) then return jsonb_build_object('status', 'not-allowed'); end if;  -- b
  if p.cloud_seeded_at is not null then return jsonb_build_object('status', 'already-exists'); end if;           -- c
  if p.cloud_generation is distinct from expected_generation then                                                  -- d
    return jsonb_build_object('status', 'generation-changed');
  end if;
  if exists (select 1 from public.bookmarks x where x.user_id = me)                                                -- e
     or exists (select 1 from public.checklist_items x where x.user_id = me)
     or exists (select 1 from public.revision_rounds x where x.user_id = me)
     or exists (select 1 from public.mistakes x where x.user_id = me)
     or exists (select 1 from public.goals x where x.user_id = me)
     or exists (select 1 from public.streaks x where x.user_id = me) then
    return jsonb_build_object('status', 'not-empty');
  end if;
  if octet_length(cloud_copy::text) > 1048576 then return jsonb_build_object('status', 'payload-too-large'); end if; -- f

  -- g. The copy: a JSON object whose keys are cloud tables, each an array of rows.
  if jsonb_typeof(cloud_copy) <> 'object' then
    raise exception 'invalid cloud copy: not an object' using errcode = '22023';
  end if;
  if exists (select 1 from jsonb_object_keys(cloud_copy) k
              where k not in ('bookmarks', 'checklist_items', 'revision_rounds', 'mistakes', 'goals', 'streaks')) then
    raise exception 'invalid cloud copy: unknown table' using errcode = '22023';
  end if;
  foreach t in array array['bookmarks', 'checklist_items', 'revision_rounds', 'mistakes', 'goals', 'streaks'] loop
    n := 0;
    if cloud_copy ? t then n := public.atlas_write_cloud_rows(me, t, cloud_copy -> t, true); end if;
    inserted := inserted || jsonb_build_object(t, n);
  end loop;

  -- h. Seeded, with a new generation.
  update public.profiles set cloud_seeded_at = now(), cloud_seed_id = seed_id, cloud_generation = next_generation
   where user_id = me;
  return jsonb_build_object('status', 'seeded', 'generation', next_generation, 'inserted', inserted);
end $$;

-- ── 3. Every ordinary cloud write ───────────────────────────────────
create function public.push_cloud_rows(expected_generation uuid, cloud_table text, cloud_rows jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  p record;
  n integer;
begin
  if me is null then raise exception 'not signed in' using errcode = '42501'; end if;

  -- First database operation: the student's profile row, FOR NO KEY UPDATE (waits for any other push, seed,
  -- withdrawal or purge of this student, so the row limits count every committed row; see section 3 above).
  select pr.cloud_generation, pr.cloud_seeded_at into p
    from public.profiles pr where pr.user_id = me for no key update;
  if not found then return jsonb_build_object('status', 'no-profile'); end if;

  if not coalesce(public.sync_allowed(), false) then return jsonb_build_object('status', 'not-allowed'); end if;
  if p.cloud_seeded_at is null then return jsonb_build_object('status', 'not-seeded'); end if;
  -- After the lock: a seed or withdrawal that committed meanwhile has replaced the generation.
  if expected_generation is null or p.cloud_generation is distinct from expected_generation then
    return jsonb_build_object('status', 'generation-changed');
  end if;
  if cloud_table is null or cloud_table not in ('bookmarks', 'checklist_items', 'revision_rounds', 'mistakes', 'goals', 'streaks') then
    raise exception 'invalid cloud rows: unknown cloud table' using errcode = '22023';
  end if;
  if cloud_rows is not null and octet_length(cloud_rows::text) > 1048576 then
    return jsonb_build_object('status', 'payload-too-large');
  end if;

  n := public.atlas_write_cloud_rows(me, cloud_table, cloud_rows, false);
  return jsonb_build_object('status', 'pushed', 'written', n);
end $$;

-- ── 3b. Filling an existing, completely empty cloud copy ────────────
-- Owner decision (Stage 4D, 2026-12-04, "Option 2"): a never-linked device with progress may upload it into the
-- account's cloud copy ONLY when that copy exists and is completely empty. A request mode of its own, so
-- seed_cloud_copy() keeps its meaning (it creates the first copy and refuses "already-exists"). Not a merge:
-- nothing in the cloud is deleted, overwritten or combined; the copy must hold no row at all.
--
-- "Completely empty": no row for the student in ANY of the six cloud-copy tables (bookmarks, checklist_items,
-- revision_rounds, mistakes, goals, streaks), tombstones included (a deleted record is still history another
-- device made). These are exactly the tables seed_cloud_copy() writes and withdrawal deletes. Not part of the
-- copy, so not checked: profiles (its seed state and generation are the copy's metadata), consents,
-- deletion_requests, deletion_log, deletion_rate and app_config.
--
-- Same transaction and lock rules as the seed: the first database operation locks the student's profile row FOR
-- NO KEY UPDATE, the lock every push, seed, withdrawal and purge takes first. So the emptiness check and the
-- inserts are one atomic step: no push, seed or fill for this student can run between them. Then, in order:
--   a. a retry of the fill that already succeeded (same seed_id as the copy's cloud_seed_id) returns "filled"
--      with the current generation, BEFORE any other check: a lost response never looks like a failure, and
--      nothing is written twice;
--   b. sync must be allowed now ("not-allowed");
--   c. the copy must exist ("not-seeded": use seed_cloud_copy() to create the first one);
--   d. expected_generation must equal profiles.cloud_generation ("generation-changed"): the device must have
--      looked at THIS copy;
--   e. every cloud-copy table must hold no row for the student ("not-empty");
--   f. at most 1 MB ("payload-too-large");
--   g. the rows are validated and written exactly as a seed writes them (no tombstones, ticked checklist items
--      only); any error aborts the whole call;
--   h. cloud_seed_id becomes this fill's id and the copy gets a NEW generation, so a device still linked to the
--      empty copy can't push into the filled one without being asked (its push gets "generation-changed").
--      cloud_seeded_at (when the copy was created) is unchanged.
-- Status answers (a–f) write nothing.
create function public.fill_empty_cloud_copy(expected_generation uuid, seed_id uuid, cloud_copy jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  p record;
  t text;
  n integer;
  inserted jsonb := '{}'::jsonb;
  next_generation uuid := gen_random_uuid();
begin
  if me is null then raise exception 'not signed in' using errcode = '42501'; end if;

  -- First database operation: the student's profile row, FOR NO KEY UPDATE (as seed, push, withdrawal and purge).
  select pr.cloud_generation, pr.cloud_seeded_at, pr.cloud_seed_id into p
    from public.profiles pr where pr.user_id = me for no key update;
  if not found then return jsonb_build_object('status', 'no-profile'); end if;

  -- a. This fill already succeeded (the response was lost): same answer, before any other check.
  if seed_id is not null and p.cloud_seed_id = seed_id and p.cloud_seeded_at is not null then
    return jsonb_build_object('status', 'filled', 'generation', p.cloud_generation, 'replayed', true);
  end if;
  if expected_generation is null or seed_id is null or cloud_copy is null then
    raise exception 'invalid cloud copy: missing argument' using errcode = '22023';
  end if;

  if not coalesce(public.sync_allowed(), false) then return jsonb_build_object('status', 'not-allowed'); end if;  -- b
  if p.cloud_seeded_at is null then return jsonb_build_object('status', 'not-seeded'); end if;                     -- c
  if p.cloud_generation is distinct from expected_generation then                                                  -- d
    return jsonb_build_object('status', 'generation-changed');
  end if;
  if exists (select 1 from public.bookmarks x where x.user_id = me)                                                -- e
     or exists (select 1 from public.checklist_items x where x.user_id = me)
     or exists (select 1 from public.revision_rounds x where x.user_id = me)
     or exists (select 1 from public.mistakes x where x.user_id = me)
     or exists (select 1 from public.goals x where x.user_id = me)
     or exists (select 1 from public.streaks x where x.user_id = me) then
    return jsonb_build_object('status', 'not-empty');
  end if;
  if octet_length(cloud_copy::text) > 1048576 then return jsonb_build_object('status', 'payload-too-large'); end if; -- f

  -- g. The copy: a JSON object whose keys are cloud tables, each an array of rows (as for a seed).
  if jsonb_typeof(cloud_copy) <> 'object' then
    raise exception 'invalid cloud copy: not an object' using errcode = '22023';
  end if;
  if exists (select 1 from jsonb_object_keys(cloud_copy) k
              where k not in ('bookmarks', 'checklist_items', 'revision_rounds', 'mistakes', 'goals', 'streaks')) then
    raise exception 'invalid cloud copy: unknown table' using errcode = '22023';
  end if;
  foreach t in array array['bookmarks', 'checklist_items', 'revision_rounds', 'mistakes', 'goals', 'streaks'] loop
    n := 0;
    if cloud_copy ? t then n := public.atlas_write_cloud_rows(me, t, cloud_copy -> t, true); end if;
    inserted := inserted || jsonb_build_object(t, n);
  end loop;

  -- h. Filled, with a new generation; the copy's creation time stays.
  update public.profiles set cloud_seed_id = seed_id, cloud_generation = next_generation where user_id = me;
  return jsonb_build_object('status', 'filled', 'generation', next_generation, 'inserted', inserted);
end $$;

-- ── 4. Function-only writes ─────────────────────────────────────────
revoke insert, update on public.bookmarks, public.checklist_items, public.revision_rounds,
  public.mistakes, public.goals, public.streaks from authenticated;

-- ── 5. Withdrawal clears the seed state (one change each: the seed columns) ──
create or replace function public.begin_cloud_withdrawal() returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in' using errcode = '42501'; end if;
  update public.profiles set sync_enabled = false, cloud_copy_withdrawn_at = now(), cloud_generation = gen_random_uuid(), cloud_seeded_at = null, cloud_seed_id = null where user_id = auth.uid();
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
  update public.profiles set sync_enabled = false, cloud_copy_withdrawn_at = now(), cloud_generation = gen_random_uuid(), cloud_seeded_at = null, cloud_seed_id = null where user_id = me;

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
  update public.profiles set sync_enabled = false, cloud_copy_withdrawn_at = now(), cloud_generation = gen_random_uuid(), cloud_seeded_at = null, cloud_seed_id = null
   where user_id = new.user_id;
  perform public.atlas_delete_cloud_copy(new.user_id);
  return null;
end $$;

-- ── Privileges ──────────────────────────────────────────────────────
revoke execute on function public.seed_cloud_copy(uuid, uuid, jsonb) from public, anon, service_role;
grant execute on function public.seed_cloud_copy(uuid, uuid, jsonb) to authenticated;
revoke execute on function public.push_cloud_rows(uuid, text, jsonb) from public, anon, service_role;
grant execute on function public.push_cloud_rows(uuid, text, jsonb) to authenticated;
revoke execute on function public.fill_empty_cloud_copy(uuid, uuid, jsonb) from public, anon, service_role;
grant execute on function public.fill_empty_cloud_copy(uuid, uuid, jsonb) to authenticated;
revoke execute on function public.atlas_write_cloud_rows(uuid, text, jsonb, boolean) from public, anon, authenticated, service_role;
