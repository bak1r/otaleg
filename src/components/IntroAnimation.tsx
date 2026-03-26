"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroAnimation() {
  const [phase, setPhase] = useState<"intro" | "split" | "done">("intro");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const t1 = setTimeout(() => setPhase("split"), 2800);
    const t2 = setTimeout(() => {
      setPhase("done");
      document.body.style.overflow = "";
    }, 3800);
    return () => { clearTimeout(t1); clearTimeout(t2); document.body.style.overflow = ""; };
  }, []);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="fixed inset-0 z-[10000]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Left half */}
          <motion.div
            className="absolute top-0 left-0 w-1/2 h-full bg-[#08090d] flex items-center justify-end pr-4 md:pr-8"
            animate={phase === "split" ? { x: "-100%" } : { x: 0 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            {/* Gold accent line on edge */}
            <div className="absolute right-0 top-[15%] bottom-[15%] w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent" />
          </motion.div>

          {/* Right half */}
          <motion.div
            className="absolute top-0 right-0 w-1/2 h-full bg-[#08090d] flex items-center justify-start pl-4 md:pl-8"
            animate={phase === "split" ? { x: "100%" } : { x: 0 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="absolute left-0 top-[15%] bottom-[15%] w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent" />
          </motion.div>

          {/* Center content — sits on top */}
          <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
            <div className="flex flex-col items-center">
              {/* Ambient glow */}
              <motion.div
                className="absolute w-[300px] h-[300px] rounded-full"
                style={{ background: "radial-gradient(circle, rgba(201,168,76,0.1) 0%, transparent 60%)" }}
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.5, 1.2] }}
                transition={{ duration: 2, delay: 0.3 }}
              />

              {/* Logo */}
              <motion.img
                src="/logo-icon-hq.png"
                alt="OTA"
                className="w-16 h-20 md:w-20 md:h-24 object-contain relative z-10 mb-6"
                initial={{ opacity: 0, scale: 0.5, filter: "brightness(0)" }}
                animate={{ opacity: 1, scale: 1, filter: "brightness(1)" }}
                transition={{ duration: 1.2, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
              />

              {/* OTA text */}
              <div className="flex items-center gap-0.5 relative z-10 overflow-hidden">
                {"OTA".split("").map((letter, i) => (
                  <motion.span
                    key={i}
                    className="text-4xl md:text-6xl font-serif tracking-[0.3em] font-semibold gold-text"
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 1.2 + i * 0.1, ease: [0.76, 0, 0.24, 1] }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>

              {/* HUKUK BÜROSU */}
              <motion.div className="flex items-center gap-3 mt-3 relative z-10"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.8 }}>
                <span className="w-5 h-px bg-gold/40" />
                <span className="text-[10px] md:text-xs tracking-[0.5em] text-gold/50 uppercase font-medium">Hukuk Bürosu</span>
                <span className="w-5 h-px bg-gold/40" />
              </motion.div>

              {/* Est. year */}
              <motion.span
                className="text-[10px] text-gold/30 tracking-[0.4em] mt-4 relative z-10"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 2.2 }}>
                EST. 2016 — İSTANBUL
              </motion.span>
            </div>
          </div>

          {/* Gold flash on split */}
          {phase === "split" && (
            <motion.div
              className="absolute inset-0 z-[5]"
              style={{ background: "radial-gradient(ellipse at center, rgba(201,168,76,0.08) 0%, transparent 60%)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.9 }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
