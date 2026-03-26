"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const values = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-8 h-8">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Güvenilirlik",
    description: "Dürüstlük, gizlilik ve şeffaflık ilkelerimizin temelini oluşturur.",
    gradient: "from-emerald-400/20 to-emerald-400/0",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-8 h-8">
        <circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2" strokeLinecap="round"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>
      </svg>
    ),
    title: "Çözüm Odaklılık",
    description: "Her davaya stratejik, titiz ve insan odaklı bir yaklaşımla hazırlanırız.",
    gradient: "from-blue-400/20 to-blue-400/0",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-8 h-8">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round"/>
      </svg>
    ),
    title: "Uzman Kadro",
    description: "Alanında uzmanlaşmış departmanlarla kapsamlı hizmet sunarız.",
    gradient: "from-purple-400/20 to-purple-400/0",
  },
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section id="hakkimizda" ref={sectionRef} className="relative py-20 md:py-40 mesh-warm overflow-hidden">
      <div className="section-divider" />

      {/* Ambient orbs */}
      <div className="orb orb-purple orb-animate-1 w-[400px] h-[400px] -top-[10%] right-[10%] opacity-50" />
      <div className="orb orb-teal w-[300px] h-[300px] bottom-[20%] -left-[5%] opacity-30" />

      {/* Background OTA watermark */}
      <motion.div
        className="absolute top-20 right-0 text-[20vw] font-serif font-bold text-white/[0.012] leading-none select-none pointer-events-none"
        style={{ y: parallaxY }}
      >
        OTA
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 md:pt-24 relative z-10">
        {/* Section label */}
        <motion.div
          ref={headerRef}
          className="flex items-center gap-5 mb-16"
          initial={{ opacity: 0, x: -40 }}
          animate={headerInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="w-16 h-px bg-gold/40" />
          <span className="text-gold/60 text-[11px] tracking-[0.5em] uppercase font-medium">Hakkımızda</span>
        </motion.div>

        {/* Two column editorial layout */}
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-12 md:gap-24 items-start">
          {/* Left: Big editorial headline */}
          <div>
            <div className="overflow-hidden mb-3">
              <motion.h2
                className="text-[clamp(2.8rem,5.5vw,5rem)] font-serif font-bold leading-[1.08] glow-gold"
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
              >
                Hukukun
              </motion.h2>
            </div>
            <div className="overflow-hidden mb-8">
              <motion.h2
                className="text-[clamp(2.8rem,5.5vw,5rem)] font-serif font-bold leading-[1.08] glow-gold"
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
              >
                <span className="gold-text italic font-normal">Gücünü</span> Yanınıza Alın
              </motion.h2>
            </div>

            <motion.div
              className="w-20 h-px bg-gradient-to-r from-gold/60 to-transparent mb-10"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              style={{ transformOrigin: "left" }}
            />

            {/* Year badge — bold */}
            <motion.div
              className="inline-flex items-center gap-4 px-6 py-3 glass-card rounded-2xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <span className="text-gold text-3xl font-serif font-bold">2016</span>
              <div className="w-px h-8 bg-gold/20" />
              <span className="text-foreground/70 text-sm tracking-wider uppercase">Yılından<br/>Bu Yana</span>
            </motion.div>
          </div>

          {/* Right: Description text */}
          <div className="md:pt-4">
            <motion.p
              className="text-foreground/80 text-base md:text-[17px] leading-[2] mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              OTA Hukuk, 2016 yılında İstanbul&apos;da temelleri atılmış, bugün ise
              kapsamlı ve nitelikli bir hukuki danışmanlık ve avukatlık hizmeti
              veren, en verimli şekilde çözüme ulaşmak amacıyla çalışma
              alanlarına göre uzmanlaşmış ve departmanlara ayrılarak organize
              olmuştur.
            </motion.p>
            <motion.p
              className="text-foreground/50 text-sm leading-[2]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Adaletin yalnızca mahkeme salonlarında değil, hayatın her alanında
              var olması gerektiğine inanıyoruz. Hedefimiz yalnızca dava
              kazanmak değil, müvekkillerimizin uzun vadeli çıkarlarını
              koruyacak kalıcı çözümler üretmektir.
            </motion.p>
          </div>
        </div>

        {/* Values — BOLD cards with colored icons */}
        <div className="grid md:grid-cols-3 gap-5 mt-24">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              className="glass-card group rounded-2xl p-8 md:p-9 relative overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.23, 1, 0.32, 1] }}
            >
              {/* Top gradient accent */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${value.gradient} opacity-80`} />

              {/* Icon in box */}
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-white/[0.06] to-transparent border border-white/[0.06] flex items-center justify-center mb-6 text-gold/70 group-hover:text-gold group-hover:border-gold/20 transition-all duration-500">
                {value.icon}
              </div>

              <h3 className="text-lg font-serif font-semibold mb-3 group-hover:text-gold transition-colors duration-500">
                {value.title}
              </h3>
              <p className="text-foreground/50 text-sm leading-[1.8]">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
