"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const values = [
  {
    number: "01",
    title: "Güvenilirlik",
    description: "Dürüstlük, gizlilik ve şeffaflık ilkelerimizin temelini oluşturur. Her müvekkilimize özel ve gizli yaklaşırız.",
  },
  {
    number: "02",
    title: "Çözüm Odaklılık",
    description: "Her davaya stratejik, titiz ve insan odaklı bir yaklaşımla hazırlanır, kalıcı çözümler üretiriz.",
  },
  {
    number: "03",
    title: "Uzman Kadro",
    description: "Alanında uzmanlaşmış departmanlarla kapsamlı hizmet sunar, yenilikçi fikirlerle geleceğe adım atarız.",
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
  const parallaxY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="hakkimizda" ref={sectionRef} className="relative py-20 md:py-44 mesh-warm overflow-hidden">
      <div className="section-divider" />

      {/* Decorative background number */}
      <motion.div
        className="absolute top-32 right-0 text-[25vw] font-serif font-bold text-white/[0.015] leading-none select-none pointer-events-none overflow-hidden"
        style={{ y: parallaxY }}
      >
        OTA
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 md:pt-32 relative z-10">
        {/* Section label */}
        <motion.div
          ref={headerRef}
          className="flex items-center gap-5 mb-20"
          initial={{ opacity: 0, x: -40 }}
          animate={headerInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="w-16 h-px bg-gold/30" />
          <span className="text-gold/40 text-[11px] tracking-[0.5em] uppercase">Hakkımızda</span>
        </motion.div>

        {/* Two column editorial layout */}
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-16 md:gap-28 items-start">
          {/* Left: Big editorial headline */}
          <div>
            <div className="overflow-hidden mb-4">
              <motion.h2
                className="text-[clamp(2.8rem,5.5vw,5rem)] font-serif font-bold leading-[1.1]"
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
                className="text-[clamp(2.8rem,5.5vw,5rem)] font-serif font-bold leading-[1.1]"
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
              >
                <span className="gold-text italic font-normal">Gücünü</span> Yanınıza Alın
              </motion.h2>
            </div>

            {/* Decorative gold line */}
            <motion.div
              className="w-20 h-px bg-gradient-to-r from-gold/50 to-transparent mb-10"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              style={{ transformOrigin: "left" }}
            />

            {/* Year badge */}
            <motion.div
              className="inline-flex items-center gap-3 px-5 py-2.5 border border-gold/10 bg-gold/[0.02]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <span className="text-gold text-2xl font-serif font-bold">2016</span>
              <span className="text-muted text-xs tracking-wider uppercase">Yılından Bu Yana</span>
            </motion.div>
          </div>

          {/* Right: Description text */}
          <div className="md:pt-8">
            <motion.p
              className="text-foreground/80 text-base md:text-lg leading-[2] mb-8 font-light"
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
              className="text-muted text-sm leading-[2] font-light"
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

        {/* Values cards */}
        <div className="grid md:grid-cols-3 gap-4 mt-28">
          {values.map((value, i) => (
            <motion.div
              key={value.number}
              className="glass-card group p-8 md:p-10 rounded-2xl"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.23, 1, 0.32, 1] }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--spotlight-x", `${e.clientX - rect.left}px`);
                e.currentTarget.style.setProperty("--spotlight-y", `${e.clientY - rect.top}px`);
              }}
            >
              {/* Number */}
              <span className="text-gold/10 text-[80px] font-serif font-bold absolute -top-2 right-4 leading-none select-none group-hover:text-gold/[0.08] transition-colors duration-700">
                {value.number}
              </span>

              {/* Top gold accent line */}
              <div className="w-8 h-px bg-gold/30 mb-8 group-hover:w-12 transition-all duration-500" />

              <h3 className="text-lg font-serif font-semibold mb-4 group-hover:text-gold transition-colors duration-500">
                {value.title}
              </h3>
              <p className="text-foreground/50 text-sm leading-[1.8] font-light relative z-10">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
