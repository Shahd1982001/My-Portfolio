import { motion } from "motion/react";
import { Briefcase, GraduationCap, Sparkles, Calendar, ArrowUpRight } from "lucide-react";

export function Experience() {
  const items = [
    {
      year: "2024 — Present",
      title: "Freelance UI/UX & Frontend",
      org: "Independent — Libya (Remote)",
      desc: "Designing & shipping mobile-first products: habit-tracking, AI identification, fintech, and cultural archives. End-to-end: research, design system, prototype, dev handoff and front-end build.",
      tags: ["Figma", "Flutter", "Design Systems"],
      icon: Briefcase,
    },
    {
      year: "2022 — 2024",
      title: "IT Graduate — Focus on App Development",
      org: "University",
      desc: "Built a foundation in software engineering, databases and mobile development. Deepened skills in Flutter, Firebase, and human-centered design.",
      tags: ["Mobile Apps", "Firebase", "HCI"],
      icon: GraduationCap,
    },
    {
      year: "Ongoing",
      title: "Continuous learning",
      org: "Figma Community, Flutter, Frontend",
      desc: "Weekly practice: new Figma features, motion, accessibility, and performance. Sharing explorations on Behance & GitHub.",
      tags: ["Accessibility", "Motion", "a11y"],
      icon: Sparkles,
    },
  ];

  return (
    <section id="experience" className="py-16 sm:py-24 px-6 sm:px-8 bg-gradient-to-b from-white to-purple-50/30 relative overflow-hidden">
      <div aria-hidden className="absolute top-10 left-10 w-72 h-72 bg-purple-200/15 rounded-full blur-3xl" />
      <div className="max-w-6xl mx-auto relative">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 border border-purple-100 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-purple-700 uppercase">
            <Calendar className="w-3.5 h-3.5" /> Experience
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-light tracking-tight text-slate-900">
            A path from <span className="bg-gradient-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent font-semibold">code to craft</span>
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] leading-7 text-slate-600">
            I started with code, fell in love with design systems, and now bridge both. Here's the journey so far.
          </p>
        </div>

        <div className="mt-10 relative">
          {/* line */}
          <div aria-hidden className="absolute left-4 sm:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-purple-200 via-purple-200 to-transparent hidden sm:block" />

          <div className="grid gap-6">
            {items.map((it, idx) => (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="relative rounded-[1.75rem] bg-white border border-purple-100 shadow-sm hover:shadow-md transition p-6 sm:p-7 sm:pl-10"
              >
                <div className="absolute left-3 sm:left-4 top-7 w-3 h-3 rounded-full bg-purple-600 ring-4 ring-purple-100 hidden sm:grid place-items-center" />
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex gap-3">
                    <span className="hidden sm:grid place-items-center w-10 h-10 rounded-2xl bg-purple-50 border border-purple-100 text-purple-700">
                      <it.icon className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-[0.12em] text-purple-600 uppercase">{it.year}</p>
                      <h3 className="text-lg font-semibold text-slate-900 mt-1">{it.title}</h3>
                      <p className="text-sm text-slate-500">{it.org}</p>
                    </div>
                  </div>
                  <a href="#projects" className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-purple-700 hover:underline">
                    See work <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-600 max-w-[70ch]">{it.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {it.tags.map((t) => (
                    <span key={t} className="rounded-full bg-slate-900 text-white px-3 py-1 text-xs font-medium">{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
