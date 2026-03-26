"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/* Star particle */
function Star({ delay, x, y, size, dur }: { delay: number; x: string; y: string; size: number; dur: number }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{ left: x, top: y, width: size, height: size, background: `radial-gradient(circle, rgba(212,175,55,0.8) 0%, transparent 70%)` }}
      animate={{ opacity: [0, 0.8, 0], scale: [0.3, 1.2, 0.3] }}
      transition={{ duration: dur, repeat: Infinity, delay, ease: "easeInOut" }}
    />
  );
}

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[110vh] flex items-center justify-center overflow-hidden mesh-hero">
      {/* Aurora animated background */}
      <div className="absolute inset-0 aurora opacity-60" />

      {/* Parallax dot grid */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(212,175,55,0.5) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </motion.div>

      {/* Big visible orbs */}
      <div className="orb orb-purple orb-animate-1 w-[700px] h-[700px] -top-[15%] -left-[20%]" />
      <div className="orb orb-blue orb-animate-2 w-[600px] h-[600px] top-[20%] -right-[15%]" />
      <div className="orb orb-gold orb-animate-2 w-[500px] h-[500px] bottom-[0%] left-[20%]" />
      <div className="orb orb-teal orb-animate-1 w-[400px] h-[400px] top-[50%] left-[0%]" />

      {/* Floating stars */}
      <Star delay={0} x="12%" y="18%" size={4} dur={5} />
      <Star delay={1.2} x="82%" y="12%" size={3} dur={6} />
      <Star delay={0.6} x="22%" y="72%" size={3} dur={5.5} />
      <Star delay={2} x="72%" y="58%" size={3} dur={6.5} />
      <Star delay={2.8} x="48%" y="25%" size={4} dur={5} />
      <Star delay={0.8} x="92%" y="42%" size={3} dur={7} />
      <Star delay={1.6} x="8%" y="55%" size={3} dur={5.5} />
      <Star delay={3.2} x="58%" y="82%" size={3} dur={6} />
      <Star delay={0.3} x="38%" y="8%" size={4} dur={5} />
      <Star delay={2.4} x="88%" y="78%" size={3} dur={6.5} />
      <Star delay={1} x="65%" y="35%" size={2} dur={4.5} />
      <Star delay={3.5} x="18%" y="40%" size={2} dur={5} />

      {/* Gold accent lines */}
      <motion.div
        className="absolute left-[5%] top-0 w-px h-full"
        style={{ background: "linear-gradient(180deg, transparent, rgba(212,175,55,0.12) 30%, rgba(212,175,55,0.12) 70%, transparent)" }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 2, delay: 4.5, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        className="absolute right-[5%] top-0 w-px h-full"
        style={{ background: "linear-gradient(180deg, transparent, rgba(212,175,55,0.12) 30%, rgba(212,175,55,0.12) 70%, transparent)" }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 2, delay: 4.7, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* Dramatic lamp glow */}
      <motion.div
        className="absolute top-[15%] left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.5, delay: 4.5 }}
      >
        <div className="relative">
          <div className="w-px h-24 bg-gradient-to-b from-gold/60 via-gold/30 to-transparent mx-auto" />
          <div className="w-[600px] md:w-[900px] h-[300px] mx-auto -mt-2"
            style={{
              background: "conic-gradient(from 0deg at 50% 0%, transparent 25%, rgba(212,175,55,0.10) 40%, rgba(212,175,55,0.18) 50%, rgba(212,175,55,0.10) 60%, transparent 75%)",
              filter: "blur(30px)",
            }}
          />
        </div>
      </motion.div>

      {/* Content */}
      <motion.div className="relative z-10 text-center px-6 max-w-6xl mx-auto pt-28 md:pt-16" style={{ y: textY, opacity }}>
        {/* Overline with animated reveal */}
        <motion.div
          className="flex items-center justify-center gap-5 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 4.8 }}
        >
          <motion.div
            className="h-px bg-gradient-to-r from-transparent via-gold/50 to-gold/30 w-20"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 5.2, ease: "easeOut" }}
            style={{ transformOrigin: "right" }}
          />
          <motion.span
            className="text-gold/70 text-[11px] md:text-xs tracking-[0.5em] uppercase font-semibold"
            initial={{ letterSpacing: "0.8em", opacity: 0 }}
            animate={{ letterSpacing: "0.5em", opacity: 1 }}
            transition={{ duration: 1.2, delay: 5 }}
          >
            2016&apos;dan Beri Güvenilir Hukuki Danışmanlık
          </motion.span>
          <motion.div
            className="h-px bg-gradient-to-l from-transparent via-gold/50 to-gold/30 w-20"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 5.2, ease: "easeOut" }}
            style={{ transformOrigin: "left" }}
          />
        </motion.div>

        {/* Headline line 1 — dramatic entrance */}
        <div className="overflow-hidden mb-2">
          <motion.h1
            className="text-[clamp(3.5rem,9vw,9rem)] font-serif font-bold leading-[1.02] tracking-[-0.02em] glow-gold"
            initial={{ y: "130%", rotateX: 40 }}
            animate={{ y: "0%", rotateX: 0 }}
            transition={{ duration: 1.4, delay: 5, ease: [0.76, 0, 0.24, 1] }}
          >
            Adaletin <span className="gold-text italic font-normal">Gücü</span>
          </motion.h1>
        </div>

        {/* Headline line 2 */}
        <div className="overflow-hidden mb-12">
          <motion.h1
            className="text-[clamp(3.5rem,9vw,9rem)] font-serif font-bold leading-[1.02] tracking-[-0.02em] glow-gold"
            initial={{ y: "130%", rotateX: 40 }}
            animate={{ y: "0%", rotateX: 0 }}
            transition={{ duration: 1.4, delay: 5.2, ease: [0.76, 0, 0.24, 1] }}
          >
            Yanınızda
          </motion.h1>
        </div>

        {/* Gold separator line */}
        <motion.div
          className="w-24 h-px mx-auto mb-10"
          style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 5.6 }}
        />

        {/* Subtitle */}
        <motion.p
          className="text-foreground/80 text-base md:text-lg max-w-xl mx-auto leading-[1.9] mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 5.7 }}
        >
          Evrensel adalet ilkeleri merkezinde, stratejik ve çözüm odaklı hukuki
          danışmanlık. İstanbul Etiler&apos;de uzman kadromuzla hizmetinizdeyiz.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 5.9 }}
        >
          <a href="#iletisim" className="btn-primary">
            Danışmanlık
          </a>
          <a href="#hizmetler" className="btn-secondary">
            Hizmetlerimiz
          </a>
        </motion.div>
      </motion.div>

      {/* Minimal scroll line */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 7 }}
      >
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-gold/40 to-transparent"
          animate={{ scaleY: [0.3, 1, 0.3], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "top" }}
        />
      </motion.div>
    </section>
  );
}
