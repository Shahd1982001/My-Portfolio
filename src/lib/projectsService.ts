import { Project } from "../app/data/projectsData";
import { projectsData as fallbackData } from "../app/data/projectsData";
import { getSupabase, isSupabaseConfigured } from "./supabase";

const LS_KEY = "portfolio_projects_override";

// نحول صف Supabase → Project
/** يترجم أخطاء Supabase الشائعة لرسائل عربية واضحة */
function friendlyError(err: any): Error {
  const msg = String(err?.message || err || "");
  if (msg.includes("video_link") || msg.includes("facebook_link") || msg.includes("instagram_link") || msg.includes("tiktok_link") || msg.includes("snapchat_link")) {
    return new Error("أعمدة الفيديو/التواصل ناقصة في الجدول — شغّلي ملف add-social.sql في Supabase SQL Editor ثم أعيدي المحاولة");
  }
  if (msg.includes("permission denied")) {
    return new Error("صلاحيات ناقصة — شغّلي ملف fix-permissions.sql في Supabase ثم أعيدي المحاولة");
  }
  if (msg.includes("duplicate key") || msg.includes("already exists")) {
    return new Error("هذا الـ id مستعمل من قبل — بدّليه باسم ثاني");
  }
  if (msg.includes("JWT") || msg.includes("not authenticated") || msg.includes("row-level security")) {
    return new Error("جلسة الدخول انتهت — اخرجي وادخلي من جديد");
  }
  if (msg.includes("Failed to fetch") || msg.includes("NetworkError")) {
    return new Error("ما قدرناش نوصلو للسيرفر — تأكدي من الإنترنت");
  }
  return new Error(msg || "صار خطأ غير متوقع");
}

function rowToProject(row: any): Project {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    tools: row.tools ?? [],
    gradient: row.gradient ?? "from-purple-400 to-pink-400",
    imageSrc: row.image_src ?? undefined,
    imageAlt: row.image_alt ?? undefined,
    websiteLink: row.website_link ?? undefined,
    videoLink: row.video_link ?? undefined,
    facebookLink: row.facebook_link ?? undefined,
    instagramLink: row.instagram_link ?? undefined,
    tiktokLink: row.tiktok_link ?? undefined,
    snapchatLink: row.snapchat_link ?? undefined,
    createdAt: row.created_at ?? undefined,
    appLink: row.app_link ?? undefined,
    apkLink: row.apk_link ?? undefined,
    prototypeLink: row.prototype_link ?? undefined,
    designFileLink: row.design_file_link ?? undefined,
    details: { en: row.details_en ?? "", ar: row.details_ar ?? "" },
    gallery: row.gallery ?? [],
  };
}

function projectToRow(p: Project): any {
  return {
    id: p.id,
    title: p.title,
    description: p.description,
    category: p.category,
    tools: p.tools ?? [],
    gradient: p.gradient,
    image_src: p.imageSrc ?? null,
    image_alt: p.imageAlt ?? null,
    website_link: p.websiteLink ?? null,
    video_link: p.videoLink ?? null,
    facebook_link: p.facebookLink ?? null,
    instagram_link: p.instagramLink ?? null,
    tiktok_link: p.tiktokLink ?? null,
    snapchat_link: p.snapchatLink ?? null,
    app_link: p.appLink ?? null,
    apk_link: p.apkLink ?? null,
    prototype_link: p.prototypeLink ?? null,
    design_file_link: p.designFileLink ?? null,
    details_en: p.details?.en ?? null,
    details_ar: p.details?.ar ?? null,
    gallery: p.gallery ?? [],
  };
}

// Local fallback (مجاني 100% بدون باك)
function getLocal(): Project[] {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw) as Project[];
  } catch {}
  return fallbackData;
}
function setLocal(projects: Project[]) {
  localStorage.setItem(LS_KEY, JSON.stringify(projects));
}

/** حالة الباك اند: هل مربوط؟ وكم مشروع في الجدول فعلياً؟ */
export async function getBackendStatus(): Promise<{ configured: boolean; dbCount: number; error?: string }> {
  if (!isSupabaseConfigured) return { configured: false, dbCount: 0 };
  const supa = getSupabase()!;
  const { count, error } = await supa.from("projects").select("id", { count: "exact", head: true });
  if (error) return { configured: true, dbCount: 0, error: error.message };
  return { configured: true, dbCount: count ?? 0 };
}

export async function getProjects(): Promise<Project[]> {
  if (!isSupabaseConfigured) return getLocal();
  const supa = getSupabase()!;
  const { data, error } = await supa.from("projects").select("*").order("created_at", { ascending: false });
  if (error) {
    console.warn("Supabase fetch failed, fallback local:", error.message);
    return getLocal();
  }
  if (!data || data.length === 0) return getLocal(); // الجدول لسه فاضي — نعرض المشاريع الأصلية
  return data.map(rowToProject);
}

/**
 * يستورد المشاريع الأصلية (من الكود) إلى Supabase بضغطة واحدة.
 * idempotent: upsert على الـ id — تكرار الضغط ما يضاعف شي.
 */
export async function seedDefaults(): Promise<number> {
  if (!isSupabaseConfigured) throw new Error("Supabase غير مربوط");
  const supa = getSupabase()!;
  const now = Date.now();
  const rows = fallbackData.map((p, i) => ({
    ...projectToRow(p),
    // نرتبهم حسب ترتيبهم الأصلي (الأول = الأحدث)
    created_at: new Date(now - i * 60_000).toISOString(),
  }));
  const { error } = await supa.from("projects").upsert(rows, { onConflict: "id" });
  if (error) throw friendlyError(error);
  return rows.length;
}

export async function createProjectRemote(p: Project): Promise<void> {
  if (!isSupabaseConfigured) {
    const all = getLocal();
    setLocal([p, ...all.filter((x) => x.id !== p.id)]);
    return;
  }
  const supa = getSupabase()!;
  const { error } = await supa.from("projects").insert(projectToRow(p));
  if (error) throw friendlyError(error);
}

export async function updateProjectRemote(id: string, p: Project): Promise<void> {
  if (!isSupabaseConfigured) {
    const all = getLocal().map((x) => (x.id === id ? p : x));
    setLocal(all);
    return;
  }
  const supa = getSupabase()!;
  const { error } = await supa.from("projects").update(projectToRow(p)).eq("id", id);
  if (error) throw friendlyError(error);
}

export async function deleteProjectRemote(id: string): Promise<void> {
  if (!isSupabaseConfigured) {
    setLocal(getLocal().filter((x) => x.id !== id));
    return;
  }
  const supa = getSupabase()!;
  const { error } = await supa.from("projects").delete().eq("id", id);
  if (error) throw friendlyError(error);
}

// كاتالوج ديناميكي — يطلع أي صنف جديد بروحه
export async function getCategories(): Promise<string[]> {
  const projects = await getProjects();
  return [...new Set(projects.map((p) => p.category))].sort();
}

// للداشبورد — يمسح الـ override ويرجع للأصلي
export function resetLocal() {
  localStorage.removeItem(LS_KEY);
}
