import { useEffect, useRef, useState } from "react";
import { Project } from "../data/projectsData";
import {
  getProjects,
  createProjectRemote,
  updateProjectRemote,
  deleteProjectRemote,
  resetLocal,
  getBackendStatus,
  seedDefaults,
} from "../../lib/projectsService";
import {
  backendMode,
  isSupabaseConfigured,
  getSupabase,
  signIn,
  signOutAdmin,
  getSessionEmail,
} from "../../lib/supabase";
import { LogOut, Plus, Pencil, Trash2, Save, X, Database, Image as ImageIcon, Upload, Loader2, HelpCircle, Smartphone, Eye, EyeOff } from "lucide-react";
import { youtubeThumb } from "../../lib/video";

const LOCAL_PASS = (import.meta.env.VITE_ADMIN_PASS as string) || "shahd2025";

const emptyForm: Partial<Project> = {
  id: "",
  title: "",
  description: "",
  category: "",
  tools: [],
  imageSrc: "",
  gradient: "from-purple-400 to-pink-400",
  details: { en: "", ar: "" },
};

export function AdminDashboard({ onBack }: { onBack: () => void }) {
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(isSupabaseConfigured);
  const [email, setEmail] = useState((import.meta.env.VITE_ADMIN_EMAIL as string) || "");
  const [pass, setPass] = useState("");
  const [authError, setAuthError] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [busy, setBusy] = useState(false);

  const [projects, setProjects] = useState<Project[]>([]);
  const [dbCount, setDbCount] = useState<number | null>(null);
  const [dbError, setDbError] = useState<string>("");
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState<Partial<Project>>(emptyForm);
  const [toolsInput, setToolsInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const [listQuery, setListQuery] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [filterYear, setFilterYear] = useState("All");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "title">("newest");
  const [toast, setToast] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLInputElement>(null);

  const flash = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(""), 2600);
  };

  // لو عنده جلسة قديمة، دخول تلقائي
  useEffect(() => {
    (async () => {
      if (!isSupabaseConfigured) return setChecking(false);
      const mail = await getSessionEmail();
      if (mail) setAuthed(true);
      setChecking(false);
    })();
  }, []);

  const load = async () => {
    setProjects(await getProjects());
    const st = await getBackendStatus();
    setDbCount(st.configured ? st.dbCount : null);
    setDbError(st.error || "");
  };
  useEffect(() => {
    if (authed) load();
  }, [authed]);

  const handleSeed = async () => {
    if (!confirm(`تستوردي المشاريع الأصلية (${projects.length}) إلى Supabase؟ الموجود بنفس id يتحدث، والباقي يبقى.`)) return;
    setBusy(true);
    try {
      const n = await seedDefaults();
      await load();
      flash(`انستوردت ${n} مشاريع ✓`);
    } catch (err: any) {
      alert("فشل الاستيراد: " + (err?.message || "خطأ"));
    } finally {
      setBusy(false);
    }
  };

  const categories = [...new Set(projects.map((p) => p.category))].sort();

  // حقول صفحات السوشيال تطلع بس لكاتالوج الدعوات
  const isInviteCategory = (c: string) => /دعو|invit|wedding|engagement|زفاف|خطوب/i.test(c || "");

  // سنوات المشاريع (من created_at) للفلترة
  const years = [...new Set(projects.map((p) => (p.createdAt ? new Date(p.createdAt).getFullYear() : null)).filter(Boolean))].sort((a, b) => (b as number) - (a as number)) as number[];

  const visibleProjects = projects
    .filter((p) => (filterCat === "All" ? true : p.category === filterCat))
    .filter((p) => (filterYear === "All" ? true : p.createdAt && new Date(p.createdAt).getFullYear() === Number(filterYear)))
    .filter((p) => {
      const q = listQuery.trim().toLowerCase();
      if (!q) return true;
      return [p.title, p.id, p.category, ...(p.tools ?? [])].join(" ").toLowerCase().includes(q);
    })
    .sort((a, b) => {
      if (sortBy === "title") return a.title.localeCompare(b.title);
      const ta = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const tb = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return sortBy === "oldest" ? ta - tb : tb - ta;
    });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    if (!isSupabaseConfigured) {
      if (pass === LOCAL_PASS) setAuthed(true);
      else setAuthError("كلمة المرور خطأ");
      return;
    }
    setBusy(true);
    try {
      await signIn(email, pass);
      setAuthed(true);
    } catch (err: any) {
      setAuthError(err?.message?.includes("Invalid login") ? "الإيميل أو الباسورد خطأ" : err?.message || "فشل الدخول");
    } finally {
      setBusy(false);
    }
  };

  const startAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setToolsInput("");
  };
  const startEdit = (p: Project) => {
    setEditing(p);
    setForm({ ...p, description: p.description || p.details?.en || "", details: { en: "", ar: "" } });
    setToolsInput((p.tools ?? []).join(", "));
  };

  const handleUpload = async (file: File) => {
    if (!isSupabaseConfigured) {
      alert("رفع الصور يحتاج Supabase مربوط. توا حطي مسار الصورة يدوياً مثل /images/cover.png");
      return;
    }
    setUploading(true);
    try {
      const supa = getSupabase()!;
      const ext = file.name.split(".").pop() || "png";
      const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await supa.storage.from("project-images").upload(path, file, { upsert: false });
      if (error) throw error;
      const { data } = supa.storage.from("project-images").getPublicUrl(path);
      setForm((f) => ({ ...f, imageSrc: data.publicUrl }));
      flash("الصورة انرفعت ✓");
    } catch (err: any) {
      alert("فشل رفع الصورة: " + (err?.message || "خطأ"));
    } finally {
      setUploading(false);
    }
  };

  const handleVideoUpload = async (file: File) => {
    if (!isSupabaseConfigured) {
      alert("رفع الفيديو يحتاج Supabase. توا حطي رابط يوتيوب/تيكتوك.");
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      alert("الفيديو كبير (أكثر من 50MB). الأفضل تحطيه على YouTube/TikTok وتحطي الرابط هنا.");
      return;
    }
    setUploading(true);
    try {
      const supa = getSupabase()!;
      const ext = file.name.split(".").pop() || "mp4";
      const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await supa.storage.from("project-videos").upload(path, file, { upsert: false });
      if (error) throw error;
      const { data } = supa.storage.from("project-videos").getPublicUrl(path);
      setForm((f) => ({ ...f, videoLink: data.publicUrl }));
      flash("الفيديو انرفع ✓");
    } catch (err: any) {
      alert("فشل رفع الفيديو: " + (err?.message || "خطأ — تأكدي أن bucket project-videos موجود (شغلي sql)"));
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    if (!form.id || !form.title || !form.description || !form.category) {
      alert("لازم تعبي: id / title / description / category");
      return;
    }
    setBusy(true);
    try {
      const project: Project = {
        id: form.id!.trim().toLowerCase().replace(/\s+/g, "-"),
        title: form.title!.trim(),
        description: form.description!.trim(),
        category: form.category!.trim(), // أي اسم جديد = فلتر جديد تلقائيا
        tools: toolsInput.split(",").map((s) => s.trim()).filter(Boolean),
        gradient: form.gradient || "from-purple-400 to-pink-400",
        imageSrc: form.imageSrc || youtubeThumb(form.videoLink) || undefined,
        imageAlt: form.imageAlt || form.title,
        websiteLink: form.websiteLink || undefined,
        videoLink: form.videoLink || undefined,
        facebookLink: form.facebookLink || undefined,
        instagramLink: form.instagramLink || undefined,
        tiktokLink: form.tiktokLink || undefined,
        snapchatLink: form.snapchatLink || undefined,
        appLink: form.appLink || undefined,
        apkLink: form.apkLink || undefined,
        prototypeLink: form.prototypeLink || undefined,
        designFileLink: form.designFileLink || undefined,
        details: { en: (form.description || "").trim(), ar: "" },
        gallery: form.gallery || [],
      };
      if (editing) await updateProjectRemote(editing.id, project);
      else await createProjectRemote(project);
      await load();
      setEditing(null);
      setForm(emptyForm);
      setToolsInput("");
      flash("انحفظ ✓");
    } catch (err: any) {
      alert("فشل الحفظ: " + (err?.message || "خطأ — تأكدي من الـ SQL والصلاحيات"));
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(`تحذفي "${id}"؟`)) return;
    try {
      await deleteProjectRemote(id);
      await load();
      flash("انحذف");
    } catch (err: any) {
      alert("فشل الحذف: " + (err?.message || "خطأ"));
    }
  };

  const handleLogout = async () => {
    await signOutAdmin();
    setAuthed(false);
    setPass("");
  };

  if (checking) {
    return (
      <div className="min-h-screen grid place-items-center bg-[#fbf7ff]">
        <Loader2 className="w-6 h-6 animate-spin text-purple-500" />
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="min-h-screen grid place-items-center bg-[#fbf7ff] p-6">
        <form onSubmit={handleLogin} className="w-full max-w-sm rounded-[2rem] bg-white border border-purple-100 p-8 shadow-lg text-center">
          <img src="/logo-shahd-primary.png" alt="SA" className="w-12 h-12 mx-auto rounded-xl border border-purple-100" />
          <h1 className="mt-4 text-lg font-bold">لوحة التحكم</h1>
          <p className="text-xs text-slate-500 mt-1">
            {isSupabaseConfigured ? "دخلي بإيميلك وباسورد Supabase" : <>كلمة المرور الافتراضية <code>shahd2025</code></>}
          </p>

          {isSupabaseConfigured && (
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              autoComplete="username"
              placeholder="الإيميل"
              className="mt-4 w-full rounded-full border border-slate-200 px-4 py-2.5 text-sm"
            />
          )}
          <div className="relative mt-2">
            <input
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              type={showPass ? "text" : "password"}
              autoComplete="current-password"
              placeholder="كلمة المرور"
              className="w-full rounded-full border border-slate-200 px-4 py-2.5 pr-11 text-sm"
            />
            <button
              type="button"
              onClick={() => setShowPass((v) => !v)}
              aria-label={showPass ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
              className="absolute right-2 top-1/2 -translate-y-1/2 grid place-items-center w-8 h-8 rounded-full text-slate-500 hover:bg-slate-100"
            >
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          <p className="mt-1.5 text-[11px] text-slate-400 text-center">اضغطي أيقونة العين 👁️ باش تشوفي الباسورد</p>
          {authError && <p className="mt-2 text-xs text-red-600">{authError}</p>}
          <button disabled={busy} className="mt-3 w-full rounded-full bg-slate-900 text-white py-2.5 text-sm font-semibold disabled:opacity-60 flex items-center justify-center gap-2">
            {busy && <Loader2 className="w-4 h-4 animate-spin" />} دخول
          </button>
          <button type="button" onClick={onBack} className="mt-2 text-xs text-slate-500 underline">← الرجوع للموقع</button>
        </form>
      </div>
    );
  }

  const input = "rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-100";

  return (
    <div className="min-h-screen bg-[#fbf7ff] pb-16">
      <header className="sticky top-0 z-20 bg-white/85 backdrop-blur border-b border-purple-100 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <img src="/logo-shahd-primary.png" alt="SA" className="w-8 h-8 rounded-lg border" />
          <div>
            <p className="text-sm font-bold">Dashboard — Shahd</p>
            <p className="text-xs text-slate-500">{backendMode} • {projects.length} مشاريع • {categories.length} كاتالوج</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-medium border ${isSupabaseConfigured ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-amber-50 border-amber-200 text-amber-700"}`}>
            {isSupabaseConfigured ? "Supabase متصل ✓" : "LocalStorage"}
          </span>
          <button onClick={onBack} className="rounded-full border px-4 py-1.5 text-xs">الموقع</button>
          <button onClick={handleLogout} className="rounded-full bg-slate-900 text-white px-4 py-1.5 text-xs flex items-center gap-1"><LogOut className="w-3 h-3" /> خروج</button>
        </div>
      </header>

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-slate-900 text-white text-sm px-5 py-2.5 shadow-xl">{toast}</div>
      )}

      <div className="max-w-6xl mx-auto p-4 sm:p-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
        <details className="lg:col-span-2 rounded-2xl bg-white border border-purple-100 p-4">
          <summary className="cursor-pointer text-sm font-semibold flex items-center gap-2 text-purple-800">
            <HelpCircle className="w-4 h-4" /> دليل سريع — شن معنى كل خانة؟
          </summary>
          <div className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-2 text-xs leading-6 text-slate-600">
            <p><b>id</b> — اسم داخلي بالإنجليزي، ما يتغير بعد الحفظ (مثال: video-omar-2026).</p>
            <p><b>العنوان</b> — اللي يظهر كبير على الكرت.</p>
            <p><b>الكاتالوج</b> — أهم خانة: أي كلمة تكتبيها (فيديو / دعوات / Snap Filter) تولّي فلتر جديد في الموقع. تقدري تختاري من الموجودين.</p>
            <p><b>الوصف</b> — حقل واحد بالإنجليزي: يظهر مختصر على الكرت وكامل في صفحة المشروع، ويترجم تلقائياً.</p>
            <p><b>الأدوات</b> — بفاصلة: Figma, Photoshop.</p>
            <p><b>صورة المشروع</b> — اضغطي «رفع» واختاري من الجهاز (يترفع لـ Supabase)، أو حطي مسار /images/....</p>
            <p><b>فيديو المشروع</b> — YouTube / TikTok / Instagram / Facebook / Drive، أو ارفعي ملف (حتى 50MB). يظهر مشغّل داخل صفحة المشروع؛ ولو المنصة ما تسمحش بالتضمين يظهر زر يفتحه.</p>
            <p><b>رابط Figma / الموقع</b> — أزرار تظهر في نافذة المشروع.</p>
            <p><b>روابط الصفحة</b> — Facebook / Instagram / TikTok / Snapchat: أزرار إضافية، وتظهر بس لكاتالوج الدعوات.</p>
            
            <p className="sm:col-span-2 flex items-start gap-2 rounded-xl bg-emerald-50 border border-emerald-100 p-2.5 text-emerald-800">
              <Smartphone className="w-4 h-4 mt-0.5 shrink-0" />
              <span>يخدم من التليفون 100%: افتحي نفس الرابط وزيدي <code>#admin</code>، وكل شي يتحفظ في السحابة مباشرة.</span>
            </p>
          </div>
        </details>
        {dbError && (
          <div className="lg:col-span-2 rounded-2xl border border-red-200 bg-red-50 p-4">
            <p className="text-sm font-semibold text-red-800">خطأ من قاعدة البيانات: {dbError}</p>
            <p className="text-xs text-red-700 mt-1">
              لو مكتوب <code>permission denied</code> → شغّلي ملف <a href="/fix-permissions.sql" target="_blank" rel="noreferrer" className="underline font-semibold">fix-permissions.sql</a> في Supabase SQL Editor ثم refresh.
            </p>
          </div>
        )}
        {isSupabaseConfigured && dbCount === 0 && !dbError && (
          <div className="lg:col-span-2 rounded-2xl border border-amber-200 bg-amber-50 p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-amber-900">قاعدة البيانات فاضية — المشاريع الـ{projects.length} للي تشوفيها من الكود (احتياطي)</p>
              <p className="text-xs text-amber-700 mt-0.5">ضغطي «استيراد» باش تنسخيها لـ Supabase مرة وحدة، وبعدها كل شي يتحكم فيه من هنا.</p>
            </div>
            <button onClick={handleSeed} disabled={busy} className="rounded-full bg-amber-600 text-white px-4 py-2 text-sm font-semibold disabled:opacity-60">
              استيراد {projects.length} مشاريع → Supabase
            </button>
          </div>
        )}
        {/* قائمة المشاريع */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">المشاريع ({projects.length})</h2>
            <button onClick={startAdd} className="rounded-full bg-purple-600 text-white px-4 py-2 text-sm flex items-center gap-1.5"><Plus className="w-4 h-4" /> مشروع جديد</button>
          </div>

          {/* أدوات البحث والفلترة والترتيب */}
          <div className="rounded-2xl bg-white border border-slate-200 p-3 mb-3 grid gap-2">
            <input
              value={listQuery}
              onChange={(e) => setListQuery(e.target.value)}
              placeholder="بحث بالاسم أو الـ id أو الأداة…"
              className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:bg-white focus:border-purple-300 focus:outline-none"
            />
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setFilterCat("All")}
                className={`rounded-full px-3 py-1 text-xs font-medium border transition ${filterCat === "All" ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-600 border-slate-200"}`}
              >
                الكل ({projects.length})
              </button>
              {categories.map((c) => {
                const n = projects.filter((p) => p.category === c).length;
                const active = filterCat === c;
                return (
                  <button
                    key={c}
                    onClick={() => setFilterCat(c)}
                    className={`rounded-full px-3 py-1 text-xs font-medium border transition ${active ? "bg-purple-600 text-white border-purple-600" : "bg-white text-purple-700 border-purple-100"}`}
                  >
                    {c} ({n})
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs">
                <option value="newest">الأحدث أولاً</option>
                <option value="oldest">الأقدم أولاً</option>
                <option value="title">أبجدياً (A-Z)</option>
              </select>
              <select value={filterYear} onChange={(e) => setFilterYear(e.target.value)} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs">
                <option value="All">كل السنوات</option>
                {years.map((y) => (
                  <option key={y} value={String(y)}>{y}</option>
                ))}
              </select>
              {(listQuery || filterCat !== "All" || filterYear !== "All" || sortBy !== "newest") && (
                <button
                  onClick={() => { setListQuery(""); setFilterCat("All"); setFilterYear("All"); setSortBy("newest"); }}
                  className="rounded-full bg-slate-900 text-white px-3 py-1.5 text-xs"
                >
                  مسح الفلاتر
                </button>
              )}
              <span className="text-xs text-slate-400 ms-auto">ظاهر {visibleProjects.length} من {projects.length}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-3">
            <span className="text-xs text-slate-400 self-center">← أي كاتالوج جديد يطلع هنا تلقائيا</span>
          </div>

          <div className="grid gap-3">
            {visibleProjects.map((p) => (
              <div key={p.id} className="rounded-2xl bg-white border border-slate-200 p-4 flex gap-3">
                {p.imageSrc ? (
                  <img src={p.imageSrc} alt="" loading="lazy" decoding="async" className="w-16 h-16 rounded-xl object-cover border shrink-0 bg-slate-100" />
                ) : (
                  <span className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-100 to-fuchsia-100 grid place-items-center shrink-0"><ImageIcon className="w-5 h-5 text-purple-600" /></span>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">
                    {p.title}{" "}
                    <span className="text-xs font-normal text-purple-600 bg-purple-50 border border-purple-100 rounded-full px-2 py-0.5">{p.category}</span>
                  </p>
                  <p className="text-xs text-slate-500 line-clamp-1">{p.description}</p>
                  <p className="text-[11px] text-slate-400">
                    {p.tools?.join(" • ")}
                    {p.createdAt ? ` · ${new Date(p.createdAt).getFullYear()}` : ""}
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <button onClick={() => startEdit(p)} className="rounded-full border px-3 py-1 text-xs flex items-center gap-1"><Pencil className="w-3 h-3" /> تعديل</button>
                  <button onClick={() => handleDelete(p.id)} className="rounded-full border border-red-200 text-red-600 px-3 py-1 text-xs flex items-center gap-1"><Trash2 className="w-3 h-3" /> حذف</button>
                </div>
              </div>
            ))}
            {visibleProjects.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
                ما في مشاريع مطابقة. جربي تغيير الفلتر أو اضغطي «مشروع جديد».
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button onClick={handleSeed} disabled={busy} className="text-xs underline text-purple-600 disabled:opacity-50">استيراد المشاريع الأصلية إلى Supabase</button>
            <button onClick={() => { if (confirm("ترجعي للبيانات الأصلية؟")) { resetLocal(); load(); } }} className="text-xs underline text-slate-500">إعادة للأصلي (محلي فقط)</button>
            <a href="/supabase-schema.sql" target="_blank" rel="noreferrer" className="text-xs underline text-purple-600 flex items-center gap-1"><Database className="w-3 h-3" /> ملف SQL</a>
          </div>
        </div>

        {/* الفورم */}
        <div className="rounded-[2rem] bg-white border border-purple-100 p-5 sm:p-6 shadow-sm h-fit lg:sticky lg:top-[76px]">
          <h3 className="font-semibold flex items-center gap-2">
            {editing ? <><Pencil className="w-4 h-4" /> تعديل: {editing.id}</> : <><Plus className="w-4 h-4" /> مشروع جديد</>}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            <b>Category</b> حر: <code>فيديو</code> / <code>دعوات</code> / <code>Snap Filter</code> — يولّي فلتر جديد في الموقع تلقائيا
          </p>

          <div className="mt-4 grid gap-3">
            <input value={form.id || ""} onChange={(e) => setForm({ ...form, id: e.target.value })} placeholder="id — حروف إنجليزية وأشرطة (video-omar-2025)" className={input} disabled={!!editing} />
            <input value={form.title || ""} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="العنوان" className={`${input} font-semibold`} />

            <div>
              <input list="cats" value={form.category || ""} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="الكاتالوج — اكتبي أي اسم جديد" className={`${input} w-full border-2 border-purple-200 bg-purple-50/50`} />
              <datalist id="cats">{categories.map((c) => <option key={c} value={c} />)}</datalist>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {categories.map((c) => (
                  <button key={c} type="button" onClick={() => setForm({ ...form, category: c })} className="rounded-full bg-purple-50 border border-purple-100 px-2 py-0.5 text-[11px] text-purple-700">{c}</button>
                ))}
              </div>
            </div>

            <div>
              <textarea
                value={form.description || ""}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="الوصف — بالإنجليزي. يظهر مختصر على الكرت وكامل في صفحة المشروع"
                rows={4}
                className={`${input} w-full`}
              />
              <p className="mt-1 text-[11px] text-slate-400">
                ✨ حقل واحد بس — الموقع يترجمه تلقائياً حسب لغة الزائر
              </p>
            </div>
            <input value={toolsInput} onChange={(e) => setToolsInput(e.target.value)} placeholder="الأدوات بفاصلة: Figma, Photoshop" className={input} />

            <div className="rounded-xl border border-dashed border-purple-200 bg-purple-50/40 p-3">
              <p className="text-xs font-medium text-purple-800 mb-1.5">صورة المشروع</p>
              <div className="flex gap-2">
                <input value={form.imageSrc || ""} onChange={(e) => setForm({ ...form, imageSrc: e.target.value })} placeholder="/images/cover.png" className={`${input} flex-1 text-xs`} />
                <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading} className="rounded-xl bg-purple-600 text-white px-3 text-xs flex items-center gap-1 disabled:opacity-60">
                  {uploading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Upload className="w-3 h-3" />} رفع
                </button>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleUpload(f); e.target.value = ""; }} />
              </div>
              {form.imageSrc && <img src={form.imageSrc} alt="" className="mt-2 h-20 rounded-lg object-cover border" />}
            </div>

            <input value={form.designFileLink || ""} onChange={(e) => setForm({ ...form, designFileLink: e.target.value })} placeholder="رابط Figma (اختياري)" className={input} />
            <input value={form.websiteLink || ""} onChange={(e) => setForm({ ...form, websiteLink: e.target.value })} placeholder="رابط الموقع (اختياري)" className={input} />
            <div className="rounded-xl border border-dashed border-fuchsia-200 bg-fuchsia-50/40 p-3">
              <p className="text-xs font-medium text-fuchsia-900 mb-1.5">فيديو المشروع (اختياري)</p>
              <div className="flex gap-2">
                <input value={form.videoLink || ""} onChange={(e) => setForm({ ...form, videoLink: e.target.value })} placeholder="رابط YouTube / TikTok / Instagram / Drive" className={`${input} flex-1 text-xs`} />
                <button type="button" onClick={() => videoRef.current?.click()} disabled={uploading} className="rounded-xl bg-fuchsia-600 text-white px-3 text-xs flex items-center gap-1 disabled:opacity-60">
                  {uploading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Upload className="w-3 h-3" />} رفع
                </button>
                <input ref={videoRef} type="file" accept="video/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleVideoUpload(f); e.target.value = ""; }} />
              </div>
              <p className="mt-1.5 text-[11px] text-fuchsia-800/80">
                يشتغل: YouTube · TikTok · Instagram · Facebook · Drive · أو رفع ملف مباشر (حتى 50MB)
              </p>
            </div>

            {isInviteCategory(form.category || "") && (
              <div className="rounded-xl border border-dashed border-sky-200 bg-sky-50/40 p-3">
                <p className="text-xs font-medium text-sky-900 mb-1.5">روابط صفحات الدعوة (اختياري)</p>
                <div className="grid gap-2">
                  <input value={form.facebookLink || ""} onChange={(e) => setForm({ ...form, facebookLink: e.target.value })} placeholder="Facebook — لينكات المنشور أو الصفحة" className={`${input} text-xs`} />
                  <input value={form.instagramLink || ""} onChange={(e) => setForm({ ...form, instagramLink: e.target.value })} placeholder="Instagram — رابط المنشور أو الـ reel" className={`${input} text-xs`} />
                  <input value={form.tiktokLink || ""} onChange={(e) => setForm({ ...form, tiktokLink: e.target.value })} placeholder="TikTok — رابط الفيديو" className={`${input} text-xs`} />
                  <input value={form.snapchatLink || ""} onChange={(e) => setForm({ ...form, snapchatLink: e.target.value })} placeholder="Snapchat — رابط الفلتر أو الحساب" className={`${input} text-xs`} />
                </div>
                <p className="mt-1.5 text-[11px] text-sky-800/80">تظهر كأزرار في صفحة الدعوة — تطلع بس لما الكاتالوج يكون دعوات</p>
              </div>
            )}


            <div className="flex gap-2">
              <button onClick={handleSave} disabled={busy} className="flex-1 rounded-full bg-slate-900 text-white py-2.5 text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60">
                {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} حفظ
              </button>
              <button onClick={() => { setEditing(null); setForm(emptyForm); setToolsInput(""); }} className="rounded-full border px-4 py-2.5 text-sm flex items-center gap-1"><X className="w-4 h-4" /> إلغاء</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
