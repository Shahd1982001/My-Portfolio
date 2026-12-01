import { motion } from "motion/react";
import { GraduationCap, Palette, Code2, ArrowUpRight, MapPin, Languages, Award } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

export function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="py-16 sm:py-24 px-6 sm:px-8 bg-white relative overflow-hidden">
      <div aria-hidden className="absolute top-10 left-10 w-64 h-64 bg-purple-100/40 rounded-full blur-3xl" />
      <div aria-hidden className="absolute bottom-10 right-10 w-72 h-72 bg-lavender-100/40 rounded-full blur-3xl" />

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
              {t.about.title} <span className="bg-gradient-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent font-semibold">{t.about.titleAccent}</span>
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

            <p className="text-[14px] leading-7 text-slate-700">{t.about.p1}</p>
            <p className="mt-3 text-[14px] leading-7 text-slate-600">{t.about.p2}</p>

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

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-slate-900 text-white px-5 py-2.5 text-sm font-semibold hover:bg-black transition">
                {t.about.ctaProjects} <ArrowUpRight className="w-4 h-4" />
              </a>
              <a href="/Shahd-Albasha-CV.pdf" download className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition">
                {t.about.ctaCV}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="grid gap-4"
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
              <div className="mt-5 flex flex-wrap gap-2">
                {t.about.stack.map((tag: string) => (
                  <span key={tag} className="rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-medium">{tag}</span>
                ))}
              </div>
              <p className="mt-4 text-xs text-white/50">{t.about.stackNote}</p>
            </div>

            <div className="rounded-[2rem] bg-white border border-purple-100 p-6">
              <p className="text-sm font-semibold text-slate-900">{t.about.valuesTitle}</p>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                {t.about.values.map((v: string) => (
                  <li key={v} className="flex gap-2"><span className="mt-1 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" /> {v}</li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-slate-500">{t.about.hiring}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
