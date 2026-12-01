import { Project } from "../app/data/projectsData";
import { projectsData as fallbackData } from "../app/data/projectsData";
import { getSupabase, isSupabaseConfigured } from "./supabase";

const LS_KEY = "portfolio_projects_override";

// نحول صف Supabase → Project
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

export async function getProjects(): Promise<Project[]> {
  if (!isSupabaseConfigured) return getLocal();
  const supa = getSupabase()!;
  const { data, error } = await supa.from("projects").select("*").order("created_at", { ascending: false });
  if (error) {
    console.warn("Supabase fetch failed, fallback local:", error.message);
    return getLocal();
  }
  if (!data || data.length === 0) return getLocal(); // أول مرة — نعرض fallback
  return data.map(rowToProject);
}

export async function createProjectRemote(p: Project): Promise<void> {
  if (!isSupabaseConfigured) {
    const all = getLocal();
    setLocal([p, ...all.filter((x) => x.id !== p.id)]);
    return;
  }
  const supa = getSupabase()!;
  const { error } = await supa.from("projects").insert(projectToRow(p));
  if (error) throw error;
}

export async function updateProjectRemote(id: string, p: Project): Promise<void> {
  if (!isSupabaseConfigured) {
    const all = getLocal().map((x) => (x.id === id ? p : x));
    setLocal(all);
    return;
  }
  const supa = getSupabase()!;
  const { error } = await supa.from("projects").update(projectToRow(p)).eq("id", id);
  if (error) throw error;
}

export async function deleteProjectRemote(id: string): Promise<void> {
  if (!isSupabaseConfigured) {
    setLocal(getLocal().filter((x) => x.id !== id));
    return;
  }
  const supa = getSupabase()!;
  const { error } = await supa.from("projects").delete().eq("id", id);
  if (error) throw error;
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
