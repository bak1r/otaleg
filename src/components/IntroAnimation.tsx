"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroAnimation() {
  const [phase, setPhase] = useState<"loading" | "reveal" | "done">("loading");

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const t1 = setTimeout(() => setPhase("reveal"), 3200);
    const t2 = setTimeout(() => {
      setPhase("done");
      document.body.style.overflow = "";
    }, 4200);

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
          className="fixed inset-0 z-[10000] flex items-center justify-center"
          style={{ background: "#08090d" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* Ambient background orbs */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="orb orb-purple w-[400px] h-[400px] top-[10%] left-[10%] opacity-40" />
            <div className="orb orb-blue w-[300px] h-[300px] bottom-[20%] right-[15%] opacity-30" />
          </div>

          {/* Subtle gold particles */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: i % 3 === 0 ? 2 : 1,
                height: i % 3 === 0 ? 2 : 1,
                left: `${(i * 31 + 17) % 100}%`,
                top: `${(i * 47 + 23) % 100}%`,
                background: `rgba(201, 168, 76, ${0.15 + (i % 4) * 0.05})`,
              }}
              animate={{
                opacity: [0, 0.7, 0],
                scale: [0, 1.5, 0],
                y: [0, -20 - (i % 3) * 10],
              }}
              transition={{
                duration: 2 + (i % 3),
                delay: 0.3 + i * 0.1,
                ease: "easeOut",
              }}
            />
          ))}

          {/* Horizontal sweep lines */}
          <motion.div
            className="absolute top-1/2 left-0 w-full h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: [0, 1, 1], opacity: [0, 0.5, 0] }}
            transition={{ duration: 2.5, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Central content */}
          <div className="relative flex flex-col items-center z-10">
            {/* Glow behind logo */}
            <motion.div
              className="absolute w-[250px] h-[250px] rounded-full"
              style={{ background: "radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)" }}
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.3, 1] }}
              transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
            />

            {/* Real OTA logo with brightness reveal */}
            <motion.div className="mb-8 relative z-10">
              <motion.img
                src="/logo-icon-hq.png"
                alt="OTA Hukuk"
                className="w-20 h-24 md:w-24 md:h-28 object-contain drop-shadow-[0_0_25px_rgba(201,168,76,0.15)]"
                initial={{ opacity: 0, scale: 0.7, filter: "brightness(0)" }}
                animate={{ opacity: 1, scale: 1, filter: "brightness(1)" }}
                transition={{ duration: 1.5, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
              />
            </motion.div>

            {/* OTA letter reveal */}
            <div className="overflow-hidden relative z-10">
              <div className="flex items-center gap-1">
                {"OTA".split("").map((letter, i) => (
                  <motion.span
                    key={i}
                    className="text-4xl md:text-6xl font-serif tracking-[0.35em] font-semibold gold-text"
                    initial={{ y: 60, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.7,
                      delay: 1.8 + i * 0.1,
                      ease: [0.76, 0, 0.24, 1],
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Subtitle */}
            <motion.div
              className="flex items-center gap-4 mt-3 relative z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 2.3 }}
            >
              <motion.span className="w-6 h-px bg-gold/30"
                initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, delay: 2.4 }}
                style={{ transformOrigin: "right" }} />
              <span className="text-[10px] md:text-xs tracking-[0.5em] uppercase text-gold/40">
                Hukuk Bürosu
              </span>
              <motion.span className="w-6 h-px bg-gold/30"
                initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, delay: 2.4 }}
                style={{ transformOrigin: "left" }} />
            </motion.div>

            {/* Pulsing ring instead of loading bar */}
            <motion.div
              className="w-10 h-10 mt-8 rounded-full border border-gold/20 relative z-10 flex items-center justify-center"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 2.5 }}
            >
              <motion.div
                className="w-full h-full rounded-full border border-gold/40 absolute"
                animate={{ scale: [1, 1.8, 1.8], opacity: [0.4, 0, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 2.6 }}
              />
              <div className="w-2 h-2 bg-gold/60 rounded-full" />
            </motion.div>
          </div>

          {/* Curtain reveal */}
          {phase === "reveal" && (
            <>
              <motion.div
                className="absolute inset-0 bg-[#08090d] z-20"
                style={{ clipPath: "inset(0 50% 0 0)" }}
                animate={{ x: "-100%" }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              />
              <motion.div
                className="absolute inset-0 bg-[#08090d] z-20"
                style={{ clipPath: "inset(0 0 0 50%)" }}
                animate={{ x: "100%" }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              />
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
