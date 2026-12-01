/**
 * يحوّل أي رابط فيديو إلى رابط قابل للتضمين داخل الصفحة.
 * يدعم: YouTube · TikTok · Instagram · Facebook · Vimeo · Google Drive · ملف مباشر
 * يرجع null لو ما نقدروش نضمّنوه (في هذي الحالة نعرضو كزر يفتح في تاب جديد).
 */
export function toEmbedUrl(raw?: string | null): string | null {
  if (!raw) return null;
  const url = raw.trim();
  if (!url) return null;

  // YouTube (watch / shorts / youtu.be / embed)
  const yt = url.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?[^#]*v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{6,})/i);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;

  // TikTok  (…/video/123456  أو  vm.tiktok.com/xxx)
  const tt = url.match(/tiktok\.com\/(?:@[\w.-]+\/)?(?:video|v)\/(\d+)/i);
  if (tt) return `https://www.tiktok.com/embed/v2/${tt[1]}`;
  if (/vm\.tiktok\.com\//i.test(url)) return null; // رابط مختصر — نحتاج نفتحه (نعرضو كزر)

  // Instagram (reel / reels / p / tv)
  const ig = url.match(/instagram\.com\/(?:reels?|p|tv)\/([\w-]+)/i);
  if (ig) return `https://www.instagram.com/reel/${ig[1]}/embed`;

  // Facebook video
  if (/facebook\.com\/.+(videos|reel|watch)/i.test(url)) {
    return `https://www.facebook.com/plugins/video.php?height=476&show_text=false&href=${encodeURIComponent(url)}`;
  }

  // Vimeo
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}`;

  // Google Drive
  const gd = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/i);
  if (gd) return `https://drive.google.com/file/d/${gd[1]}/preview`;

  // ملف فيديو مباشر (mp4 / webm / ogg / mov) — سواء مرفوع للـ Storage أو رابط خارجي
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url)) return url;

  return null;
}

export function isDirectVideoFile(raw?: string | null): boolean {
  return Boolean(raw && /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(raw.trim()));
}

/** غلاف تلقائي من يوتيوب فقط (تيكتوك/انستقرام ما يعطوش صورة) */
export function youtubeThumb(raw?: string | null): string | null {
  if (!raw) return null;
  const m = raw.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?[^#]*v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{6,})/i);
  return m ? `https://img.youtube.com/vi/${m[1]}/maxresdefault.jpg` : null;
}

/** اسم المنصة باش نعرضو شارة صغيرة */
export function platformName(raw?: string | null): string | null {
  if (!raw) return null;
  if (/youtu/.test(raw)) return "YouTube";
  if (/tiktok/.test(raw)) return "TikTok";
  if (/instagram/.test(raw)) return "Instagram";
  if (/facebook|fb\.watch/.test(raw)) return "Facebook";
  if (/vimeo/.test(raw)) return "Vimeo";
  if (/drive\.google/.test(raw)) return "Drive";
  return null;
}
