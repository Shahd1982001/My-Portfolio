import { motion } from "motion/react";
import { ArrowUpRight, Sparkles, MapPin, CheckCircle2, Github, Linkedin, Mail } from "lucide-react";

interface HeroProps {
  onViewWork?: () => void;
}

export function Hero({ onViewWork }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center overflow-hidden bg-gradient-to-br from-[#fdf7ff] via-[#f5efff] to-[#ede9ff] pt-20"
      aria-labelledby="hero-title"
    >
      {/* Decorative blobs */}
      <div aria-hidden className="absolute -top-20 -right-20 w-[520px] h-[520px] bg-purple-200/25 rounded-full blur-3xl" />
      <div aria-hidden className="absolute -bottom-24 -left-20 w-[560px] h-[560px] bg-fuchsia-200/20 rounded-full blur-3xl" />
      <div aria-hidden className="absolute top-[18%] right-[8%] w-72 h-72 bg-violet-200/20 rounded-full blur-2xl hidden lg:block" />

      {/* Glass arch — refined */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        aria-hidden
        className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:flex w-[480px] h-[560px] bg-gradient-to-b from-white/55 to-purple-100/45 rounded-l-[3.5rem] backdrop-blur-xl border-y border-l border-white/60 shadow-[0_20px_60px_rgba(124,58,237,0.12)] items-end justify-center p-8"
      >
        <div className="w-full rounded-[2rem] bg-white/80 border border-white p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold tracking-[0.14em] text-purple-600 uppercase">Featured — Neo Wallet</p>
            <span className="inline-flex items-center gap-1 text-xs text-emerald-600 font-medium"><CheckCircle2 className="w-3.5 h-3.5" /> Live in Figma</span>
          </div>
          <div className="mt-3 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full w-[72%] bg-gradient-to-r from-purple-500 to-fuchsia-400 rounded-full" />
          </div>
          <div className="mt-4 flex gap-3">
            <div className="flex-1 rounded-2xl bg-gradient-to-br from-slate-900 to-purple-700 h-20" />
            <div className="flex-1 rounded-2xl bg-gradient-to-br from-fuchsia-400 to-violet-500 h-20" />
          </div>
        </div>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-8 py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-[1.05fr_0.9fr] gap-10 items-center">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-6"
        >
          {/* Availability pill */}
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-purple-200/70 px-3 py-1.5 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-xs font-medium text-slate-700">Available for new projects — Jun 2025</span>
            <span className="hidden sm:inline-flex items-center gap-1 text-xs text-slate-500 ml-1"><MapPin className="w-3 h-3" /> Libya • Remote</span>
          </div>

          <div className="space-y-3">
            <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.14em] text-purple-600 uppercase">
              <Sparkles className="w-4 h-4" /> UI/UX Designer & Frontend Developer
            </p>
            <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[0.95] tracking-tight text-slate-900">
              <span className="block font-light text-slate-500 text-2xl sm:text-3xl mb-2">Hello, I'm</span>
              <span className="block">Shahd Albasha</span>
              <span className="block mt-2 bg-gradient-to-r from-purple-600 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                Product-minded
              </span>
              <span className="block font-light italic text-purple-400">creative.</span>
            </h1>
            <p className="text-[17px] leading-7 text-slate-600 max-w-[56ch]">
              IT graduate who blends <span className="font-semibold text-slate-900">visual artistry with clean code</span>. I design intuitive mobile & web experiences in Figma — and build them with Flutter & modern frontend. 8+ case studies, bilingual (EN/AR).
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={onViewWork}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 hover:bg-black transition"
            >
              View my work <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="mailto:shahedal691@gmail.com?subject=Hi%20Shahd%20—%20project%20inquiry&body=Hi%20Shahd%2C%0A%0AI%20saw%20your%20portfolio%20and%20would%20love%20to%20discuss%20..."
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 border border-slate-200 hover:bg-slate-50 transition"
            >
              <Mail className="w-4 h-4" /> Contact me
            </a>
            <a
              href="https://github.com/Shahd1982001"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3.5 text-sm font-medium text-slate-700 border border-slate-200 hover:bg-slate-50"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
          </div>

          {/* Social proof / stats */}
          <div className="flex flex-wrap items-center gap-6 pt-4 text-sm">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-400 border-2 border-white grid place-items-center text-white text-xs font-bold">F</span>
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 border-2 border-white grid place-items-center text-white text-xs font-bold">Ps</span>
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-emerald-400 border-2 border-white grid place-items-center text-white text-xs font-bold">Fl</span>
              </div>
              <div className="leading-tight">
                <p className="font-semibold text-slate-900">8+ shipped concepts</p>
                <p className="text-slate-500 text-xs">UI/UX • Web • Apps</p>
              </div>
            </div>
            <div className="h-8 w-px bg-slate-200 hidden sm:block" />
            <div className="flex items-center gap-2 text-slate-600">
              <Linkedin className="w-4 h-4 text-[#0a66c2]" />
              <a href="https://www.linkedin.com/in/shahd-albasha-6141b9397/" target="_blank" rel="noopener noreferrer" className="underline decoration-slate-300 underline-offset-4 hover:text-purple-700">LinkedIn</a>
              <span className="mx-2 text-slate-300">•</span>
              <a href="https://www.behance.net/shoshohes" target="_blank" rel="noopener noreferrer" className="underline decoration-slate-300 underline-offset-4 hover:text-purple-700">Behance</a>
            </div>
          </div>

          {/* Quick trust bar */}
          <div className="flex flex-wrap gap-2 pt-2">
            {["Figma Auto-Layout", "Design Systems", "Flutter Front-end", "Responsive Web", "Arabic + English"].map((k) => (
              <span key={k} className="rounded-full bg-purple-50 border border-purple-100 px-3 py-1 text-xs font-medium text-purple-700">{k}</span>
            ))}
          </div>
        </motion.div>

        {/* Right visual — stacked cards (mobile visible alternative to arch) */}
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
              <div className="rounded-2xl bg-slate-900 h-24 grid place-items-center text-white text-xs font-semibold">8+ Projects</div>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-slate-600">
              <span>Trusted for calm, usable interfaces</span>
              <span className="font-medium text-purple-700">Explore ↓</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div aria-hidden className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
}
