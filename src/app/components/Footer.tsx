import { Github, Linkedin, Mail, Phone, Heart, ArrowUp, MapPin, FileText } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-slate-950 text-white relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-transparent to-fuchsia-500/10" />
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-fuchsia-500 text-white font-bold text-sm">SA</span>
              <span className="font-semibold tracking-tight">Shahd Albasha</span>
              <span className="text-xs text-white/60 border border-white/15 rounded-full px-2 py-0.5">IT Graduate • UI/UX learning</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-white/65 max-w-[46ch]">
              خريجة تقنية معلومات — جامعة طرابلس. أتعلم تصميم واجهات هادئة وسهلة بالـ Figma والويب. هذه أعمالي التعليمية — أرحب بالملاحظات.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 border border-white/15 px-3 py-1"><MapPin className="w-3 h-3" /> Tripoli, Libya</span>
              <span className="rounded-full bg-white/10 border border-white/15 px-3 py-1">Graduated 2025 • Very Good</span>
            </div>
            <a href="/Shahd-Albasha-CV.pdf" download className="mt-4 inline-flex items-center gap-2 rounded-full bg-white text-slate-900 px-4 py-2 text-sm font-semibold hover:bg-slate-100 transition">
              <FileText className="w-4 h-4" /> Download CV (PDF)
            </a>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold tracking-[0.14em] text-white/60 uppercase">Explore</h4>
            <ul className="mt-4 grid grid-cols-2 sm:grid-cols-1 gap-2 text-sm text-white/75">
              <li><a href="#home" className="hover:text-white transition">Home</a></li>
              <li><a href="#about" className="hover:text-white transition">About</a></li>
              <li><a href="#projects" className="hover:text-white transition">Projects (student work)</a></li>
              <li><a href="#experience" className="hover:text-white transition">Education</a></li>
              <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
              <li><a href="/Shahd-Albasha-CV.pdf" target="_blank" className="hover:text-white transition">CV (PDF)</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold tracking-[0.14em] text-white/60 uppercase">Connect</h4>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { href: "https://github.com/Shahd1982001", Icon: Github, label: "GitHub" },
                { href: "https://www.linkedin.com/in/shahd-albasha-6141b9397/", Icon: Linkedin, label: "LinkedIn" },
                { href: "mailto:shahedal691@gmail.com", Icon: Mail, label: "Email" },
                { href: "https://wa.me/218921230934", Icon: Phone, label: "WhatsApp" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white text-white hover:text-slate-900 border border-white/15 px-4 py-2 text-sm transition"
                >
                  <Icon className="w-4 h-4" /> {label}
                </a>
              ))}
            </div>
            <a href="#home" className="mt-6 inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition">
              Back to top <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p>© {year} Shahd Albasha • Student portfolio — learning in public</p>
          <p className="inline-flex items-center gap-1.5">
            Made with <Heart className="w-3.5 h-3.5 text-fuchsia-400 fill-fuchsia-400" /> in Libya • <a href="https://github.com/Shahd1982001/My-Portfolio" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">Source</a>
          </p>
        </div>

        <p className="mt-4 text-center text-[11px] leading-5 text-white/40">
          All projects are student concepts made for learning (Figma/Flutter). Certificate shown with sensitive data hidden — available on request.
        </p>
      </div>
    </footer>
  );
}
