-- فيديو المشاريع: عمود الرابط + bucket للفيديوهات المرفوعة (حتى 50MB)
alter table projects add column if not exists video_link text;

insert into storage.buckets (id, name, public)
values ('project-videos', 'project-videos', true)
on conflict (id) do nothing;

drop policy if exists "public videos read" on storage.objects;
create policy "public videos read" on storage.objects
  for select using (bucket_id = 'project-videos');

drop policy if exists "admin videos all" on storage.objects;
create policy "admin videos all" on storage.objects for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

grant usage on schema storage to anon, authenticated;
grant select on storage.objects to anon;
grant select, insert, update, delete on storage.objects to authenticated;
