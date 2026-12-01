/**
 * يحوّل أي رابط فيديو (YouTube / Vimeo / Google Drive / mp4) إلى رابط قابل للتضمين.
 * يرجع null لو ما قدرناش نعرضه داخل الصفحة (نعرضو كزر).
 */
export function toEmbedUrl(raw?: string | null): string | null {
  if (!raw) return null;
  const url = raw.trim();
  if (!url) return null;

  // YouTube
  const yt =
    url.match(/(?:youtube\.com\/watch\?v=|youtube\.com\/embed\/|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{6,})/i);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;

  // Vimeo
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}`;

  // Google Drive
  const gd = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/i);
  if (gd) return `https://drive.google.com/file/d/${gd[1]}/preview`;

  // ملف فيديو مباشر (mp4 / webm / ogg)
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url)) return url;

  return null;
}

export function isDirectVideoFile(raw?: string | null): boolean {
  return Boolean(raw && /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(raw.trim()));
}

/** يعطي صورة غلاف تلقائية من يوتيوب */
export function youtubeThumb(raw?: string | null): string | null {
  if (!raw) return null;
  const m = raw.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/|youtube\.com\/embed\/)([\w-]{6,})/i);
  return m ? `https://img.youtube.com/vi/${m[1]}/maxresdefault.jpg` : null;
}
