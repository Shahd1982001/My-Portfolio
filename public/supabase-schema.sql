-- Supabase FREE — copy-paste this in SQL Editor → New query → Run
-- ينشئ جدول المشاريع مع كاتالوج ديناميكي (أي اسم تكتبيه يصير فلتر جديد)

create table if not exists projects (
  id text primary key,
  title text not null,
  description text not null,
  category text not null, -- حر: Website, Graphic Design, فيديو, دعوات, Snap Filter...
  tools text[] default '{}',
  gradient text default 'from-purple-400 to-pink-400',
  image_src text,
  image_alt text,
  website_link text,
  video_link text,
  facebook_link text,
  instagram_link text,
  tiktok_link text,
  snapchat_link text,
  app_link text,
  apk_link text,
  prototype_link text,
  design_file_link text,
  details_en text,
  details_ar text,
  gallery text[] default '{}',
  created_at timestamp with time zone default now()
);

-- فهرس للكاتالوج باش الفلترة سريعة
create index if not exists idx_projects_category on projects(category);

-- السماح للقراءة للجميع (الموقع العرضي)
alter table projects enable row level security;

drop policy if exists "public read" on projects;
create policy "public read" on projects for select using (true);

drop policy if exists "admin all" on projects;
create policy "admin all" on projects for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- Storage للصور (bucket مجاني)
insert into storage.buckets (id, name, public) values ('project-images', 'project-images', true)
on conflict (id) do nothing;

drop policy if exists "public images read" on storage.objects;
create policy "public images read" on storage.objects for select using (bucket_id = 'project-images');

drop policy if exists "admin images all" on storage.objects;
create policy "admin images all" on storage.objects for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- بيانات أولية (اختياري) — انسخ من projectsData.ts الحالية
-- insert into projects (id, title, description, category) values ('test', 'Test', 'demo', 'Website');

-- ⚠️ مهم: صلاحيات الوصول للـ API (بدونها يطلع permission denied)
grant usage on schema public to anon, authenticated;
grant select on public.projects to anon;
grant select, insert, update, delete on public.projects to authenticated;
grant all on public.projects to service_role;

-- صلاحيات Storage
grant usage on schema storage to anon, authenticated;
grant select on storage.objects to anon;
grant select, insert, update, delete on storage.objects to authenticated;

-- أي جدول جديد مستقبلاً ياخذ الصلاحيات تلقائياً
alter default privileges in schema public grant select on tables to anon;
alter default privileges in schema public grant select, insert, update, delete on tables to authenticated;
