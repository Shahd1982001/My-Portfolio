import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";

export function Navigation() {
  const navItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Projects", id: "projects" },
    { label: "Experience", id: "experience" },
    { label: "Skills", id: "skills" },
    { label: "Contact", id: "contact" },
  ];
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map(({ id }) => document.getElementById(id))
      .filter((s): s is HTMLElement => s !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-28% 0px -60% 0px", threshold: [0.1, 0.25, 0.5] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // lock body when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed inset-x-0 top-0 z-50 px-4 sm:px-8 py-4 sm:py-5 ${scrolled ? "backdrop-blur-xl" : ""}`}
      aria-label="Primary"
    >
      {/* subtle backdrop bar when scrolled */}
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 border-b transition-all ${scrolled ? "bg-white/75 border-purple-100/60 shadow-sm" : "bg-transparent border-transparent"}`}
      />

      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-3 shrink-0">
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-lavender-500 text-white font-bold text-sm shadow-md">
            SA
          </span>
          <span className="hidden sm:block leading-none">
            <span className="block text-[15px] font-semibold tracking-tight text-slate-900">Shahd Albasha</span>
            <span className="block text-xs text-purple-600">IT Graduate • UI/UX learning</span>
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1 p-1.5 bg-white/80 backdrop-blur-md rounded-full border border-purple-100/60 shadow-lg shadow-purple-100/20">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeSection === item.id ? "page" : undefined}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeSection === item.id ? "text-purple-700" : "text-slate-600 hover:text-purple-700"
              }`}
            >
              {activeSection === item.id && (
                <motion.span
                  layoutId="active-nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-purple-100"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {item.label}
            </a>
          ))}
        </div>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-2">
          <a
            href="/Shahd-Albasha-CV.pdf"
            download
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-black transition"
          >
            CV
          </a>
          <a
            href="/Shahd-Albasha-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-purple-200 text-purple-700 hover:bg-purple-50 transition"
            aria-label="Download CV"
          >
            <Download className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-purple-200 shadow-sm"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="fixed left-4 right-4 top-[72px] z-50 rounded-[1.75rem] bg-white border border-purple-100 shadow-2xl p-6 lg:hidden"
            >
              <div className="grid gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-2xl px-4 py-3 text-[15px] font-medium transition ${activeSection === item.id ? "bg-purple-50 text-purple-700" : "text-slate-700 hover:bg-slate-50"}`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <a href="mailto:shahedal691@gmail.com" className="rounded-full bg-slate-900 text-white text-center px-4 py-3 text-sm font-semibold">
                  Email me
                </a>
                <a href="https://wa.me/218921230934" target="_blank" rel="noopener noreferrer" className="rounded-full bg-white border border-slate-200 text-center px-4 py-3 text-sm font-semibold">
                  WhatsApp
                </a>
              </div>
              <a href="/Shahd-Albasha-CV.pdf" download className="mt-3 block text-center text-xs font-medium text-purple-700 underline">Download CV (PDF)</a>
              <p className="mt-2 text-center text-xs text-slate-500">Learning • open to internship</p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
