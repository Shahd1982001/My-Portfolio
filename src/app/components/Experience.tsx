import { motion } from "motion/react";
import { Briefcase, GraduationCap, Award, Calendar, ArrowUpRight } from "lucide-react";

export function Experience() {
  const items = [
    {
      year: "Spring 2025",
      title: "Bachelor — Information Technology",
      org: "University of Tripoli, Faculty of IT • Mobile Computing",
      desc: "تخرجت بتقدير جيد جداً (76.28%) قسم الحوسبة المتنقلة. المشروع والتجارب هنا هي خلاصة سنوات الدراسة.",
      extra: "Graduated — Very Good 76.28% — Mobile Computing",
      tags: ["Mobile Computing", "Very Good 76.28%", "Tripoli"],
      icon: GraduationCap,
    },
    {
      year: "2025 → 2022",
      title: "Training & early experiences",
      org: "Dar Alferdous (2025) • ARC Creative Solutions (2024) • La Academia Hispanolibia (2023) • Triangle Center (2022)",
      desc: "تجارب تدريبية متنوعة — تعلمت منها الالتزام، خدمة العملاء، والعمل تحت الضغط (كما في سيرتي). التفاصيل أوسع في الـ CV.",
      extra: "Customer service • organization • HR basics • time & project management courses",
      tags: ["Customer Service", "Organization", "Adaptability"],
      icon: Briefcase,
    },
    {
      year: "2021 — 2026",
      title: "Learning path — honest timeline",
      org: "C (2022), Java (2022), Graphic Design (2023), Flutter (2023), MongoDB & C# (2024), Digital Drawing (2024), Figma & UI/UX (2024), Photoshop/Illustrator (2025), Web Dev (2026)",
      desc: "كل سنة أضفت مهارة صغيرة. لست خبيرة — لكني أتطور بالتجربة والمشاريع الطلابية.",
      extra: "Step-by-step learner — fast learner & courteous, as described in CV",
      tags: ["Figma", "Flutter", "Web — learning"],
      icon: Award,
    },
  ];

  return (
    <section id="experience" className="py-16 sm:py-24 px-6 sm:px-8 bg-gradient-to-b from-white to-purple-50/30 relative overflow-hidden">
      <div aria-hidden className="absolute top-10 left-10 w-72 h-72 bg-purple-200/15 rounded-full blur-3xl" />
      <div className="max-w-6xl mx-auto relative">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 border border-purple-100 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-purple-700 uppercase">
            <Calendar className="w-3.5 h-3.5" /> Education & Experience
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-light tracking-tight text-slate-900">
            من <span className="bg-gradient-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent font-semibold">الدراسة للتجربة</span> — بصدق
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] leading-7 text-slate-600">
            هذه معلوماتي الحقيقية من السيرة — بدون تهويل. في البداية، وأبحث عن فرصة تدريب/ عمل مبتدئ لأكمل التعلّم.
          </p>
        </div>

        <div className="mt-10 relative">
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
                <div className="absolute left-3 sm:left-4 top-7 w-3 h-3 rounded-full bg-purple-600 ring-4 ring-purple-100 hidden sm:block" />
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex gap-3">
                    <span className="hidden sm:grid place-items-center w-10 h-10 rounded-2xl bg-purple-50 border border-purple-100 text-purple-700 shrink-0">
                      <it.icon className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-[0.12em] text-purple-600 uppercase">{it.year}</p>
                      <h3 className="text-[17px] font-semibold text-slate-900 mt-1">{it.title}</h3>
                      <p className="text-sm text-slate-500 mt-1">{it.org}</p>
                    </div>
                  </div>
                  <a href="/Shahd-Albasha-CV.pdf" target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-purple-700 hover:underline">
                    See CV <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-700">{it.desc}</p>
                <p className="mt-1 text-xs leading-6 text-slate-500">{it.extra}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {it.tags.map((t) => (
                    <span key={t} className="rounded-full bg-slate-900 text-white px-3 py-1 text-xs font-medium">{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-slate-500">Full details in CV — <a href="/Shahd-Albasha-CV.pdf" className="underline hover:text-purple-700">download PDF</a> • سأضيف صورة الشهادة (مطموسة البيانات الحساسة) إذا رغبتِ</p>
        </div>
      </div>
    </section>
  );
}
