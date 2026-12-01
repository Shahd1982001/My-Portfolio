-- تضيف عمود رابط الفيديو (شغليها مرة وحدة في SQL Editor)
alter table projects add column if not exists video_link text;
