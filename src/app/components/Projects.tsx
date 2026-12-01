import { motion } from "motion/react";
import { Sparkles, ArrowUpRight, LayoutGrid } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { useProjects } from "../hooks/useProjects";
import { ProjectCard } from "./ProjectCard";

interface ProjectsProps {
  onViewMore: () => void;
}

export function Projects({ onViewMore }: ProjectsProps) {
  const { t } = useLanguage();
  const { projects, categories } = useProjects();
  const featured = projects.slice(0, 4);

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 px-6 sm:px-8 bg-gradient-to-b from-white via-purple-50/25 to-[#fbf7ff] relative overflow-hidden"
      aria-labelledby="projects-title"
    >
      <div aria-hidden className="absolute top-24 right-10 w-72 h-72 bg-purple-200/20 rounded-full blur-3xl pointer-events-none" />
      <div aria-hidden className="absolute bottom-40 left-10 w-96 h-96 bg-lavender-200/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center space-y-4"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 border border-purple-100 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-purple-700 uppercase">
            <Sparkles className="w-4 h-4" /> {t.projects.label}
          </span>
          <h2 id="projects-title" className="text-3xl sm:text-5xl font-light tracking-tight text-slate-900">
            {t.projects.title} <span className="grad-text bg-gradient-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent font-semibold">{t.projects.titleAccent}</span>
          </h2>
          <p className="text-sm sm:text-[15px] leading-7 text-slate-600">{t.projects.desc}</p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {/* ديناميكي: أي كاتالوج جديد ينضاف يطلع هنا تلقائيا */}
            {categories.map((c: string) => (
              <span key={c} className="rounded-full bg-white border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600">{c}</span>
            ))}
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {featured.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onViewMore}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 hover:bg-black transition cursor-pointer"
          >
            <LayoutGrid className="w-4 h-4" /> {t.projects.viewAll} {projects.length} {t.projects.projectsWord} <ArrowUpRight className="w-4 h-4" />
          </button>
          <p className="text-xs text-slate-500">{t.projects.filterHint}</p>
        </div>
      </div>

      <svg aria-hidden className="absolute bottom-0 left-0 w-full h-16 opacity-[0.06]" viewBox="0 0 1200 100" preserveAspectRatio="none">
        <path d="M0,60 Q300,90 600,60 T1200,60 L1200,100 L0,100 Z" fill="#7c3aed" />
      </svg>
    </section>
  );
}
