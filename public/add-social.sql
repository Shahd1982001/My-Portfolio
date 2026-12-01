-- روابط التواصل للمشاريع (Facebook / Instagram / TikTok) — شغّليها مرة وحدة
alter table projects add column if not exists video_link text;
alter table projects add column if not exists facebook_link text;
alter table projects add column if not exists instagram_link text;
alter table projects add column if not exists tiktok_link text;
alter table projects add column if not exists snapchat_link text;

-- bucket فيديوهات المشاريع (لو ما كانش)
insert into storage.buckets (id, name, public)
values ('project-videos', 'project-videos', true)
on conflict (id) do nothing;

drop policy if exists "public videos read" on storage.objects;
create policy "public videos read" on storage.objects
  for select using (bucket_id = 'project-videos');

drop policy if exists "admin videos all" on storage.objects;
create policy "admin videos all" on storage.objects for all
  using (auth.jwt() ->> 'email' = 'shahedal691@gmail.com')
  with check (auth.jwt() ->> 'email' = 'shahedal691@gmail.com');

-- تحديث كاش الـ API
notify pgrst, 'reload schema';
