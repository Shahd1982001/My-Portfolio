import { useEffect, useState } from "react";
import { Project } from "../data/projectsData";
import { getProjects, createProjectRemote, updateProjectRemote, deleteProjectRemote, resetLocal } from "../../lib/projectsService";
import { backendMode, isSupabaseConfigured } from "../../lib/supabase";
import { LogOut, Plus, Pencil, Trash2, Save, X, Database, Image as ImageIcon } from "lucide-react";

const ADMIN_PASS = import.meta.env.VITE_ADMIN_PASS || "shahd2025";

export function AdminDashboard({ onBack }: { onBack: () => void }) {
  const [authed, setAuthed] = useState(false);
  const [pass, setPass] = useState("");
  const [projects, setProjects] = useState<Project[]>([]);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState<Partial<Project>>({
    id: "",
    title: "",
    description: "",
    category: "",
    tools: [],
    imageSrc: "",
    details: { en: "", ar: "" },
  });
  const [toolsInput, setToolsInput] = useState("");

  const load = async () => setProjects(await getProjects());
  useEffect(() => { if (authed) load(); }, [authed]);

  const categories = [...new Set(projects.map((p) => p.category))].sort();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pass === ADMIN_PASS) setAuthed(true);
    else alert("كلمة المرور خطأ — جربي shahd2025 (أو VITE_ADMIN_PASS)");
  };

  const startAdd = () => {
    setEditing(null);
    setForm({ id: "", title: "", description: "", category: "", tools: [], imageSrc: "", details: { en: "", ar: "" } });
    setToolsInput("");
  };
  const startEdit = (p: Project) => {
    setEditing(p);
    setForm({ ...p, details: { ...p.details } });
    setToolsInput((p.tools ?? []).join(", "));
  };

  const handleSave = async () => {
    if (!form.id || !form.title || !form.description || !form.category) return alert("عبي id / title / description / category");
    const project: Project = {
      id: form.id!.trim().toLowerCase().replace(/\s+/g, "-"),
      title: form.title!.trim(),
      description: form.description!.trim(),
      category: form.category!.trim(), // حر ديناميكي — أي اسم تكتبيه يصير فلتر جديد
      tools: toolsInput.split(",").map((s) => s.trim()).filter(Boolean),
      gradient: form.gradient || "from-purple-400 to-pink-400",
      imageSrc: form.imageSrc || undefined,
      imageAlt: form.imageAlt || form.title,
      websiteLink: form.websiteLink || undefined,
      designFileLink: form.designFileLink || undefined,
      details: form.details,
      gallery: form.gallery || [],
    };
    if (editing) await updateProjectRemote(editing.id, project);
    else await createProjectRemote(project);
    await load();
    setEditing(null);
    setForm({ id: "", title: "", description: "", category: "", tools: [] } as any);
  };

  const handleDelete = async (id: string) => {
    if (!confirm(`تحذفي ${id}؟`)) return;
    await deleteProjectRemote(id);
    await load();
  };

  if (!authed) {
    return (
      <div className="min-h-screen grid place-items-center bg-[#fbf7ff] p-6">
        <form onSubmit={handleLogin} className="w-full max-w-sm rounded-[2rem] bg-white border border-purple-100 p-8 shadow-lg text-center">
          <img src="/logo-shahd-primary.png" alt="SA" className="w-12 h-12 mx-auto rounded-xl border border-purple-100" />
          <h1 className="mt-4 text-lg font-bold">لوحة التحكم</h1>
          <p className="text-xs text-slate-500 mt-1">اكتبي كلمة المرور — الافتراضية <code>shahd2025</code></p>
          <input value={pass} onChange={(e) => setPass(e.target.value)} type="password" placeholder="كلمة المرور" className="mt-4 w-full rounded-full border border-slate-200 px-4 py-2.5 text-sm" />
          <button className="mt-3 w-full rounded-full bg-slate-900 text-white py-2.5 text-sm font-semibold">دخول</button>
          <button type="button" onClick={onBack} className="mt-2 text-xs text-slate-500 underline">← الرجوع للموقع</button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fbf7ff]">
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-purple-100 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo-shahd-primary.png" alt="SA" className="w-8 h-8 rounded-lg border" />
          <div>
            <p className="text-sm font-bold">Dashboard — Shahd</p>
            <p className="text-xs text-slate-500">{backendMode} • {projects.length} مشاريع • {categories.length} كاتالوج ديناميكي</p>
          </div>
        </div>
        <div className="flex gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-medium border ${isSupabaseConfigured ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-amber-50 border-amber-200 text-amber-700"}`}>
            {isSupabaseConfigured ? "Supabase متصل ✓" : "LocalStorage (مجاني)"}
          </span>
          <button onClick={onBack} className="rounded-full border px-4 py-1.5 text-xs">الموقع</button>
          <button onClick={() => setAuthed(false)} className="rounded-full bg-slate-900 text-white px-4 py-1.5 text-xs flex items-center gap-1"><LogOut className="w-3 h-3" /> خروج</button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
        {/* List */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">المشاريع ({projects.length})</h2>
            <button onClick={startAdd} className="rounded-full bg-purple-600 text-white px-4 py-2 text-sm flex items-center gap-1.5"><Plus className="w-4 h-4" /> مشروع جديد</button>
          </div>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {categories.map((c) => (
              <span key={c} className="rounded-full bg-white border border-purple-100 px-3 py-1 text-xs font-medium text-purple-700">{c}</span>
            ))}
            <span className="text-xs text-slate-400 self-center">← أي كاتالوج جديد تكتبيه يطلع هنا تلقائيا</span>
          </div>
          <div className="grid gap-3">
            {projects.map((p) => (
              <div key={p.id} className="rounded-2xl bg-white border border-slate-200 p-4 flex gap-3">
                {p.imageSrc ? <img src={p.imageSrc} alt="" className="w-16 h-16 rounded-xl object-cover border shrink-0" /> : <span className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-100 to-fuchsia-100 grid place-items-center shrink-0"><ImageIcon className="w-5 h-5 text-purple-600" /></span>}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{p.title} <span className="text-xs font-normal text-purple-600 bg-purple-50 border border-purple-100 rounded-full px-2 py-0.5">{p.category}</span></p>
                  <p className="text-xs text-slate-500 line-clamp-1">{p.description}</p>
                  <p className="text-[11px] text-slate-400">{p.tools?.join(" • ")}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <button onClick={() => startEdit(p)} className="rounded-full border px-3 py-1 text-xs flex items-center gap-1"><Pencil className="w-3 h-3" /> تعديل</button>
                  <button onClick={() => handleDelete(p.id)} className="rounded-full border border-red-200 text-red-600 px-3 py-1 text-xs flex items-center gap-1"><Trash2 className="w-3 h-3" /> حذف</button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <button onClick={() => { if (confirm("تمسحي كل التعديلات وترجعي للأصلي؟")) { resetLocal(); load(); } }} className="text-xs underline text-slate-500">إعادة للأصلي</button>
            <a href="/supabase/schema.sql" target="_blank" className="text-xs underline text-purple-600 flex items-center gap-1"><Database className="w-3 h-3" /> SQL للـ Supabase المجاني</a>
          </div>
        </div>

        {/* Form */}
        <div className="rounded-[2rem] bg-white border border-purple-100 p-6 shadow-sm h-fit sticky top-[64px]">
          <h3 className="font-semibold flex items-center gap-2">{editing ? <><Pencil className="w-4 h-4" /> تعديل {editing.id}</> : <><Plus className="w-4 h-4" /> مشروع جديد</>}</h3>
          <p className="text-xs text-slate-500 mt-1">اكتبي <b>Category</b> حر: <code>فيديو</code> / <code>دعوات</code> / <code>Snap Filter</code> — ينشئ فلتر جديد تلقائيا</p>
          <div className="mt-4 grid gap-3">
            <input value={form.id || ""} onChange={(e) => setForm({ ...form, id: e.target.value })} placeholder="id (حروف-انجليزية-مثل video-omar-2025)" className="rounded-xl border px-3 py-2 text-sm" />
            <input value={form.title || ""} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="العنوان" className="rounded-xl border px-3 py-2 text-sm font-semibold" />
            <input list="cats" value={form.category || ""} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="الكاتالوج — اكتبي أي اسم جديد" className="rounded-xl border-2 border-purple-200 px-3 py-2 text-sm bg-purple-50/50" />
            <datalist id="cats">{categories.map((c) => <option key={c} value={c} />)}</datalist>
            <textarea value={form.description || ""} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="وصف قصير" rows={2} className="rounded-xl border px-3 py-2 text-sm" />
            <input value={toolsInput} onChange={(e) => setToolsInput(e.target.value)} placeholder="الأدوات مفصولة بفاصلة: Figma, Photoshop" className="rounded-xl border px-3 py-2 text-sm" />
            <input value={form.imageSrc || ""} onChange={(e) => setForm({ ...form, imageSrc: e.target.value })} placeholder="مسار الصورة: /images/cover.png (ارفعيها لـ public/images)" className="rounded-xl border px-3 py-2 text-sm" />
            <input value={form.designFileLink || ""} onChange={(e) => setForm({ ...form, designFileLink: e.target.value })} placeholder="رابط Figma (اختياري)" className="rounded-xl border px-3 py-2 text-sm" />
            <textarea value={form.details?.en || ""} onChange={(e) => setForm({ ...form, details: { ...form.details, en: e.target.value } })} placeholder="تفاصيل EN" rows={2} className="rounded-xl border px-3 py-2 text-sm" />
            <textarea value={form.details?.ar || ""} onChange={(e) => setForm({ ...form, details: { ...form.details, ar: e.target.value } })} placeholder="تفاصيل AR" rows={2} className="rounded-xl border px-3 py-2 text-sm" dir="rtl" />
            <div className="flex gap-2">
              <button onClick={handleSave} className="flex-1 rounded-full bg-slate-900 text-white py-2.5 text-sm font-semibold flex items-center justify-center gap-2"><Save className="w-4 h-4" /> حفظ</button>
              <button onClick={() => setEditing(null)} className="rounded-full border px-4 py-2.5 text-sm flex items-center gap-1"><X className="w-4 h-4" /> إلغاء</button>
            </div>
            <p className="text-[11px] text-slate-400 text-center">الحفظ الآن في {backendMode} — لو ضفت Supabase يصير سحابي تلقائيا بدون تغيير كود</p>
          </div>
        </div>
      </div>
    </div>
  );
}
