import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Palette,
  Code2,
  Globe,
  Filter,
  ChevronDown,
  Figma,
  Image as ImageIcon,
  PenTool,
  Box,
  Smartphone,
  Database,
  FileCode,
  Paintbrush,
  TableProperties,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

type Skill = {
  name: string;
  category: "Design" | "Development" | "Web";
  Icon: React.ComponentType<{ className?: string }>;
  desc: string;
  color: string;
};

const skillsData: Skill[] = [
  { name: "Figma", category: "Design", Icon: Figma, desc: "Auto-Layout, components", color: "from-violet-500 to-fuchsia-500" },
  { name: "Photoshop", category: "Design", Icon: ImageIcon, desc: "Product art & retouch", color: "from-blue-500 to-cyan-500" },
  { name: "Illustrator", category: "Design", Icon: PenTool, desc: "Icons & illustrations", color: "from-cyan-500 to-teal-500" },
  { name: "Blender", category: "Design", Icon: Box, desc: "3D basics — learning", color: "from-orange-500 to-amber-500" },
  { name: "Flutter", category: "Development", Icon: Smartphone, desc: "Mobile UIs", color: "from-sky-500 to-blue-600" },
  { name: "MongoDB", category: "Development", Icon: Database, desc: "NoSQL basics", color: "from-emerald-500 to-green-600" },
  { name: "C# / Java / C", category: "Development", Icon: Code2, desc: "University courses", color: "from-slate-600 to-slate-800" },
  { name: "HTML", category: "Web", Icon: FileCode, desc: "Semantic markup", color: "from-orange-400 to-amber-400" },
  { name: "CSS", category: "Web", Icon: Paintbrush, desc: "Layouts & animations", color: "from-indigo-400 to-violet-500" },
  { name: "Microsoft Office", category: "Web", Icon: TableProperties, desc: "Excel / Docs", color: "from-emerald-500 to-teal-600" },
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
  const { t } = useLanguage();
  const [selected, setSelected] = useState<CategoryFilter>("All");
  const [showAll, setShowAll] = useState(false);

  const featured = useMemo(
    () => [skillsData.find((s) => s.category === "Design")!, skillsData.find((s) => s.category === "Development")!, skillsData.find((s) => s.category === "Web")!].filter(Boolean),
    []
  );

  const filtered = useMemo(() => {
    if (selected !== "All") return skillsData.filter((s) => s.category === selected);
    return showAll ? skillsData : featured;
  }, [selected, showAll, featured]);

  return (
    <section id="skills" className="py-16 sm:py-20 px-6 sm:px-8 bg-gradient-to-b from-white to-purple-50/20 relative overflow-hidden">
      <div aria-hidden className="absolute top-10 left-20 w-64 h-64 bg-purple-200/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 border border-purple-100 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-purple-700 uppercase">
            <Sparkles className="w-3.5 h-3.5" /> {t.skills.label}
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-light tracking-tight text-slate-900">
            {t.skills.title} <span className="grad-text bg-gradient-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent font-semibold">{t.skills.titleAccent}</span>
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">{t.skills.desc}</p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {categories.map((cat) => {
            const Icon = categoryIcon[cat];
            const active = selected === cat;
            const label = cat === "All" ? t.skills.all : cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 sm:px-5 py-2 text-sm font-medium border transition cursor-pointer ${active ? "bg-slate-900 text-white border-slate-900 shadow" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"}`}
              >
                <Icon className="w-4 h-4" /> {label}
              </button>
            );
          })}
          {selected === "All" && (
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-purple-200 px-5 py-2 text-sm font-medium text-purple-700 hover:bg-purple-50 cursor-pointer"
            >
              {showAll ? t.skills.toFeatured : `${t.skills.featuredToAll} (${skillsData.length})`}
              <motion.span animate={{ rotate: showAll ? 180 : 0 }}>
                <ChevronDown className="w-4 h-4" />
              </motion.span>
            </button>
          )}
        </div>

        <motion.div layout className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((skill, i) => {
              const Icon = skill.Icon;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  className="group relative overflow-hidden rounded-[1.75rem] bg-white border border-slate-200 p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-purple-200 transition"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${skill.color} opacity-80`} />
                  <div className={`grid place-items-center w-10 h-10 rounded-xl bg-gradient-to-br ${skill.color} text-white shadow-sm`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 text-[15px] font-semibold text-slate-900">{skill.name}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">{skill.desc}</p>
                  <p className="mt-3 text-[10px] font-semibold tracking-[0.14em] text-slate-500 uppercase">{skill.category}</p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <p className="mt-6 text-center text-xs text-slate-500">{t.skills.levelsNote}</p>
      </div>
    </section>
  );
}
