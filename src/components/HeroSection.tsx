"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Mouse parallax for floating elements
  const mouseRef = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-[110vh] flex items-center justify-center overflow-hidden mesh-hero">
      {/* Parallax background layers */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: "linear-gradient(rgba(201,168,76,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.3) 1px, transparent 1px)",
            backgroundSize: "100px 100px",
          }}
        />
      </motion.div>

      {/* Ambient orbs — create depth and atmosphere */}
      <div className="orb orb-purple orb-animate-1 w-[500px] h-[500px] -top-[5%] -left-[10%] opacity-70" />
      <div className="orb orb-blue orb-animate-2 w-[400px] h-[400px] top-[30%] -right-[8%] opacity-50" />
      <div className="orb orb-gold w-[300px] h-[300px] bottom-[10%] left-[30%] opacity-40" />
      <div className="orb orb-teal w-[350px] h-[350px] top-[60%] left-[5%] opacity-30" />

      {/* Floating ornaments */}
      <motion.div
        className="absolute top-[15%] right-[10%] w-40 h-40 border border-gold/[0.06] rotate-45"
        animate={{ rotate: [45, 50, 45], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[20%] left-[8%] w-24 h-24 border border-gold/[0.05]"
        animate={{ rotate: [0, 8, 0], y: [0, 15, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      <motion.div
        className="absolute top-[40%] left-[15%] w-2 h-2 bg-gold/10 rounded-full"
        animate={{ scale: [1, 2, 1], opacity: [0.1, 0.4, 0.1] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-[25%] right-[25%] w-1 h-1 bg-gold/20 rounded-full"
        animate={{ scale: [1, 3, 1], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
      />
      <motion.div
        className="absolute bottom-[35%] right-[15%] w-1.5 h-1.5 bg-gold/15 rounded-full"
        animate={{ scale: [1, 2.5, 1], opacity: [0.15, 0.4, 0.15] }}
        transition={{ duration: 6, repeat: Infinity, delay: 2 }}
      />

      {/* Vertical gold accent lines */}
      <motion.div
        className="absolute left-[5%] top-0 w-px h-full"
        style={{ background: "linear-gradient(180deg, transparent, rgba(201,168,76,0.08) 30%, rgba(201,168,76,0.08) 70%, transparent)" }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 2, delay: 4.5, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        className="absolute right-[5%] top-0 w-px h-full"
        style={{ background: "linear-gradient(180deg, transparent, rgba(201,168,76,0.08) 30%, rgba(201,168,76,0.08) 70%, transparent)" }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 2, delay: 4.7, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* LAMP GLOW EFFECT */}
      <motion.div
        className="absolute top-[20%] left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 4.5 }}
      >
        {/* Cone of light */}
        <div className="relative">
          <div className="w-px h-16 bg-gradient-to-b from-gold/60 to-transparent mx-auto" />
          <div className="w-[400px] md:w-[600px] h-[200px] mx-auto -mt-1"
            style={{
              background: "conic-gradient(from 0deg at 50% 0%, transparent 30%, rgba(201,168,76,0.06) 45%, rgba(201,168,76,0.1) 50%, rgba(201,168,76,0.06) 55%, transparent 70%)",
              filter: "blur(20px)",
            }}
          />
        </div>
      </motion.div>

      {/* Main content with scroll parallax */}
      <motion.div className="relative z-10 text-center px-6 max-w-6xl mx-auto" style={{ y: textY, opacity }}>
        {/* Overline */}
        <motion.div
          className="flex items-center justify-center gap-5 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 4.8 }}
        >
          <motion.span
            className="w-12 h-px bg-gold/30"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 5, ease: "easeOut" }}
            style={{ transformOrigin: "right" }}
          />
          <span className="text-gold/40 text-[11px] tracking-[0.5em] uppercase font-light">
            2016&apos;dan Beri Güvenilir Hukuki Danışmanlık
          </span>
          <motion.span
            className="w-12 h-px bg-gold/30"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 5, ease: "easeOut" }}
            style={{ transformOrigin: "left" }}
          />
        </motion.div>

        {/* Headline line 1 */}
        <div className="overflow-hidden mb-2">
          <motion.h1
            className="text-[clamp(3rem,8vw,8rem)] font-serif font-bold leading-[1.05] tracking-[-0.02em]"
            initial={{ y: "120%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.2, delay: 5, ease: [0.76, 0, 0.24, 1] }}
          >
            Adaletin <span className="gold-text italic font-normal">Gücü</span>
          </motion.h1>
        </div>

        {/* Headline line 2 */}
        <div className="overflow-hidden mb-10">
          <motion.h1
            className="text-[clamp(3rem,8vw,8rem)] font-serif font-bold leading-[1.05] tracking-[-0.02em]"
            initial={{ y: "120%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.2, delay: 5.15, ease: [0.76, 0, 0.24, 1] }}
          >
            Yanınızda
          </motion.h1>
        </div>

        {/* Subtitle */}
        <motion.p
          className="text-foreground/60 text-base md:text-lg max-w-xl mx-auto leading-[1.8] mb-14 font-light"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 5.5 }}
        >
          Evrensel adalet ilkeleri merkezinde, stratejik ve çözüm odaklı hukuki
          danışmanlık. İstanbul Etiler&apos;de uzman kadromuzla hizmetinizdeyiz.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 5.7 }}
        >
          <a href="#iletisim" className="btn-primary">
            Danışmanlık
          </a>
          <a href="#hizmetler" className="btn-secondary">
            Hizmetlerimiz
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 6 }}
      >
        <span className="text-[10px] text-gold/30 tracking-[0.4em] uppercase">Kaydır</span>
        <motion.div
          className="w-5 h-8 border border-gold/20 rounded-full flex justify-center pt-1.5"
        >
          <motion.div
            className="w-1 h-1.5 bg-gold/50 rounded-full"
            animate={{ y: [0, 8, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
