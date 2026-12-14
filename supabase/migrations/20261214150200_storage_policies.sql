-- Private workspace storage. Object names must begin with the workspace UUID folder.
insert into storage.buckets (id, name, public)
values ('workspace-files', 'workspace-files', false)
on conflict (id) do update set public = false;

drop policy if exists "workspace_files_read_member" on storage.objects;
create policy "workspace_files_read_member" on storage.objects
for select to authenticated
using (
  bucket_id = 'workspace-files'
  and private.is_workspace_member(((storage.foldername(name))[1])::uuid)
);

drop policy if exists "workspace_files_insert_owner" on storage.objects;
create policy "workspace_files_insert_owner" on storage.objects
for insert to authenticated
with check (
  bucket_id = 'workspace-files'
  and private.is_workspace_owner(((storage.foldername(name))[1])::uuid)
);

drop policy if exists "workspace_files_update_owner" on storage.objects;
create policy "workspace_files_update_owner" on storage.objects
for update to authenticated
using (
  bucket_id = 'workspace-files'
  and private.is_workspace_owner(((storage.foldername(name))[1])::uuid)
)
with check (
  bucket_id = 'workspace-files'
  and private.is_workspace_owner(((storage.foldername(name))[1])::uuid)
);

drop policy if exists "workspace_files_delete_owner" on storage.objects;
create policy "workspace_files_delete_owner" on storage.objects
for delete to authenticated
using (
  bucket_id = 'workspace-files'
  and private.is_workspace_owner(((storage.foldername(name))[1])::uuid)
);
