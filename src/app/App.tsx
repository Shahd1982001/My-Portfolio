import { useState, useEffect, lazy, Suspense } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { AITools } from "./components/AITools";
import { Experience } from "./components/Experience";
import { AllProjectsPage } from "./components/AllProjectsPage";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { SiteSparkles } from "./components/SiteSparkles";
import { SplashScreen } from "./components/SplashScreen";
// الداشبورد يتحمّل غير لمن تحتاجه — الموقع العام ما يدفعش ثمنه
const AdminDashboard = lazy(() =>
  import("./components/AdminDashboard").then((m) => ({ default: m.AdminDashboard }))
);
import { LanguageProvider } from "./i18n/LanguageContext";

function AppInner() {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAdmin, setShowAdmin] = useState(() => window.location.hash === "#admin");
  const [showSplash, setShowSplash] = useState(!showAdmin);

  const handleSplashComplete = () => setShowSplash(false);

  useEffect(() => {
    if (window.location.hash === "#projects") setShowAllProjects(true);
    if (window.location.hash === "#admin") setShowAdmin(true);
    const onHash = () => {
      setShowAdmin(window.location.hash === "#admin");
      if (window.location.hash === "#admin") setShowSplash(false);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [showAllProjects, showAdmin]);

  if (showAdmin) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen grid place-items-center bg-[#fbf7ff]">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-purple-300 border-t-purple-600" />
          </div>
        }
      >
        <AdminDashboard onBack={() => { window.location.hash = ""; setShowAdmin(false); }} />
      </Suspense>
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white selection:bg-purple-200 selection:text-purple-900">
      {showSplash ? <SplashScreen onComplete={handleSplashComplete} /> : null}
      <SiteSparkles />
      {!showAllProjects && <Navigation />}

      <AnimatePresence mode="wait">
        {showAllProjects ? (
          <motion.div
            key="all-projects"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <AllProjectsPage onBack={() => setShowAllProjects(false)} />
          </motion.div>
        ) : (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <main id="main-content">
              <Hero onViewWork={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })} />
              <About />
              <Projects onViewMore={() => setShowAllProjects(true)} />
              <Experience />
              <Skills />
              <AITools />
              <Contact />
            </main>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppInner />
    </LanguageProvider>
  );
}
