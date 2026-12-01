import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Sparkles, Search, LayoutGrid } from "lucide-react";
import { Project } from "../data/projectsData";
import { ProjectCard } from "./ProjectCard";
import { useLanguage } from "../i18n/LanguageContext";
import { useProjects } from "../hooks/useProjects";

interface AllProjectsPageProps {
  onBack: () => void;
}

export function AllProjectsPage({ onBack }: AllProjectsPageProps) {
  const { t } = useLanguage();
  const { projects: projectsData } = useProjects();
  const [selected, setSelected] = useState<string>("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => ["All", ...new Set(projectsData.map((p) => p.category))] as string[], [projectsData]);
  const counts = useMemo(() => {
    const m: Record<string, number> = { All: projectsData.length };
    projectsData.forEach((p) => (m[p.category] = (m[p.category] ?? 0) + 1));
    return m;
  }, [projectsData]);

  const filtered = useMemo(() => {
    let list: Project[] = projectsData;
    if (selected !== "All") list = list.filter((p) => p.category === selected);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((p) => [p.title, p.description, p.category, ...(p.tools ?? [])].join(" ").toLowerCase().includes(q));
    }
    return list;
  }, [selected, query, projectsData]);

  return (
    <section className="min-h-screen pt-24 pb-16 px-6 sm:px-8 bg-gradient-to-b from-white via-purple-50/20 to-[#fbf7ff] relative overflow-hidden">
      <div aria-hidden className="absolute top-20 right-10 w-72 h-72 bg-purple-200/15 rounded-full blur-3xl pointer-events-none" />
      <div aria-hidden className="absolute bottom-40 left-20 w-96 h-96 bg-purple-100/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" /> {t.projects.backHome}
        </button>

        <div className="mt-8 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 border border-purple-100 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-purple-700 uppercase">
            <Sparkles className="w-4 h-4" /> {t.projects.allLabel}
          </span>
          <h1 className="mt-3 text-3xl sm:text-5xl font-light tracking-tight text-slate-900">
            {t.projects.allTitle} <span className="grad-text bg-gradient-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent font-semibold">{t.projects.allAccent}</span>
          </h1>
          <p className="mt-3 text-sm sm:text-[15px] leading-7 text-slate-600">{t.projects.allDesc}</p>
        </div>

        <div className="mt-8 rounded-[1.75rem] bg-white border border-slate-200 p-4 sm:p-5 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = selected === cat;
                const label = cat === "All" ? t.projects.allLabel : cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelected(cat)}
                    aria-pressed={active}
                    className={`rounded-full px-4 py-2 text-sm font-medium border transition ${active ? "bg-slate-900 text-white border-slate-900 shadow" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"}`}
                  >
                    {label} <span className={`ml-1 rounded-full px-1.5 py-0.5 text-xs ${active ? "bg-white/15 text-white" : "bg-slate-100 text-slate-600"}`}>{counts[cat] ?? 0}</span>
                  </button>
                );
              })}
            </div>

            <label className="relative w-full lg:w-[320px]">
              <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.projects.searchPlaceholder}
                className="w-full rounded-full border border-slate-200 bg-slate-50 ps-9 pe-4 py-2.5 text-sm placeholder:text-slate-400 focus:bg-white focus:border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-100"
              />
            </label>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
            <span className="inline-flex items-center gap-2"><LayoutGrid className="w-3.5 h-3.5" /> {t.projects.showing} {filtered.length} {t.projects.of} {projectsData.length}</span>
            {(selected !== "All" || query) && (
              <button
                type="button"
                onClick={() => { setSelected("All"); setQuery(""); }}
                className="rounded-full bg-slate-900 text-white px-3 py-1 text-xs font-medium hover:bg-black"
              >
                {t.projects.clear}
              </button>
            )}
          </div>
        </div>

        <motion.div layout className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-12 text-center rounded-[1.75rem] bg-white border border-dashed border-slate-300 p-10">
            <p className="text-sm font-semibold text-slate-700">{t.projects.noMatch}</p>
            <p className="text-sm text-slate-500 mt-1">{t.projects.noMatchSub}</p>
            <button type="button" onClick={() => { setSelected("All"); setQuery(""); }} className="mt-4 rounded-full bg-slate-900 text-white px-5 py-2 text-sm font-semibold">{t.projects.reset}</button>
          </div>
        )}

        <p className="mt-10 text-center text-xs text-slate-500">{t.projects.tip}</p>
      </div>
    </section>
  );
}
