import { motion } from "motion/react";
import { GraduationCap, Palette, Code2, HeartHandshake, ArrowUpRight, MapPin, Languages } from "lucide-react";

export function About() {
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
              About Me
            </span>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-slate-900">
              Designing <span className="bg-gradient-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent font-semibold">calm</span>, human products
            </h2>
            <p className="text-[15px] sm:text-base leading-7 text-slate-600">
              I'm <span className="font-semibold text-slate-900">Shahd Albasha</span> — IT graduate from Libya, focused on UI/UX & frontend. I love turning complex flows into simple, joyful taps. My process: research → wireframe → design system → prototype → build. I work in Figma, Photoshop, Flutter, and modern web (HTML/CSS/JS).
            </p>
          </motion.div>
        </div>

        <div className="mt-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
          {/* Main card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-[2rem] bg-gradient-to-br from-purple-50 to-lavender-50 border border-purple-100 p-6 sm:p-8"
          >
            <div className="flex flex-wrap gap-2 mb-5">
              {[
                { icon: GraduationCap, label: "IT Graduate" },
                { icon: MapPin, label: "Libya — Remote" },
                { icon: Languages, label: "Arabic • English" },
              ].map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-1.5 rounded-full bg-white border border-purple-100 px-3 py-1.5 text-xs font-medium text-slate-700">
                  <Icon className="w-3.5 h-3.5 text-purple-600" /> {label}
                </span>
              ))}
            </div>

            <p className="text-[15px] leading-7 text-slate-700">
              I blend visual storytelling with systematic thinking. Whether it's a habit-tracker, a crypto wallet, or a cultural archive like <span className="font-semibold">LMAPI</span>, I aim for clarity, accessibility, and delight — with careful spacing, motion, and content in both Arabic and English.
            </p>

            <div className="mt-6 grid sm:grid-cols-3 gap-3">
              {[
                { icon: Palette, title: "Design", desc: "Figma, Design Systems, Prototyping" },
                { icon: Code2, title: "Build", desc: "Flutter, HTML/CSS/JS, Firebase" },
                { icon: HeartHandshake, title: "Collab", desc: "Clear comms, fast iterations" },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="rounded-2xl bg-white border border-purple-100 p-4">
                  <Icon className="w-5 h-5 text-purple-600" />
                  <p className="mt-2 text-sm font-semibold text-slate-900">{title}</p>
                  <p className="text-xs leading-5 text-slate-600 mt-1">{desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-slate-900 text-white px-5 py-2.5 text-sm font-semibold hover:bg-black transition">
                Explore projects <ArrowUpRight className="w-4 h-4" />
              </a>
              <a href="mailto:shahedal691@gmail.com" className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition">
                Let's talk
              </a>
            </div>
          </motion.div>

          {/* Stats / highlights */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="grid gap-4"
          >
            <div className="rounded-[2rem] bg-slate-900 text-white p-6 sm:p-7">
              <p className="text-sm text-white/70">At a glance</p>
              <div className="mt-3 grid grid-cols-3 divide-x divide-white/10">
                {[
                  { k: "8+", v: "Projects" },
                  { k: "4", v: "Categories" },
                  { k: "2", v: "Languages" },
                ].map((s) => (
                  <div key={s.v} className="px-3 first:pl-0">
                    <p className="text-2xl font-bold">{s.k}</p>
                    <p className="text-xs text-white/60">{s.v}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Figma", "Photoshop", "Flutter", "Firebase", "VS Code"].map((t) => (
                  <span key={t} className="rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-medium">{t}</span>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-white border border-purple-100 p-6">
              <p className="text-sm font-semibold text-slate-900">What I value</p>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                <li className="flex gap-2"><span className="mt-1 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" /> Clarity over decoration — every pixel has purpose</li>
                <li className="flex gap-2"><span className="mt-1 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" /> Accessibility & bilingual content done right</li>
                <li className="flex gap-2"><span className="mt-1 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" /> Fast feedback loops & measurable outcomes</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
