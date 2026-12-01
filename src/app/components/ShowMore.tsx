import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

export function ShowMore({
  children,
  collapsedHeight = 96,
  preview,
}: {
  children: React.ReactNode;
  collapsedHeight?: number;
  preview?: React.ReactNode;
}) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const labels: any = (t as any).common ?? {};
  const more = labels.showMore ?? (t as any).skills?.featuredToAll ?? "Show more";
  const less = labels.showLess ?? (t as any).skills?.toFeatured ?? "Show less";
  // Arabic specific: عرض المزيد / عرض أقل
  return (
    <div>
      <div
        className={`relative overflow-hidden transition-all duration-500 ${open ? "" : ""}`}
        style={!open ? { maxHeight: collapsedHeight } : undefined}
      >
        {preview && !open ? (
          <div className="pointer-events-none">{preview}</div>
        ) : (
          children
        )}
        {!open && (
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none"
          />
        )}
      </div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white border border-purple-200 px-4 py-2 text-sm font-medium text-purple-700 hover:bg-purple-50 transition"
      >
        {open ? less : more}
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
    </div>
  );
}

export function CollapsibleSection({
  children,
  preview,
  initialCollapsed = true,
}: {
  children: React.ReactNode;
  preview?: React.ReactNode;
  initialCollapsed?: boolean;
}) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(!initialCollapsed);
  const labels: any = (t as any).common ?? {};
  const more = labels.showMore ?? "Show more";
  const less = labels.showLess ?? "Show less";
  return (
    <div>
      {!open && preview ? <div className="pointer-events-none">{preview}</div> : null}
      <div className={open ? "block" : "hidden"}>{children}</div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-slate-900 text-white px-5 py-2.5 text-sm font-semibold hover:bg-black transition"
      >
        {open ? less : more}
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
    </div>
  );
}
