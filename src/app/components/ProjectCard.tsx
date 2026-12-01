import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Image as ImageIcon, ExternalLink, Play } from "lucide-react";
import { Project } from "../data/projectsData";
import { ProjectDetailsModal } from "./ProjectDetailsModal";
import { useLanguage } from "../i18n/LanguageContext";
import { youtubeThumb } from "../../lib/video";
import { translateText } from "../../lib/translate";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [open, setOpen] = useState(false);
  const cover = project.imageSrc ?? project.gallery?.[0] ?? youtubeThumb(project.videoLink);
  const { t, lang } = useLanguage();
  const [desc, setDesc] = useState(project.description);

  // وصف الكرت يترجم تلقائياً حسب لغة الزائر (مع كاش)
  useEffect(() => {
    let alive = true;
    setDesc(project.description);
    if (lang === "en") return;
    translateText(project.description, lang).then((txt) => {
      if (alive && txt) setDesc(txt);
    });
    return () => {
      alive = false;
    };
  }, [lang, project.description]);

  return (
    <>
      <ProjectDetailsModal isOpen={open} project={project} onClose={() => setOpen(false)} />

      <motion.article
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.06 }}
        onClick={() => setOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setOpen(true)}
        aria-label={`Open details for ${project.title}`}
        className="group relative overflow-hidden rounded-[2rem] bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:border-purple-200 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
      >
        <div className={`h-1.5 w-full bg-gradient-to-r ${project.gradient} opacity-90`} />

        {cover ? (
          <div className="relative overflow-hidden bg-slate-100">
            <img
              src={cover}
              alt={project.imageAlt ?? `${project.title} cover`}
              loading="lazy"
              decoding="async"
              className="h-56 sm:h-[15rem] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
            <span className="absolute top-3 start-3 inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-xs font-semibold text-slate-700 shadow">
              <ImageIcon className="w-3.5 h-3.5" /> {project.category}
            </span>
            {project.websiteLink && (
              <span className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-600/95 px-2.5 py-1 text-[11px] font-bold tracking-wide text-white shadow">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> LIVE
              </span>
            )}
            <span className="absolute top-3 end-3 inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/90 backdrop-blur shadow opacity-0 group-hover:opacity-100 transition">
              <ArrowUpRight className="w-4 h-4 text-slate-700" />
            </span>
            {project.videoLink && (
              <span className="pointer-events-none absolute inset-0 grid place-items-center">
                <span className="grid place-items-center w-14 h-14 rounded-full bg-white/90 backdrop-blur shadow-lg group-hover:scale-110 transition">
                  <Play className="w-6 h-6 text-purple-700 fill-purple-700 translate-x-0.5" />
                </span>
              </span>
            )}
          </div>
        ) : (
          <div className={`h-40 bg-gradient-to-br ${project.gradient} grid place-items-center text-white`}>
            <span className="text-sm font-semibold tracking-wide uppercase opacity-90">{project.category}</span>
          </div>
        )}

        <div className="p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-xl font-semibold tracking-tight text-slate-900 group-hover:text-purple-700 transition">
              {project.title}
            </h3>
            {(project.websiteLink || project.designFileLink) && (
              <span className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                <ExternalLink className="w-3.5 h-3.5" /> {t.projectCard.details}
              </span>
            )}
          </div>

          <p className="mt-2 text-sm leading-6 text-slate-600 line-clamp-3" dir={lang === "ar" ? "rtl" : "ltr"}>{desc}</p>

          {project.tools?.length ? (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tools.map((tool) => (
                <span key={tool} className="inline-flex items-center rounded-full bg-slate-900 text-white px-2.5 py-1 text-xs font-medium">
                  {tool}
                </span>
              ))}
            </div>
          ) : null}

          <div className="mt-5 flex items-center justify-between">
            <span className="text-xs font-semibold text-purple-700 group-hover:underline underline-offset-4">
              {t.projectCard.viewCase}
            </span>
            <span className="h-1 w-12 bg-gradient-to-r from-purple-500 to-transparent rounded-full group-hover:w-16 transition-all" />
          </div>
        </div>
      </motion.article>
    </>
  );
}
