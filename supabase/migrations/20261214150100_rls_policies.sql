-- Enable RLS for every exposed public table.
alter table public.profiles enable row level security;
alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.projects enable row level security;
alter table public.files enable row level security;
alter table public.audit_logs enable row level security;

-- Private helpers are not exposed through the Data API. They return booleans only
-- and bind all checks to the currently authenticated user's JWT identity.
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

create or replace function private.is_workspace_member(target_workspace uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.workspaces w
    where w.id = target_workspace
      and (
        w.owner_id = (select auth.uid())
        or exists (
          select 1 from public.workspace_members wm
          where wm.workspace_id = w.id
            and wm.user_id = (select auth.uid())
        )
      )
  );
$$;

create or replace function private.is_workspace_owner(target_workspace uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.workspaces w
    where w.id = target_workspace
      and w.owner_id = (select auth.uid())
  );
$$;

revoke all on function private.is_workspace_member(uuid) from public;
revoke all on function private.is_workspace_owner(uuid) from public;
grant execute on function private.is_workspace_member(uuid) to authenticated;
grant execute on function private.is_workspace_owner(uuid) to authenticated;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
for select to authenticated using (id = (select auth.uid()));
drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles
for insert to authenticated with check (id = (select auth.uid()));
drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
for update to authenticated using (id = (select auth.uid()))
with check (id = (select auth.uid()));

drop policy if exists "workspaces_select_member" on public.workspaces;
create policy "workspaces_select_member" on public.workspaces
for select to authenticated using (private.is_workspace_member(id));
drop policy if exists "workspaces_insert_owner" on public.workspaces;
create policy "workspaces_insert_owner" on public.workspaces
for insert to authenticated with check (owner_id = (select auth.uid()));
drop policy if exists "workspaces_update_owner" on public.workspaces;
create policy "workspaces_update_owner" on public.workspaces
for update to authenticated using (owner_id = (select auth.uid()))
with check (owner_id = (select auth.uid()));
drop policy if exists "workspaces_delete_owner" on public.workspaces;
create policy "workspaces_delete_owner" on public.workspaces
for delete to authenticated using (owner_id = (select auth.uid()));

drop policy if exists "workspace_members_select_self_or_owner" on public.workspace_members;
create policy "workspace_members_select_self_or_owner" on public.workspace_members
for select to authenticated
using (user_id = (select auth.uid()) or private.is_workspace_owner(workspace_id));
drop policy if exists "workspace_members_insert_owner" on public.workspace_members;
create policy "workspace_members_insert_owner" on public.workspace_members
for insert to authenticated
with check (private.is_workspace_owner(workspace_id));
drop policy if exists "workspace_members_delete_owner" on public.workspace_members;
create policy "workspace_members_delete_owner" on public.workspace_members
for delete to authenticated
using (private.is_workspace_owner(workspace_id));

drop policy if exists "projects_select_workspace_member" on public.projects;
create policy "projects_select_workspace_member" on public.projects
for select to authenticated using (private.is_workspace_member(workspace_id));
drop policy if exists "projects_insert_workspace_owner" on public.projects;
create policy "projects_insert_workspace_owner" on public.projects
for insert to authenticated
with check (owner_id = (select auth.uid()) and private.is_workspace_owner(workspace_id));
drop policy if exists "projects_update_workspace_owner" on public.projects;
create policy "projects_update_workspace_owner" on public.projects
for update to authenticated
using (owner_id = (select auth.uid()) and private.is_workspace_owner(workspace_id))
with check (owner_id = (select auth.uid()) and private.is_workspace_owner(workspace_id));
drop policy if exists "projects_delete_workspace_owner" on public.projects;
create policy "projects_delete_workspace_owner" on public.projects
for delete to authenticated
using (owner_id = (select auth.uid()) and private.is_workspace_owner(workspace_id));

drop policy if exists "files_select_workspace_member" on public.files;
create policy "files_select_workspace_member" on public.files
for select to authenticated using (private.is_workspace_member(workspace_id));
drop policy if exists "files_insert_workspace_owner" on public.files;
create policy "files_insert_workspace_owner" on public.files
for insert to authenticated
with check (owner_id = (select auth.uid()) and private.is_workspace_owner(workspace_id));
drop policy if exists "files_update_workspace_owner" on public.files;
create policy "files_update_workspace_owner" on public.files
for update to authenticated
using (owner_id = (select auth.uid()) and private.is_workspace_owner(workspace_id))
with check (owner_id = (select auth.uid()) and private.is_workspace_owner(workspace_id));
drop policy if exists "files_delete_workspace_owner" on public.files;
create policy "files_delete_workspace_owner" on public.files
for delete to authenticated
using (owner_id = (select auth.uid()) and private.is_workspace_owner(workspace_id));

drop policy if exists "audit_logs_select_actor" on public.audit_logs;
create policy "audit_logs_select_actor" on public.audit_logs
for select to authenticated using (actor_id = (select auth.uid()));

-- Tables are not automatically exposed to the Data API on new Supabase projects.
-- Grant only the authenticated role; RLS above remains the row-level boundary.
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.profiles, public.workspaces,
  public.workspace_members, public.projects, public.files to authenticated;
grant select on public.audit_logs to authenticated;
