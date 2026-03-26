"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const teamMembers = [
  {
    name: "Av. Aydın TAY",
    title: "Kurucu Ortak",
    subtitle: "Kıdemli Avukat",
    specialties: ["Ticaret Hukuku", "Şirketler Hukuku", "Ceza Hukuku"],
    initial: "AT",
    accent: "from-gold/20 to-gold/5",
  },
  {
    name: "Av. Gamze OYKUN",
    title: "Kıdemli Avukat",
    subtitle: "",
    specialties: ["Aile Hukuku", "İş Hukuku"],
    initial: "GO",
    accent: "from-gold/15 to-transparent",
  },
  {
    name: "Av. Hazal ALTAY",
    title: "Kıdemli Avukat",
    subtitle: "EN / FR",
    specialties: ["KVKK", "Bilişim Hukuku", "Fikri Mülkiyet"],
    initial: "HA",
    accent: "from-gold/15 to-transparent",
  },
  {
    name: "Av. Hasan YÜREKLİ",
    title: "Kıdemli Avukat",
    subtitle: "",
    specialties: ["İcra & İflas", "Bankacılık Hukuku"],
    initial: "HY",
    accent: "from-gold/15 to-transparent",
  },
  {
    name: "Av. Murat KOLSUZ",
    title: "Kıdemli Avukat",
    subtitle: "",
    specialties: ["Ceza Hukuku", "İdare Hukuku"],
    initial: "MK",
    accent: "from-gold/15 to-transparent",
  },
  {
    name: "Av. Eren DEMİRCİOĞLU",
    title: "Kıdemli Avukat",
    subtitle: "",
    specialties: ["Ticaret Hukuku", "Enerji Hukuku"],
    initial: "ED",
    accent: "from-gold/15 to-transparent",
  },
];

export default function TeamSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="ekip" className="relative py-20 md:py-44 mesh-deep overflow-hidden">
      <div className="section-divider" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 md:pt-32">
        {/* Header */}
        <div ref={headerRef} className="grid md:grid-cols-2 gap-12 mb-20 md:mb-28">
          <div>
            <motion.div
              className="flex items-center gap-5 mb-8"
              initial={{ opacity: 0, x: -40 }}
              animate={headerInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
            >
              <span className="w-16 h-px bg-gold/30" />
              <span className="text-gold/40 text-[11px] tracking-[0.5em] uppercase">Ekibimiz</span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h2
                className="text-[clamp(2.5rem,5vw,4.5rem)] font-serif font-bold leading-[1.1]"
                initial={{ y: "100%" }}
                animate={headerInView ? { y: "0%" } : {}}
                transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
              >
                Uzman <span className="gold-text italic font-normal">Kadromuz</span>
              </motion.h2>
            </div>
          </div>

          <motion.div
            className="flex items-end"
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <p className="text-muted text-sm md:text-base leading-[1.8] font-light max-w-md">
              Her biri alanında uzmanlaşmış avukat kadromuz, müvekkillerimizin
              haklarını en etkin şekilde savunmak için çalışmaktadır.
            </p>
          </motion.div>
        </div>

        {/* Team grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.name}
              className="glass-card group p-8 md:p-10 rounded-2xl relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.23, 1, 0.32, 1] }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--spotlight-x", `${e.clientX - rect.left}px`);
                e.currentTarget.style.setProperty("--spotlight-y", `${e.clientY - rect.top}px`);
              }}
            >
              {/* Background initial watermark */}
              <span className="absolute -top-6 -right-2 text-[140px] font-serif font-bold text-white/[0.015] group-hover:text-gold/[0.03] transition-colors duration-1000 leading-none select-none pointer-events-none">
                {member.initial}
              </span>

              {/* Avatar circle */}
              <div className="relative w-16 h-16 mb-8">
                <div className={`w-full h-full rounded-full bg-gradient-to-br ${member.accent} flex items-center justify-center border border-gold/10 group-hover:border-gold/30 transition-all duration-700`}>
                  <span className="text-gold/70 font-serif text-lg font-bold group-hover:text-gold transition-colors duration-500">
                    {member.initial}
                  </span>
                </div>
                {/* Glow ring on hover */}
                <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{ boxShadow: "0 0 20px rgba(201,168,76,0.1)" }}
                />
              </div>

              {/* Name */}
              <h3 className="text-lg font-semibold mb-1 group-hover:text-gold transition-colors duration-500">
                {member.name}
              </h3>

              {/* Title */}
              <div className="flex items-center gap-2 mb-6">
                <p className="text-gold/40 text-sm">{member.title}</p>
                {member.subtitle && (
                  <>
                    <span className="w-1 h-1 bg-gold/20 rounded-full" />
                    <span className="text-gold/30 text-xs tracking-wider">{member.subtitle}</span>
                  </>
                )}
              </div>

              {/* Specialties */}
              <div className="flex flex-wrap gap-2">
                {member.specialties.map((s) => (
                  <span
                    key={s}
                    className="text-[11px] text-foreground/40 px-3 py-1.5 border border-white/[0.04] group-hover:border-gold/10 group-hover:text-muted/70 transition-all duration-500"
                  >
                    {s}
                  </span>
                ))}
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-gold via-gold-light to-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
