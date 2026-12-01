import { motion } from "motion/react";
import { GraduationCap, Palette, Code2, ArrowUpRight, MapPin, Languages, Award, BookOpen } from "lucide-react";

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
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-slate-900">
              خريجة جديدة — <span className="bg-gradient-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent font-semibold">أتعلّم كل يوم</span>
            </h2>
            <p className="text-[15px] leading-7 text-slate-600">
              I'm <span className="font-semibold text-slate-900">Shahd Abdalhakeem Albasha</span> — Bachelor in Information Technology, major <span className="font-medium">Mobile Computing</span>, University of Tripoli, Spring 2025 — <span className="font-semibold">Very Good (76.28%)</span>. I enjoy making interfaces that feel calm and easy, and I'm still at the beginning — learning step by step.
            </p>
          </motion.div>
        </div>

        <div className="mt-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-[2rem] bg-gradient-to-br from-purple-50 to-lavender-50 border border-purple-100 p-6 sm:p-8"
          >
            <div className="flex flex-wrap gap-2 mb-5">
              {[
                { icon: GraduationCap, label: "BSc IT — Mobile Computing, 2025" },
                { icon: Award, label: "Very Good 76.28%" },
                { icon: MapPin, label: "Tripoli, Libya" },
                { icon: Languages, label: "Arabic • English (intermediate)" },
              ].map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-1.5 rounded-full bg-white border border-purple-100 px-3 py-1.5 text-xs font-medium text-slate-700">
                  <Icon className="w-3.5 h-3.5 text-purple-600" /> {label}
                </span>
              ))}
            </div>

            <p className="text-[14px] leading-7 text-slate-700">
              ما بدأت كخبيرة — بدأت كطالبة تحب التجربة. تعلمت C و Java والتصميم الرقمي، ثم Figma و UI/UX و Flutter، وأخيراً تطوير الويب. كل مشروع هنا هو تمرين تعلّمت منه شي جديد: كيف أبسّط الخطوات، كيف أكتب وصف واضح بالعربي والإنجليزي، وكيف أستقبل الملاحظات بتواضع.
            </p>
            <p className="mt-3 text-[14px] leading-7 text-slate-600">
              I’m not an expert yet — I’m a curious beginner who loves to practice. I try to keep things simple, accessible, and honest. If you see something to improve, I’d love to hear it.
            </p>

            <div className="mt-6 grid sm:grid-cols-3 gap-3">
              {[
                { icon: Palette, title: "Design — learning", desc: "Figma, Photoshop, Illustrator" },
                { icon: Code2, title: "Build — basics", desc: "Flutter, HTML/CSS/JS, MongoDB" },
                { icon: BookOpen, title: "Mindset", desc: "Fast learner, open to feedback" },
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
                See learning projects <ArrowUpRight className="w-4 h-4" />
              </a>
              <a href="/Shahd-Albasha-CV.pdf" download className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition">
                Download CV
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="grid gap-4"
          >
            <div className="rounded-[2rem] bg-slate-900 text-white p-6 sm:p-7">
              <p className="text-sm text-white/70">At a glance — honest</p>
              <div className="mt-3 grid grid-cols-3 divide-x divide-white/10">
                {[
                  { k: "2025", v: "Graduated" },
                  { k: "8", v: "Practice projects" },
                  { k: "2", v: "Languages" },
                ].map((s) => (
                  <div key={s.v} className="px-3 first:pl-0">
                    <p className="text-xl font-bold">{s.k}</p>
                    <p className="text-xs text-white/60">{s.v}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Figma 2024", "UI/UX 2024", "Flutter 2023", "Photoshop 2025", "Web 2026 (learning)"].map((t) => (
                  <span key={t} className="rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-medium">{t}</span>
                ))}
              </div>
              <p className="mt-4 text-xs text-white/50">I’m at the start of my journey — these are student concepts to show how I think & learn.</p>
            </div>

            <div className="rounded-[2rem] bg-white border border-purple-100 p-6">
              <p className="text-sm font-semibold text-slate-900">What I care about</p>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                <li className="flex gap-2"><span className="mt-1 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" /> البساطة قبل الزخرفة</li>
                <li className="flex gap-2"><span className="mt-1 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" /> كتابة واضحة عربي/إنجليزي</li>
                <li className="flex gap-2"><span className="mt-1 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" /> أتعلّم من الملاحظات بسرعة</li>
              </ul>
              <p className="mt-3 text-xs text-slate-500">Open to internship / junior UI/UX or frontend role — I learn fast and work kindly.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
