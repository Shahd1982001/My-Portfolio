import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Sparkles, X, ExternalLink, Figma, Play } from "lucide-react";
import { Project } from "../data/projectsData";
import { ImageModal } from "./ImageModal";
import { useLanguage } from "../i18n/LanguageContext";
import { toEmbedUrl, isDirectVideoFile, platformName } from "../../lib/video";
import { translateText } from "../../lib/translate";

interface Props {
  isOpen: boolean;
  project: Project;
  onClose: () => void;
}

export function ProjectDetailsModal({ isOpen, project, onClose }: Props) {
  const { t, lang } = useLanguage();
  const gallery = project.gallery ?? [];
  const main = project.imageSrc ?? gallery[0] ?? "";
  const all = Array.from(new Set([main, ...gallery].filter(Boolean)));
  const thumbs = all.filter((s) => s !== main);
  const [selected, setSelected] = useState(main);
  const [imageOpen, setImageOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const fn = () => setIsMobile(mq.matches);
    fn();
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);

  useEffect(() => {
    setSelected(main);
    setImageOpen(false);
  }, [main, project.id]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const openImage = (src: string) => {
    setSelected(src);
    setImageOpen(true);
  };

  const embed = toEmbedUrl(project.videoLink);
  const directVideo = isDirectVideoFile(project.videoLink);
  const hasPreview = Boolean(main);
  // نص التفاصيل: لو في ترجمة مكتوبة يدوياً نستعملوها، وإلا نترجمو تلقائياً من الإنجليزي
  const manualDetail = lang === "ar" ? project.details?.ar : undefined;
  const [autoDetail, setAutoDetail] = useState("");
  useEffect(() => {
    let alive = true;
    const base = project.details?.en || "";
    if (!isOpen || manualDetail || !base || lang === "en") {
      setAutoDetail("");
      return;
    }
    translateText(base, lang).then((t) => {
      if (alive) setAutoDetail(t);
    });
    return () => {
      alive = false;
    };
  }, [isOpen, lang, manualDetail, project.id, project.details?.en]);

  const detailLang = manualDetail || (lang === "en" ? project.details?.en : autoDetail || project.details?.en);
  const detailDir = lang === "ar" ? "rtl" : "ltr";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: imageOpen ? 0 : 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-white/85 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />

          <motion.div
            initial={isMobile ? { opacity: 0, y: 24 } : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: imageOpen ? 0 : 1, y: 0, scale: 1 }}
            exit={isMobile ? { opacity: 0, y: 16 } : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
            onClick={onClose}
            style={{ pointerEvents: imageOpen ? "none" : "auto" }}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} details`}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full bg-white border border-slate-200 shadow-2xl ${isMobile ? "max-w-[96%] rounded-[1.5rem] max-h-[92vh] overflow-y-auto" : "max-w-5xl rounded-[2rem] overflow-hidden max-h-[88vh] flex flex-col"}`}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-white/90 backdrop-blur border-b border-slate-100 px-4 sm:px-6 py-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                  <p className="text-xs font-semibold tracking-[0.14em] text-purple-700 uppercase truncate">{project.category}</p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close dialog"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white hover:bg-black"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className={`grid ${isMobile ? "grid-cols-1" : "lg:grid-cols-[1.15fr_0.95fr]"} gap-0 overflow-y-auto`}>
                <div className="bg-slate-50">
                  {embed && (
                    <div className="p-3 sm:p-4 pb-0">
                      <div className="relative aspect-video overflow-hidden rounded-[1.5rem] border border-slate-200 bg-black shadow-sm">
                        {directVideo ? (
                          <video src={project.videoLink} controls playsInline className="h-full w-full object-contain" />
                        ) : (
                          <iframe
                            src={embed}
                            title={`${project.title} video`}
                            className="absolute inset-0 h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                            allowFullScreen
                            loading="lazy"
                          />
                        )}
                      </div>
                    </div>
                  )}
                  {hasPreview ? (
                    <div className="p-3 sm:p-4">
                      <button
                        type="button"
                        onClick={() => openImage(main)}
                        className="group relative block w-full overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm"
                      >
                        <img
                          src={main}
                          alt={project.imageAlt ?? project.title}
                          loading="lazy"
                          className="w-full max-h-[340px] object-cover group-hover:scale-[1.02] transition duration-300"
                        />
                        <span className="absolute bottom-3 right-3 rounded-full bg-slate-900 text-white text-xs px-3 py-1.5 opacity-90">{t.modal.copyThis}</span>
                      </button>

                      {thumbs.length > 0 && (
                        <div className="mt-3 grid grid-cols-3 gap-2">
                          {thumbs.map((src, i) => (
                            <button
                              key={src + i}
                              type="button"
                              onClick={() => openImage(src)}
                              className="overflow-hidden rounded-xl border border-slate-200 bg-white hover:shadow-md transition"
                            >
                              <img src={src} alt={`${project.title} preview ${i + 1}`} loading="lazy" className="h-20 w-full object-cover" />
                            </button>
                          ))}
                        </div>
                      )}

                      <p className="mt-3 rounded-xl bg-white border border-purple-100 p-3 text-xs leading-5 text-slate-600">
                        {t.modal.quickPreview}
                      </p>
                    </div>
                  ) : !embed ? (
                    <div className="p-8 text-center text-sm text-slate-500">Preview coming soon — check Figma links.</div>
                  ) : null}
                </div>

                <div className="p-4 sm:p-6 space-y-4">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">{project.title}</h2>
                    {project.tools?.length ? (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {project.tools.map((tool) => (
                          <span key={tool} className="rounded-full bg-slate-900 text-white px-2.5 py-1 text-xs font-medium">{tool}</span>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  <div className="rounded-2xl bg-purple-50 border border-purple-100 p-4">
                    <p className="text-sm leading-6 text-slate-700">{project.description}</p>
                  </div>

                  {detailLang && (
                    <div className="rounded-2xl bg-white border border-slate-200 p-4">
                      <h3 className="text-xs font-semibold tracking-[0.14em] text-slate-500 uppercase">{t.modal.category}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-700" dir={detailDir}>{detailLang}</p>
                    </div>
                  )}

                  <div className="grid gap-2 sm:grid-cols-2">
                    {project.websiteLink && (
                      <a href={project.websiteLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 text-white px-4 py-3 text-sm font-semibold hover:bg-black">
                        <ExternalLink className="w-4 h-4" /> {t.modal.visitWebsite}
                      </a>
                    )}
                    {project.designFileLink && (
                      <a href={project.designFileLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50">
                        <Figma className="w-4 h-4" /> {t.modal.viewFigma}
                      </a>
                    )}
                    {project.videoLink && !embed && (
                      <a href={project.videoLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white px-4 py-3 text-sm font-semibold hover:opacity-95">
                        <Play className="w-4 h-4" /> شوف الفيديو{platformName(project.videoLink) ? ` على ${platformName(project.videoLink)}` : ""}
                      </a>
                    )}
                    {project.prototypeLink && (
                      <a href={project.prototypeLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-purple-600 text-white px-4 py-3 text-sm font-semibold hover:bg-purple-700">
                        <Sparkles className="w-4 h-4" /> {t.modal.livePreview}
                      </a>
                    )}
                  </div>

                  <p className="text-center text-xs text-slate-400">{t.modal.closeHint}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <ImageModal isOpen={imageOpen} imageSrc={selected} imageAlt={project.imageAlt ?? project.title} images={all} onClose={() => setImageOpen(false)} />
        </>
      )}
    </AnimatePresence>
  );
}
