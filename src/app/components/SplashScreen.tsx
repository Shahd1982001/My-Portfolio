import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { siteSparkles } from "./SiteSparkles";
import { useLanguage } from "../i18n/LanguageContext";

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const { t } = useLanguage();
  const [isExiting, setIsExiting] = useState(false);
  useEffect(() => {
    const exitTimer = window.setTimeout(() => setIsExiting(true), 4300);
    const completeTimer = window.setTimeout(onComplete, 5000);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const finishSplash = () => {
    if (isExiting) return;
    setIsExiting(true);
    window.setTimeout(onComplete, 650);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: 0.65, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#faf7ff] via-[#f2eaff] to-[#e8dcff]"
      aria-label="Welcome splash screen"
      role="status"
    >
      {/* Brand orbs */}
      <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-purple-300/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-96 w-96 rounded-full bg-fuchsia-200/25 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/40 blur-2xl" />

      {/* Top sparkles */}
      <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
        {siteSparkles.map((sparkle, index) => (
          <motion.div
            key={`${sparkle.position}-${index}`}
            animate={sparkle.animated ? { rotate: sparkle.rotation, y: [0, -8, 0] } : undefined}
            transition={sparkle.animated ? { duration: sparkle.duration, repeat: Infinity, ease: "linear" } : undefined}
            className={`absolute ${sparkle.position} ${sparkle.color} opacity-60`}
          >
            <Sparkles style={{ width: sparkle.size, height: sparkle.size }} />
          </motion.div>
        ))}
      </div>

      <div className="relative flex w-full max-w-5xl flex-col items-center px-6 text-center">
        {/* Speed lines — softer */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-40 -translate-y-1/2 opacity-60">
          {[0, 1, 2].map((line) => (
            <motion.svg
              key={line}
              viewBox="0 0 900 160"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: [0, 0.7, 0], x: [80, 0, -80] }}
              transition={{ duration: 2.6 + line * 0.35, delay: line * 0.25, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d={`M-20 ${75 + line * 18} C180 ${10 + line * 12}, 290 ${145 - line * 10}, 470 ${75 + line * 4} S720 ${15 + line * 20}, 920 ${80 - line * 7}`}
                fill="none"
                stroke={line === 1 ? "#9333ea" : "#c084fc"}
                strokeWidth={line === 1 ? 2.5 : 1.2}
                strokeLinecap="round"
                opacity={line === 1 ? 0.45 : 0.25}
              />
            </motion.svg>
          ))}
        </div>

        {/* ——— Enhanced Robot A ——— */}
        <motion.div
          initial={{ x: "-68vw", y: 18, opacity: 0 }}
          animate={{ x: 0, y: 0, opacity: 1 }}
          transition={{ duration: 2.15, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10"
        >
          <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }} className="relative">
            {/* Floating glow behind */}
            <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-400/10 blur-2xl" />

            {/* ROBOT BODY */}
            <motion.div
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-[104px] w-[104px] rounded-[2.2rem] border-[1.5px] border-white bg-gradient-to-br from-white via-white to-[#f3e8ff] shadow-[0_8px_32px_rgba(147,51,234,0.18),inset_0_1px_1px_rgba(255,255,255,1)] overflow-visible"
            >
              {/* Top highlight */}
              <div className="absolute inset-x-3 top-2 h-[14px] rounded-full bg-gradient-to-b from-white to-transparent opacity-80" />

              {/* Antenna stem + orb */}
              <div className="absolute -top-5 left-1/2 h-6 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-purple-400 to-purple-600" />
              <motion.div
                animate={{ scale: [1, 1.12, 1], opacity: [0.9, 1, 0.9] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="absolute -top-8 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-gradient-to-br from-fuchsia-400 to-purple-600 shadow-[0_0_14px_#e879f9,0_0_28px_rgba(216,180,254,0.7)] border border-white/60"
              />
              {/* Antenna ring */}
              <div className="absolute -top-[3px] left-1/2 h-2 w-5 -translate-x-1/2 rounded-full border border-purple-300/60 bg-white/70" />

              {/* Visor */}
              <div className="absolute left-1/2 top-[28px] flex h-9 w-[68px] -translate-x-1/2 items-center justify-between gap-1 rounded-[14px] bg-[#0f0a1e] px-3 shadow-[inset_0_1px_6px_rgba(0,0,0,0.6),0_1px_1px_rgba(255,255,255,0.6)] border border-purple-900/50">
                {/* left eye */}
                <motion.div
                  animate={{ scaleY: [1, 0.12, 1] }}
                  transition={{ duration: 3.2, repeat: Infinity, times: [0, 0.05, 0.1], repeatDelay: 1.8 }}
                  className="h-[18px] w-[18px] rounded-full bg-gradient-to-br from-cyan-300 to-cyan-400 shadow-[0_0_10px_#22d3ee,inset_0_1px_2px_rgba(255,255,255,0.9)] border border-cyan-200/60 flex items-center justify-center"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white opacity-80" />
                </motion.div>
                {/* center sensor */}
                <motion.span
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="h-1.5 w-1.5 rounded-full bg-fuchsia-400 shadow-[0_0_6px_#f0abfc]"
                />
                {/* right eye */}
                <motion.div
                  animate={{ scaleY: [1, 0.12, 1] }}
                  transition={{ duration: 3.2, repeat: Infinity, times: [0, 0.05, 0.1], repeatDelay: 1.8, delay: 0.06 }}
                  className="h-[18px] w-[18px] rounded-full bg-gradient-to-br from-cyan-300 to-cyan-400 shadow-[0_0_10px_#22d3ee,inset_0_1px_2px_rgba(255,255,255,0.9)] border border-cyan-200/60 flex items-center justify-center"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white opacity-80" />
                </motion.div>
              </div>

              {/* SA chest badge */}
              <div className="absolute left-1/2 top-[64px] flex -translate-x-1/2 items-center gap-1 rounded-full border border-purple-200 bg-gradient-to-r from-purple-50 to-fuchsia-50 px-2 py-1 shadow-sm">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-gradient-to-br from-purple-600 to-violet-600 text-[7px] font-black text-white">SA</span>
                <span className="text-[8px] font-bold tracking-[0.14em] text-purple-700">•●•</span>
              </div>

              {/* Bottom vents */}
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1">
                <span className="h-1 w-6 rounded-full bg-purple-900/10" />
                <span className="h-1 w-1 rounded-full bg-purple-400/70" />
                <span className="h-1 w-1 rounded-full bg-fuchsia-400/70" />
              </div>
            </motion.div>

            {/* Left leg */}
            <div className="absolute -bottom-4 left-[22px] h-6 w-[9px] rounded-full bg-gradient-to-b from-purple-400 to-purple-600 shadow-sm">
              <div className="absolute -bottom-1 left-1/2 h-2 w-4 -translate-x-1/2 rounded-full bg-slate-900" />
            </div>
            {/* Right leg */}
            <div className="absolute -bottom-4 right-[22px] h-6 w-[9px] rounded-full bg-gradient-to-b from-purple-400 to-purple-600 shadow-sm">
              <div className="absolute -bottom-1 left-1/2 h-2 w-4 -translate-x-1/2 rounded-full bg-slate-900" />
            </div>

            {/* Left arm waving */}
            <motion.div
              animate={{ rotate: [-12, 18, -12] }}
              transition={{ duration: 0.95, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[28px] -left-6 h-[9px] w-8 origin-right rounded-full bg-gradient-to-r from-purple-400 to-violet-500 shadow-sm"
            >
              <span className="absolute -right-1 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-white border border-purple-200 shadow" />
            </motion.div>
            {/* Right arm */}
            <motion.div
              animate={{ rotate: [12, -10, 12] }}
              transition={{ duration: 1.05, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
              className="absolute bottom-[28px] -right-6 h-[9px] w-8 origin-left rounded-full bg-gradient-to-l from-purple-400 to-violet-500 shadow-sm"
            >
              <span className="absolute -left-1 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-white border border-purple-200 shadow" />
            </motion.div>

            {/* Ground shadow — scales with float */}
            <motion.div
              animate={{ scale: [1, 0.92, 1], opacity: [0.18, 0.12, 0.18] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-9 left-1/2 h-3.5 w-36 -translate-x-1/2 rounded-full bg-purple-600/20 blur-[6px]"
            />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isExiting ? 0 : 1, y: isExiting ? -10 : 0 }}
          transition={{ delay: 2.25, duration: 0.8 }}
          className="relative z-10 mt-14"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.38em] text-purple-600">{t.splash.welcome}</p>
          <h1 className="mt-3 text-3xl font-light tracking-tight text-purple-950 sm:text-5xl">
            <span className="font-[600] bg-gradient-to-r from-purple-700 via-violet-600 to-fuchsia-500 bg-clip-text text-transparent">{t.splash.hello}</span>
          </h1>
          <div className="mx-auto mt-5 flex items-center justify-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-purple-200" />
            <span className="h-1.5 w-1.5 rounded-full bg-purple-500 animate-pulse" />
            <span className="h-[2px] w-16 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400 animate-pulse" />
            <span className="h-[2px] w-6 rounded-full bg-fuchsia-200" />
          </div>
          <p className="mt-3 text-xs text-purple-400 font-medium tracking-wide">Shahd Albasha • 2025</p>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={finishSplash}
        className="absolute bottom-8 right-6 rounded-full border border-purple-200/80 bg-white/70 px-5 py-2 text-xs font-semibold text-purple-700 backdrop-blur-md shadow-sm transition hover:bg-white hover:shadow sm:right-10 cursor-pointer"
      >
        {t.splash.skip} →
      </button>
    </motion.div>
  );
}
