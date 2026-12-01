import { motion } from "motion/react";
import { ArrowUpRight, Sparkles, MapPin, Download, Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

interface HeroProps {
  onViewWork?: () => void;
}

export function Hero({ onViewWork }: HeroProps) {
  const { t } = useLanguage();
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center overflow-hidden bg-gradient-to-br from-[#fdf7ff] via-[#f5efff] to-[#ede9ff] pt-20"
      aria-labelledby="hero-title"
    >
      <div aria-hidden className="absolute -top-20 -right-20 w-[520px] h-[520px] bg-purple-200/25 rounded-full blur-3xl" />
      <div aria-hidden className="absolute -bottom-24 -left-20 w-[560px] h-[560px] bg-fuchsia-200/20 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        aria-hidden
        className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:flex w-[480px] h-[560px] bg-gradient-to-b from-white/55 to-purple-100/45 rounded-l-[3.5rem] backdrop-blur-xl border-y border-l border-white/60 shadow-[0_20px_60px_rgba(124,58,237,0.12)] items-end justify-center p-8"
      >
        <div className="w-full rounded-[2rem] bg-white/80 border border-white p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold tracking-[0.14em] text-purple-600 uppercase">{t.hero.featuredLabel}</p>
            <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-medium">{t.hero.featuredSub}</span>
          </div>
          <div className="mt-3 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full w-[72%] bg-gradient-to-r from-purple-500 to-fuchsia-400 rounded-full" />
          </div>
          <div className="mt-4 flex gap-3">
            <div className="flex-1 rounded-2xl bg-gradient-to-br from-slate-900 to-purple-700 h-20" />
            <div className="flex-1 rounded-2xl bg-gradient-to-br from-fuchsia-400 to-violet-500 h-20" />
          </div>
          <p className="mt-3 text-xs text-slate-500">{t.hero.featuredNote}</p>
        </div>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-8 py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-[1.05fr_0.9fr] gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-purple-200/70 px-3 py-1.5 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-xs font-medium text-slate-700">{t.hero.badge}</span>
            <span className="hidden sm:inline-flex items-center gap-1 text-xs text-slate-500 ml-1"><MapPin className="w-3 h-3" /> Tripoli</span>
          </div>

          <div className="space-y-3">
            <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.14em] text-purple-600 uppercase">
              <Sparkles className="w-4 h-4" /> {t.hero.subtitle}
            </p>
            <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-[50px] font-bold leading-[0.95] tracking-tight text-slate-900">
              <span className="block font-light text-slate-500 text-2xl sm:text-3xl mb-2">{t.hero.hello}</span>
              <span className="block">{t.hero.name}</span>
              <span className="block mt-2 bg-gradient-to-r from-purple-600 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent text-[26px] sm:text-[30px] leading-tight">
                {t.hero.line1}
              </span>
              <span className="block font-light italic text-purple-400 text-[24px] sm:text-[28px]">{t.hero.line2}</span>
            </h1>
            <p className="text-[15px] leading-7 text-slate-600 max-w-[58ch]">{t.hero.desc}</p>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={onViewWork}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 hover:bg-black transition"
            >
              {t.hero.ctaWork} <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="/Shahd-Albasha-CV.pdf"
              download="Shahd-Albasha-CV.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 border border-slate-200 hover:bg-slate-50 transition"
            >
              <Download className="w-4 h-4" /> {t.hero.ctaCV}
            </a>
            <a
              href="mailto:shahedal691@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-purple-700 transition"
            >
              <Mail className="w-4 h-4" /> {t.hero.ctaHello}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-sm">
            <a href="/Shahd-Albasha-CV.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-purple-700 underline underline-offset-4">
              {t.hero.viewCV}
            </a>
            <span className="hidden sm:block w-px h-4 bg-slate-200" />
            <span className="inline-flex items-center gap-2 text-slate-600 text-xs">
              <Github className="w-4 h-4" />
              <a href="https://github.com/Shahd1982001" target="_blank" rel="noopener noreferrer" className="hover:text-purple-700 underline decoration-slate-300 underline-offset-4">GitHub</a>
              <span className="text-slate-300">•</span>
              <Linkedin className="w-4 h-4 text-[#0a66c2]" />
              <a href="https://www.linkedin.com/in/shahd-albasha-6141b9397/" target="_blank" rel="noopener noreferrer" className="hover:text-purple-700 underline decoration-slate-300 underline-offset-4">LinkedIn</a>
            </span>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {t.hero.tools.map((k: string) => (
              <span key={k} className="rounded-full bg-purple-50 border border-purple-100 px-3 py-1 text-xs font-medium text-purple-700">{k}</span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="lg:hidden"
        >
          <div className="rounded-[2rem] bg-white border border-purple-100 shadow-xl p-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 h-24" />
              <div className="rounded-2xl bg-gradient-to-br from-fuchsia-500 to-purple-500 h-24" />
              <div className="rounded-2xl bg-slate-900 h-24 grid place-items-center text-white text-xs font-semibold text-center p-2">8 projects</div>
            </div>
          </div>
        </motion.div>
      </div>

      <div aria-hidden className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
}
