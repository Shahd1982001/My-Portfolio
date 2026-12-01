import { motion } from "motion/react";
import { useState } from "react";
import { GraduationCap, Palette, Code2, ArrowUpRight, MapPin, Languages, Award, ChevronDown, Target } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

export function About() {
  const { t, dir } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const common: any = (t as any).common ?? {};
  const more = common.showMore ?? "Show more";
  const less = common.showLess ?? "Show less";
  const isRTL = dir === "rtl";

  return (
    <section id="about" className="py-16 sm:py-20 px-6 sm:px-8 bg-white relative overflow-hidden">
      <div aria-hidden className="absolute top-10 left-10 w-64 h-64 bg-purple-100/40 rounded-full blur-3xl pointer-events-none" />
      <div aria-hidden className="absolute bottom-10 right-10 w-72 h-72 bg-lavender-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 border border-purple-100 px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-purple-700 uppercase">
              {t.about.label}
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-slate-900">
              {t.about.title} <span className="grad-text bg-gradient-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent font-semibold">{t.about.titleAccent}</span>
            </h2>
            <p className="text-[15px] leading-7 text-slate-600" dangerouslySetInnerHTML={{ __html: t.about.desc }} />
          </motion.div>
        </div>

        <div className="mt-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-[2rem] bg-gradient-to-br from-purple-50 to-lavender-50 border border-purple-100 p-6 sm:p-8"
          >
            <div className="flex flex-wrap gap-2 mb-5">
              {t.about.badges.map((label: string, idx: number) => {
                const Icons = [GraduationCap, Award, MapPin, Languages];
                const Icon = Icons[idx % Icons.length];
                return (
                  <span key={label} className="inline-flex items-center gap-1.5 rounded-full bg-white border border-purple-100 px-3 py-1.5 text-xs font-medium text-slate-700">
                    <Icon className="w-3.5 h-3.5 text-purple-600" /> {label}
                  </span>
                );
              })}
            </div>

            <div className={expanded ? "" : "line-clamp-3"}>
              <p className="text-[14px] leading-7 text-slate-700">{t.about.p1}</p>
              {expanded && <p className="mt-3 text-[14px] leading-7 text-slate-600">{t.about.p2}</p>}
            </div>

            {!expanded && <p className="mt-2 text-xs text-slate-500 line-clamp-1">{t.about.p2.slice(0, 70)}…</p>}

            {expanded && (
              <div className="mt-6 grid sm:grid-cols-3 gap-3">
                {t.about.cards.map((card: any) => {
                  const icons = [Palette, Code2, Award];
                  const Icon = icons[t.about.cards.indexOf(card) % icons.length];
                  return (
                    <div key={card.title} className="rounded-2xl bg-white border border-purple-100 p-4">
                      <Icon className="w-5 h-5 text-purple-600" />
                      <p className="mt-2 text-sm font-semibold text-slate-900">{card.title}</p>
                      <p className="text-xs leading-5 text-slate-600 mt-1">{card.desc}</p>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-3 relative z-10">
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="inline-flex items-center gap-2 rounded-full bg-white border border-purple-200 px-5 py-2.5 text-sm font-semibold text-purple-700 hover:bg-purple-50 transition cursor-pointer relative z-10"
              >
                {expanded ? less : more} <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
              </button>
              {expanded && (
                <>
                  <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-slate-900 text-white px-5 py-2.5 text-sm font-semibold hover:bg-black transition">
                    {t.about.ctaProjects} <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a href="/Shahd-Albasha-CV.pdf" download className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition">
                    {t.about.ctaCV}
                  </a>
                </>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="grid gap-4 content-start"
          >
            <div className="rounded-[2rem] bg-slate-900 text-white p-6 sm:p-7">
              <p className="text-sm text-white/70">{t.about.glance}</p>
              <div className="mt-3 grid grid-cols-3 divide-x divide-white/10">
                {t.about.glanceItems.map((s: any) => (
                  <div key={s.v} className="px-3 first:pl-0">
                    <p className="text-xl font-bold">{s.k}</p>
                    <p className="text-xs text-white/60">{s.v}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {(expanded ? t.about.stack : t.about.stack.slice(0, 3)).map((tag: string) => (
                  <span key={tag} className="rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-medium">{tag}</span>
                ))}
              </div>
              <p className="mt-3 text-xs text-white/50">{t.about.stackNote}</p>
            </div>

            {/* تركيزي — Focus card — polished, RTL-aware */}
            <div className="rounded-[2rem] bg-white border border-purple-100 p-6 sm:p-6 shadow-sm hover:shadow-md hover:border-purple-200 transition-all">
              <div className={`flex items-center gap-2.5 ${isRTL ? "flex-row-reverse" : ""}`}>
                <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-purple-50 to-violet-50 border border-purple-100 text-purple-600 shrink-0">
                  <Target className="w-4 h-4" />
                </span>
                <p className={`text-sm font-bold tracking-wide text-slate-900 ${isRTL ? "text-right" : "text-left"}`}>{t.about.valuesTitle}</p>
              </div>

              <ul className="mt-4 space-y-3">
                {(expanded ? t.about.values : t.about.values.slice(0, 2)).map((v: string) => (
                  <li
                    key={v}
                    className={`flex items-start gap-2.5 text-[14px] leading-6 text-slate-700 ${isRTL ? "flex-row-reverse text-right" : "text-left"}`}
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-600 to-violet-400 shrink-0" />
                    <span className="flex-1">{v}</span>
                  </li>
                ))}
              </ul>

              {/* hint when collapsed — clickable */}
              {!expanded && t.about.values.length > 2 && (
                <button
                  type="button"
                  onClick={() => setExpanded(true)}
                  className={`mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-purple-600 hover:text-purple-700 hover:underline underline-offset-4 transition cursor-pointer ${isRTL ? "flex-row-reverse" : ""}`}
                >
                  +{t.about.values.length - 2} {isRTL ? "المزيد" : "more"} • {more} <ChevronDown className="w-3.5 h-3.5" />
                </button>
              )}
              {expanded && (
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className={`mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-purple-700 transition cursor-pointer ${isRTL ? "flex-row-reverse" : ""}`}
                >
                  {less} <ChevronDown className="w-3.5 h-3.5 rotate-180" />
                </button>
              )}

              {expanded && (
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <p className={`text-xs leading-5 text-slate-500 ${isRTL ? "text-right" : "text-left"}`}>{t.about.hiring}</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
