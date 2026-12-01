import { motion } from "motion/react";
import { useState } from "react";
import {
  Sparkles,
  Box,
  Cpu,
  ChevronDown,
  MessageCircle,
  Brain,
  Search,
  Wand2,
  Trophy,
  Languages,
  Cuboid,
  Bot,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

// Map each AI tool to its own icon
const toolIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ChatGPT: MessageCircle,
  Muse: Brain,
  DeepSeek: Search,
  "Google Stitch": Wand2,
  Arena: Trophy,
  Qwen: Languages,
  Meshy: Cuboid,
  Manus: Bot,
};

export function AITools() {
  const { t } = useLanguage();
  const common: any = (t as any).common ?? {};
  const more = common.showMore ?? "Show more";
  const less = common.showLess ?? "Show less";
  const [expanded, setExpanded] = useState(false);

  const tools = t.aiTools.tools;
  const visible = expanded ? tools : tools.slice(0, 4);

  return (
    <section id="ai" className="py-16 sm:py-20 px-6 sm:px-8 bg-gradient-to-b from-white to-purple-50/20 relative overflow-hidden">
      <div aria-hidden className="absolute top-20 right-10 w-72 h-72 bg-fuchsia-200/15 rounded-full blur-3xl pointer-events-none" />
      <div aria-hidden className="absolute bottom-10 left-10 w-72 h-72 bg-purple-200/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center space-y-4"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 border border-purple-100 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-purple-700 uppercase">
            <Cpu className="w-3.5 h-3.5" /> {t.aiTools.label}
          </span>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-slate-900">
            {t.aiTools.title} <span className="grad-text bg-gradient-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent font-semibold">{t.aiTools.titleAccent}</span>
          </h2>
          <p className="text-sm sm:text-[15px] leading-7 text-slate-600">{t.aiTools.desc}</p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {visible.map((tool, idx) => {
            const Icon = toolIconMap[tool.name] ?? Sparkles;
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative overflow-hidden rounded-[1.75rem] bg-white border border-slate-200 p-5 sm:p-6 shadow-sm hover:shadow-lg hover:border-purple-200 transition"
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${tool.color} opacity-80`} />
                <div className="flex items-start justify-between">
                  <div className={`grid place-items-center w-10 h-10 rounded-xl bg-gradient-to-br ${tool.color} text-white shadow-sm`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold tracking-widest text-slate-400 border border-slate-200 rounded-full px-2 py-0.5">AI</span>
                </div>
                <h3 className="mt-4 text-[15px] font-semibold text-slate-900">{tool.name}</h3>
                <p className="mt-1 text-xs leading-5 text-slate-600 line-clamp-2">{tool.desc}</p>
                <div className="mt-4 h-1 w-8 bg-gradient-to-r from-purple-500 to-transparent rounded-full group-hover:w-14 transition-all" />
              </motion.div>
            );
          })}
        </div>

        <div className="mt-6 flex justify-center relative z-10">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full bg-white border border-purple-200 px-6 py-2.5 text-sm font-semibold text-purple-700 hover:bg-purple-50 transition cursor-pointer"
          >
            {expanded ? less : `${more} (${tools.length})`}
            <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
          </button>
        </div>

        {/* Blender */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-8 rounded-[2rem] bg-slate-900 text-white p-6 sm:p-8 relative overflow-hidden"
        >
          <div aria-hidden className="absolute -top-20 -right-20 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            <div className="flex gap-4">
              <span className="grid place-items-center w-12 h-12 rounded-2xl bg-white/10 border border-white/15 shrink-0">
                <Box className="w-6 h-6 text-white" />
              </span>
              <div>
                <h3 className="text-lg font-semibold flex flex-wrap items-center gap-2">
                  {t.aiTools.blenderTitle} <span className="rounded-full bg-white/10 border border-white/15 px-2 py-0.5 text-xs font-medium">{t.aiTools.blenderTag}</span>
                </h3>
                <p className={`mt-2 text-sm leading-6 text-white/70 max-w-[60ch] ${expanded ? "" : "line-clamp-2"}`}>{t.aiTools.blenderDesc}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <span className="rounded-full bg-white text-slate-900 px-4 py-2 text-xs font-semibold">Blender 3D</span>
              <span className="rounded-full bg-white/10 border border-white/15 px-4 py-2 text-xs font-medium">3D • Blender • 2026</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
