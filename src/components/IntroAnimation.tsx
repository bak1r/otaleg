"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroAnimation() {
  const [phase, setPhase] = useState<"loading" | "reveal" | "done">("loading");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    // Phase 1: Loading + logo draw (0-3s)
    const t1 = setTimeout(() => setPhase("reveal"), 3000);
    // Phase 2: Curtain reveal (3-4.5s)
    const t2 = setTimeout(() => {
      setPhase("done");
      document.body.style.overflow = "";
    }, 4500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          ref={containerRef}
          className="fixed inset-0 z-[10000] flex items-center justify-center"
          style={{ background: "#08090d" }}
        >
          {/* Ambient gold particles */}
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: i % 3 === 0 ? 3 : 1.5,
                height: i % 3 === 0 ? 3 : 1.5,
                left: `${(i * 31 + 17) % 100}%`,
                top: `${(i * 47 + 23) % 100}%`,
                background: `rgba(201, 168, 76, ${0.1 + (i % 5) * 0.06})`,
              }}
              animate={{
                opacity: [0, 0.8, 0],
                scale: [0, 1.5, 0],
                y: [0, -30 - (i % 4) * 15],
              }}
              transition={{
                duration: 2 + (i % 3),
                delay: 0.2 + i * 0.08,
                ease: "easeOut",
              }}
            />
          ))}

          {/* Horizontal gold lines sweep */}
          <motion.div
            className="absolute top-1/2 left-0 w-full h-px"
            style={{ background: "linear-gradient(90deg, transparent, #C9A84C, transparent)" }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 1, 1], opacity: [0, 0.6, 0] }}
            transition={{ duration: 2.5, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute top-[calc(50%-40px)] left-0 w-full h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: [0, 1, 1], opacity: [0, 0.4, 0] }}
            transition={{ duration: 2, delay: 0.8, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute top-[calc(50%+40px)] left-0 w-full h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: [0, 1, 1], opacity: [0, 0.4, 0] }}
            transition={{ duration: 2, delay: 1, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Central content */}
          <div className="relative flex flex-col items-center">
            {/* Radial glow behind logo */}
            <motion.div
              className="absolute w-[300px] h-[300px] rounded-full"
              style={{ background: "radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)" }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.5, 1.2], opacity: [0, 1, 0.5] }}
              transition={{ duration: 2.5, delay: 0.5, ease: "easeOut" }}
            />

            {/* Gerçek OTA logosu */}
            <motion.div
              className="mb-8 relative z-10"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
            >
              {/* Logo glow */}
              <motion.div
                className="absolute inset-0 blur-[30px] bg-gold/10 rounded-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.6, 0.3] }}
                transition={{ duration: 2, delay: 1.5 }}
              />
              <motion.img
                src="/logo-icon-hq.png"
                alt="OTA Hukuk"
                className="w-20 h-24 md:w-28 md:h-34 object-contain relative z-10 drop-shadow-[0_0_20px_rgba(201,168,76,0.2)]"
                initial={{ filter: "brightness(0)" }}
                animate={{ filter: "brightness(1)" }}
                transition={{ duration: 1.5, delay: 1, ease: "easeOut" }}
              />
            </motion.div>

            {/* OTA text with staggered letter reveal */}
            <div className="overflow-hidden relative z-10">
              <div className="flex items-center gap-1">
                {"OTA".split("").map((letter, i) => (
                  <motion.span
                    key={i}
                    className="text-5xl md:text-7xl font-serif tracking-[0.35em] font-bold"
                    style={{
                      background: "linear-gradient(135deg, #B8943F, #E8D5A3, #C9A84C)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                    initial={{ y: 80, opacity: 0, rotateX: 40 }}
                    animate={{ y: 0, opacity: 1, rotateX: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: 2.1 + i * 0.12,
                      ease: [0.76, 0, 0.24, 1],
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* HUKUK BÜROSU subtitle with line reveal */}
            <motion.div
              className="flex items-center gap-4 mt-4 relative z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 2.6 }}
            >
              <motion.span
                className="w-8 h-px bg-gold/40"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 2.7, ease: "easeOut" }}
                style={{ transformOrigin: "right" }}
              />
              <span
                className="text-[11px] md:text-xs tracking-[0.5em] uppercase"
                style={{ color: "rgba(201,168,76,0.5)" }}
              >
                Hukuk Bürosu
              </span>
              <motion.span
                className="w-8 h-px bg-gold/40"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 2.7, ease: "easeOut" }}
                style={{ transformOrigin: "left" }}
              />
            </motion.div>

            {/* Loading progress bar */}
            <div className="w-40 h-px bg-white/5 mt-10 overflow-hidden rounded-full relative z-10">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #B8943F, #E8D5A3, #C9A84C)" }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              />
            </div>
          </div>

          {/* Curtain reveal — two halves split apart */}
          {phase === "reveal" && (
            <>
              <motion.div
                className="absolute inset-0 bg-[#08090d] z-[20]"
                style={{ clipPath: "inset(0 50% 0 0)" }}
                animate={{ x: "-100%" }}
                transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
              />
              <motion.div
                className="absolute inset-0 bg-[#08090d] z-[20]"
                style={{ clipPath: "inset(0 0 0 50%)" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
              />
              {/* Gold flash on split */}
              <motion.div
                className="absolute inset-0 z-[19]"
                style={{ background: "radial-gradient(ellipse at center, rgba(201,168,76,0.1) 0%, transparent 70%)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
