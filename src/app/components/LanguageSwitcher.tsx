import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Globe, ChevronDown, Check } from "lucide-react";
import { langMeta, Lang } from "../i18n/translations";
import { useLanguage } from "../i18n/LanguageContext";

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);

  const order: Lang[] = ["en", "ar", "es", "ru", "fr", "zh", "it", "de"];

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3 py-2 text-sm font-medium shadow-sm hover:bg-slate-50 transition"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select language"
      >
        <Globe className="w-4 h-4 text-purple-600" />
        <span className="hidden sm:inline">{langMeta[lang].flag}</span>
        <span className="hidden md:inline text-slate-700">{langMeta[lang].native}</span>
        <span className="md:hidden text-slate-700 uppercase text-xs">{lang}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-[44px] z-50 w-64 rounded-[1.25rem] bg-white border border-slate-200 shadow-xl overflow-hidden"
            role="listbox"
          >
            <div className="p-2 max-h-[360px] overflow-y-auto">
              {order.map((code) => {
                const m = langMeta[code];
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      setLang(code);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition ${active ? "bg-purple-50 text-purple-700" : "hover:bg-slate-50 text-slate-700"}`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="text-base">{m.flag}</span>
                      <span className="flex flex-col items-start leading-none">
                        <span className="font-medium text-[13px]">{m.native}</span>
                        <span className="text-[11px] text-slate-500">{m.label} • {code.toUpperCase()}</span>
                      </span>
                    </span>
                    {active && <Check className="w-4 h-4 text-purple-600" />}
                  </button>
                );
              })}
            </div>
            <div className="border-t border-slate-100 px-3 py-2 text-[11px] text-slate-500 text-center">
              Default: English • 8 languages
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
