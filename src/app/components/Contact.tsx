import { useState } from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Mail, Phone, Copy, Check, ExternalLink, FileText } from "lucide-react";

type SocialLink = {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  handle: string;
};

export function Contact() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 1600);
  };

  const links: SocialLink[] = [
    { name: "Email", href: "mailto:shahedal691@gmail.com", icon: Mail, color: "from-zinc-800 to-black", handle: "shahedal691@gmail.com" },
    { name: "GitHub", href: "https://github.com/Shahd1982001", icon: Github, color: "from-slate-800 to-slate-900", handle: "@Shahd1982001" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/shahd-albasha-6141b9397/", icon: Linkedin, color: "from-sky-700 to-blue-800", handle: "Shahd Albasha" },
    { name: "WhatsApp", href: "https://wa.me/218921230934", icon: Phone, color: "from-emerald-500 to-emerald-700", handle: "+218 92 123 0934" },
    { name: "Behance", href: "https://www.behance.net/shoshohes", icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden><path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/></svg>
    ), color: "from-[#1769ff] to-[#0047c2]", handle: "Behance" },
    { name: "Call", href: "tel:+218921230934", icon: Phone, color: "from-violet-600 to-purple-700", handle: "+218 92 123 0934" },
    { name: "CV", href: "/Shahd-Albasha-CV.pdf", icon: FileText, color: "from-purple-600 to-fuchsia-600", handle: "Download CV (PDF)" },
  ];

  return (
    <section id="contact" className="py-16 sm:py-24 px-6 sm:px-8 bg-gradient-to-b from-[#fbf7ff] to-white relative overflow-hidden">
      <div aria-hidden className="absolute top-10 left-10 w-72 h-72 bg-purple-200/15 rounded-full blur-3xl" />
      <div aria-hidden className="absolute bottom-10 right-10 w-72 h-72 bg-lavender-200/15 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center space-y-4"
        >
          <span className="inline-flex rounded-full bg-purple-50 border border-purple-100 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-purple-700 uppercase">
            Contact — متواضعة ومستعدة للتعلم
          </span>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-slate-900">
            تواصلي معي — <span className="bg-gradient-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent font-semibold">أرحب بملاحظاتكم</span>
          </h2>
          <p className="text-sm sm:text-[15px] leading-7 text-slate-600">
            أنا في البداية وأبحث عن تدريب أو فرصة مبتدئة. أي ملاحظة على مشاريعي تساعدني أتطور. <br/> Open to internship / junior roles & feedback — I reply within a day.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            <a href="mailto:shahedal691@gmail.com?subject=Hello%20Shahd" className="inline-flex items-center gap-2 rounded-full bg-slate-900 text-white px-6 py-3 text-sm font-semibold hover:bg-black transition">
              <Mail className="w-4 h-4" /> Email me <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>
            <a href="/Shahd-Albasha-CV.pdf" download className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition">
              <FileText className="w-4 h-4" /> Download CV
            </a>
            <a href="https://wa.me/218921230934" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition">
              <Phone className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {links.map((s, i) => (
            <motion.a
              key={s.name}
              href={s.href}
              target={s.href.startsWith("http") || s.href.endsWith(".pdf") ? "_blank" : undefined}
              rel="noopener noreferrer"
              download={s.name === "CV" ? "Shahd-Albasha-CV.pdf" : undefined}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-[1.75rem] bg-white border border-slate-200 p-5 sm:p-6 shadow-sm hover:shadow-lg hover:border-purple-200 transition text-left"
            >
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${s.color} opacity-80`} />
              <div className="flex items-start justify-between gap-3">
                <span className={`grid place-items-center w-11 h-11 rounded-xl bg-gradient-to-br ${s.color} text-white shadow`}>
                  <s.icon className="w-5 h-5" />
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500 group-hover:text-purple-700">
                  Open <ExternalLink className="w-3 h-3" />
                </span>
              </div>
              <h3 className="mt-4 text-[15px] font-semibold text-slate-900">{s.name}</h3>
              <p className="text-xs text-slate-500 mt-1 break-all">{s.handle}</p>

              {(s.name === "Email" || s.name === "WhatsApp" || s.name === "Call") && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    const val = s.name === "Email" ? "shahedal691@gmail.com" : "+218921230934";
                    copy(val, s.name);
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-slate-900 text-white px-3 py-1.5 text-xs font-medium hover:bg-black transition"
                >
                  {copied === s.name ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied === s.name ? "Copied!" : `Copy`}
                </button>
              )}
            </motion.a>
          ))}
        </div>

        <div className="mt-8 mx-auto max-w-5xl rounded-2xl bg-slate-900 text-white p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm">
            <p className="font-semibold">طالبة تبحث عن فرصة تعلّم</p>
            <p className="text-white/70 text-xs sm:text-sm">If you’re hiring interns/juniors, I’d love to learn with your team.</p>
          </div>
          <a href="mailto:shahedal691@gmail.com?subject=Internship%20opportunity%20for%20Shahd" className="shrink-0 inline-flex items-center justify-center rounded-full bg-white text-slate-900 px-6 py-2.5 text-sm font-semibold hover:bg-slate-100 transition">
            Invite me
          </a>
        </div>
      </div>
    </section>
  );
}
