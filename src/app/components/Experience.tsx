import { motion } from "motion/react";
import { useState } from "react";
import { Briefcase, GraduationCap, Award, Calendar, ArrowUpRight, ChevronDown } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

export function Experience() {
  const { t } = useLanguage();
  const icons = [GraduationCap, Briefcase, Award];
  const [expanded, setExpanded] = useState(false);
  const common: any = (t as any).common ?? {};
  const more = common.showMore ?? "Show more";
  const less = common.showLess ?? "Show less";

  const visibleItems = expanded ? t.experience.items : t.experience.items.slice(0, 1);

  return (
    <section id="experience" className="py-16 sm:py-20 px-6 sm:px-8 bg-gradient-to-b from-white to-purple-50/30 relative overflow-hidden">
      <div aria-hidden className="absolute top-10 left-10 w-72 h-72 bg-purple-200/15 rounded-full blur-3xl" />
      <div className="max-w-6xl mx-auto relative">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 border border-purple-100 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-purple-700 uppercase">
            <Calendar className="w-3.5 h-3.5" /> {t.experience.label}
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-light tracking-tight text-slate-900">
            {t.experience.title} <span className="grad-text bg-gradient-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent font-semibold">{t.experience.titleAccent}</span>
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] leading-7 text-slate-600">{t.experience.desc}</p>
        </div>

        <div className="mt-8 relative">
          <div aria-hidden className="absolute start-4 sm:start-6 top-2 bottom-2 w-px bg-gradient-to-b from-purple-200 via-purple-200 to-transparent hidden sm:block" />
          <div className="grid gap-6">
            {visibleItems.map((it: any, idx: number) => {
              const Icon = icons[idx % icons.length];
              return (
                <motion.div
                  key={it.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="relative rounded-[1.75rem] bg-white border border-purple-100 shadow-sm hover:shadow-md transition p-6 sm:p-7 sm:pl-10"
                >
                  <div className="absolute start-3 sm:start-4 top-7 w-3 h-3 rounded-full bg-purple-600 ring-4 ring-purple-100 hidden sm:block" />
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex gap-3">
                      <span className="hidden sm:grid place-items-center w-10 h-10 rounded-2xl bg-purple-50 border border-purple-100 text-purple-700 shrink-0">
                        <Icon className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold tracking-[0.12em] text-purple-600 uppercase">{it.year}</p>
                        <h3 className="text-[17px] font-semibold text-slate-900 mt-1">{it.title}</h3>
                        <p className="text-sm text-slate-500 mt-1 line-clamp-2">{it.org}</p>
                      </div>
                    </div>
                    <a href="/Shahd-Albasha-CV.pdf" target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-purple-700 hover:underline">
                      {t.experience.seeCV} <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-700 line-clamp-2">{it.desc}</p>
                  <p className="mt-1 text-xs leading-6 text-slate-500">{it.extra}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {it.tags.map((tag: string) => (
                      <span key={tag} className="rounded-full bg-slate-900 text-white px-3 py-1 text-xs font-medium">{tag}</span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Expand toggle to keep page short */}
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full bg-white border border-purple-200 px-6 py-2.5 text-sm font-semibold text-purple-700 hover:bg-purple-50 transition"
            >
              {expanded ? less : more} ({expanded ? t.experience.items.length : `${t.experience.items.length - 1} more`})
              <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
            </button>
          </div>

          <p className="mt-4 text-center text-xs text-slate-500">{t.experience.footer} — <a href="/Shahd-Albasha-CV.pdf" className="underline hover:text-purple-700">PDF</a></p>
        </div>
      </div>
    </section>
  );
}
