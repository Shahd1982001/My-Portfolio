import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Sparkles, X, ExternalLink, Figma, Play } from "lucide-react";
import { Project } from "../data/projectsData";
import { ImageModal } from "./ImageModal";
import { useLanguage } from "../i18n/LanguageContext";
import { toEmbedUrl, isDirectVideoFile, platformName } from "../../lib/video";
import { translateText } from "../../lib/translate";

function SocialGlyph({ kind }: { kind: "facebook" | "instagram" | "tiktok" | "snapchat" }) {
  if (kind === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className="w-4 h-4 fill-current">
        <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
      </svg>
    );
  }
  if (kind === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
        <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5.2" />
        <circle cx="12" cy="12" r="4.1" />
        <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (kind === "snapchat") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className="w-4 h-4 fill-current">
        <path d="M12 2.2c2.8 0 4.6 2 4.7 4.8 0 .7-.1 1.4-.1 2 .5.2 1-.1 1.6-.1.7 0 1.3.4 1.3 1 0 .9-1.4 1.2-1.6 1.9-.2.6.8 1.7 1.6 2.1.6.3 1.6.5 1.6 1 0 .8-1.4 1-2.2 1.2-.4.1-.5.4-.6.8-.1.4-.3.9-.9.9-.5 0-1.1-.2-1.9-.2-1 0-1.5.3-2.2.9-.7.6-1.3 1-2.3 1s-1.6-.4-2.3-1c-.7-.6-1.2-.9-2.2-.9-.8 0-1.4.2-1.9.2-.6 0-.8-.5-.9-.9-.1-.4-.2-.7-.6-.8C4 15.9 2.6 15.7 2.6 15c0-.5 1-.7 1.6-1 .8-.4 1.8-1.5 1.6-2.1-.2-.7-1.6-1-1.6-1.9 0-.6.6-1 1.3-1 .6 0 1.1.3 1.6.1 0-.6-.1-1.3-.1-2C7.4 4.2 9.2 2.2 12 2.2Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="w-4 h-4 fill-current">
      <path d="M16.5 3c.3 2.1 1.6 3.5 3.7 3.7v2.6c-1.4 0-2.7-.4-3.8-1.2v6.2c0 3.4-2.5 5.7-5.6 5.7S5 17.7 5 14.7c0-2.9 2.2-5.2 5.2-5.2.3 0 .6 0 .9.1v2.7c-.3-.1-.6-.2-.9-.2-1.5 0-2.6 1.1-2.6 2.6 0 1.5 1.1 2.7 2.6 2.7s2.7-1.1 2.7-2.7V3h2.6Z" />
    </svg>
  );
}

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

  // فيقما/معاينة التصميم تظهر بس لمشاريع UI/UX
  const isUiUx = /ui\s*\/?\s*ux|واجه|تصميم واجهات/i.test(project.category || "");
  const embed = toEmbedUrl(project.videoLink);
  const directVideo = isDirectVideoFile(project.videoLink);
  const hasPreview = Boolean(main);
  // نص التفاصيل: لو في ترجمة مكتوبة يدوياً نستعملوها، وإلا نترجمو تلقائياً من الإنجليزي
  const manualDetail = lang === "ar" ? project.details?.ar : undefined;
  const [autoDetail, setAutoDetail] = useState("");
  useEffect(() => {
    let alive = true;
    const base = project.details?.en || project.description || "";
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
  }, [isOpen, lang, manualDetail, project.id, project.details?.en, project.description]);

  const baseText = project.details?.en || project.description || "";
  const detailLang = manualDetail || (lang === "en" ? baseText : autoDetail || baseText);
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

                      {isUiUx && (
                        <p className="mt-3 rounded-xl bg-white border border-purple-100 p-3 text-xs leading-5 text-slate-600">
                          {t.modal.quickPreview}
                        </p>
                      )}
                    </div>
                  ) : !embed ? (
                    <div className="p-8 text-center text-sm text-slate-500">Preview coming soon.</div>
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
                    <p className="text-sm leading-6 text-slate-700" dir={detailDir}>{detailLang || project.description}</p>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2">
                    {project.websiteLink && (
                      <a href={project.websiteLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 text-white px-4 py-3 text-sm font-semibold hover:bg-black">
                        <ExternalLink className="w-4 h-4" /> {t.modal.visitWebsite}
                      </a>
                    )}
                    {project.designFileLink && isUiUx && (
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
                    {project.facebookLink && (
                      <a href={project.facebookLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1877F2] text-white px-4 py-3 text-sm font-semibold hover:opacity-95">
                        <SocialGlyph kind="facebook" /> Facebook
                      </a>
                    )}
                    {project.instagramLink && (
                      <a href={project.instagramLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white px-4 py-3 text-sm font-semibold hover:opacity-95">
                        <SocialGlyph kind="instagram" /> Instagram
                      </a>
                    )}
                    {project.snapchatLink && (
                      <a href={project.snapchatLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFFC00] text-black px-4 py-3 text-sm font-semibold hover:opacity-95">
                        <SocialGlyph kind="snapchat" /> Snapchat
                      </a>
                    )}
                    {project.tiktokLink && (
                      <a href={project.tiktokLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-black text-white px-4 py-3 text-sm font-semibold hover:bg-slate-800">
                        <SocialGlyph kind="tiktok" /> TikTok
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
