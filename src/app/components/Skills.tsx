import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Palette, Code2, Globe, Filter, ChevronDown, Star } from "lucide-react";

type Skill = {
  name: string;
  category: "Design" | "Development" | "Web";
  level: "Advanced" | "Intermediate" | "Expert";
  icon: string;
  desc: string;
  color: string;
};

const skills: Skill[] = [
  { name: "Figma", category: "Design", level: "Expert", icon: "🎨", desc: "Auto-Layout, Components, Prototyping", color: "from-violet-500 to-fuchsia-500" },
  { name: "Photoshop", category: "Design", level: "Advanced", icon: "🖼️", desc: "Retouch, compositing, exports", color: "from-blue-500 to-cyan-500" },
  { name: "Canva", category: "Design", level: "Advanced", icon: "✏️", desc: "Rapid brand assets", color: "from-cyan-500 to-teal-500" },
  { name: "Flutter", category: "Development", level: "Advanced", icon: "📱", desc: "Cross-platform apps", color: "from-sky-500 to-blue-600" },
  { name: "Firebase", category: "Development", level: "Intermediate", icon: "🔥", desc: "Auth, Firestore, Hosting", color: "from-orange-400 to-red-500" },
  { name: "VS Code", category: "Development", level: "Expert", icon: "💻", desc: "Productive workflow", color: "from-emerald-500 to-teal-600" },
  { name: "HTML", category: "Web", level: "Expert", icon: "🧩", desc: "Semantic, a11y-first", color: "from-orange-400 to-amber-400" },
  { name: "CSS", category: "Web", level: "Advanced", icon: "🎯", desc: "Modern layout, animations", color: "from-indigo-400 to-violet-500" },
  { name: "JavaScript", category: "Web", level: "Intermediate", icon: "⚡", desc: "ESNext, interactivity", color: "from-yellow-400 to-amber-500" },
];

const categories = ["All", "Design", "Development", "Web"] as const;
type CategoryFilter = typeof categories[number];

const categoryIcon: Record<CategoryFilter, typeof Palette> = {
  All: Filter,
  Design: Palette,
  Development: Code2,
  Web: Globe,
};

export function Skills() {
  const [selected, setSelected] = useState<CategoryFilter>("All");
  const [showAll, setShowAll] = useState(false);

  const featured = useMemo(() => {
    // Deterministic featured set — one per category
    return [
      skills.find((s) => s.category === "Design")!,
      skills.find((s) => s.category === "Development")!,
      skills.find((s) => s.category === "Web")!,
    ].filter(Boolean);
  }, []);

  const filtered = useMemo(() => {
    if (selected !== "All") return skills.filter((s) => s.category === selected);
    return showAll ? skills : featured;
  }, [selected, showAll, featured]);

  return (
    <section id="skills" className="py-16 sm:py-20 px-6 sm:px-8 bg-gradient-to-b from-white to-purple-50/20 relative overflow-hidden">
      <div aria-hidden className="absolute top-10 left-20 w-64 h-64 bg-purple-200/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 border border-purple-100 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-purple-700 uppercase">
            <Sparkles className="w-3.5 h-3.5" /> Skills & Tools
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-light tracking-tight text-slate-900">
            Tools I <span className="bg-gradient-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent font-semibold">master</span>
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            A focused stack for designing calm interfaces and shipping them fast — from Figma to Flutter & web.
          </p>
        </div>

        {/* Filters */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {categories.map((cat) => {
            const Icon = categoryIcon[cat];
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 sm:px-5 py-2 text-sm font-medium border transition ${
                  active ? "bg-slate-900 text-white border-slate-900 shadow" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
              >
                <Icon className="w-4 h-4" /> {cat}
              </button>
            );
          })}
          {selected === "All" && (
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-purple-200 px-5 py-2 text-sm font-medium text-purple-700 hover:bg-purple-50"
            >
              {showAll ? "Show Featured" : `View all (${skills.length})`}
              <motion.span animate={{ rotate: showAll ? 180 : 0 }}><ChevronDown className="w-4 h-4" /></motion.span>
            </button>
          )}
        </div>

        {/* Grid */}
        <motion.div layout className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((skill, i) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="group relative overflow-hidden rounded-[1.75rem] bg-white border border-slate-200 p-5 sm:p-6 shadow-sm hover:shadow-lg hover:border-purple-200 transition"
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${skill.color} opacity-80`} />
                <div className="flex items-start justify-between">
                  <div className={`grid place-items-center w-10 h-10 rounded-xl bg-gradient-to-br ${skill.color} text-white text-lg`}>{skill.icon}</div>
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold border ${skill.level === "Expert" ? "bg-amber-50 border-amber-200 text-amber-700" : "bg-slate-50 border-slate-200 text-slate-600"}`}>
                    {skill.level === "Expert" && <Star className="w-3 h-3 fill-amber-500 text-amber-500" />} {skill.level}
                  </span>
                </div>
                <h3 className="mt-4 text-[15px] font-semibold text-slate-900">{skill.name}</h3>
                <p className="mt-1 text-xs leading-5 text-slate-600 line-clamp-2">{skill.desc}</p>
                <p className="mt-3 text-[10px] font-semibold tracking-[0.14em] text-slate-500 uppercase">{skill.category}</p>
                <div className="mt-3 h-1 w-10 bg-gradient-to-r from-purple-500 to-transparent rounded-full group-hover:w-16 transition-all" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-6 text-center text-xs text-slate-500">Tip: ask me about my Figma design system & Flutter workflow — happy to walk through it.</p>
      </div>
    </section>
  );
}
