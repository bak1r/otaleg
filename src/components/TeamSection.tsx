"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const teamMembers = [
  {
    name: "Av. Aydın TAY",
    title: "Kurucu Ortak",
    subtitle: "Kıdemli Avukat",
    specialties: ["Ticaret Hukuku", "Şirketler Hukuku", "Ceza Hukuku"],
    color: "from-gold/20 via-gold/5 to-transparent",
  },
  {
    name: "Av. Gamze OYKUN",
    title: "Kıdemli Avukat",
    subtitle: "",
    specialties: ["Aile Hukuku", "İş Hukuku"],
    color: "from-purple-500/10 via-transparent to-transparent",
  },
  {
    name: "Av. Hazal ALTAY",
    title: "Kıdemli Avukat",
    subtitle: "EN / FR",
    specialties: ["KVKK", "Bilişim Hukuku", "Fikri Mülkiyet"],
    color: "from-blue-500/10 via-transparent to-transparent",
  },
  {
    name: "Av. Hasan YÜREKLİ",
    title: "Kıdemli Avukat",
    subtitle: "",
    specialties: ["İcra & İflas", "Bankacılık Hukuku"],
    color: "from-teal-500/10 via-transparent to-transparent",
  },
  {
    name: "Av. Murat KOLSUZ",
    title: "Kıdemli Avukat",
    subtitle: "",
    specialties: ["Ceza Hukuku", "İdare Hukuku"],
    color: "from-indigo-500/10 via-transparent to-transparent",
  },
  {
    name: "Av. Eren DEMİRCİOĞLU",
    title: "Kıdemli Avukat",
    subtitle: "",
    specialties: ["Ticaret Hukuku", "Enerji Hukuku"],
    color: "from-amber-500/10 via-transparent to-transparent",
  },
  {
    name: "Av. Ömer Faruk SAĞLAM",
    title: "Avukat",
    subtitle: "",
    specialties: [],
    color: "from-emerald-500/10 via-transparent to-transparent",
  },
  {
    name: "Av. Fevzi KÖSEOĞLU",
    title: "Avukat",
    subtitle: "",
    specialties: [],
    color: "from-rose-500/10 via-transparent to-transparent",
  },
  {
    name: "Stj. Av. Bedirhan Arjin AYDIN",
    title: "Stajyer Avukat",
    subtitle: "",
    specialties: [],
    color: "from-cyan-500/10 via-transparent to-transparent",
  },
  {
    name: "Serdar Azat TAY",
    title: "Katip / İşlemci",
    subtitle: "",
    specialties: [],
    color: "from-slate-400/10 via-transparent to-transparent",
  },
  {
    name: "Hatice Yeşim GÜRBÜZ",
    title: "Sekreter",
    subtitle: "",
    specialties: [],
    color: "from-pink-400/10 via-transparent to-transparent",
  },
];

function ScaleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 3v18M5 8l7-5 7 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 8l2 8h0a3 3 0 0 0 6 0h0l-2-8M15 8l-2 8h0a3 3 0 0 0 6 0h0l2-8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function TeamSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="ekip" className="relative py-20 md:py-44 mesh-deep overflow-hidden">
      <div className="section-divider" />

      {/* Ambient orbs */}
      <div className="orb orb-purple orb-animate-2 w-[400px] h-[400px] top-[20%] -right-[10%] opacity-40" />
      <div className="orb orb-blue w-[300px] h-[300px] bottom-[10%] left-[5%] opacity-30" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 md:pt-32 relative z-10">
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
                className="text-[clamp(2.8rem,5.5vw,5rem)] font-serif font-bold leading-[1.08] glow-gold"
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
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.name}
              className="glass-card group rounded-2xl relative overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.23, 1, 0.32, 1] }}
            >
              {/* Top gradient accent bar — each card unique color */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${member.color} opacity-60`} />

              <div className="p-8 md:p-9">
                {/* Icon + badge row */}
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/10 to-transparent border border-gold/10 flex items-center justify-center group-hover:border-gold/25 group-hover:from-gold/15 transition-all duration-500">
                    <ScaleIcon className="w-5 h-5 text-gold/50 group-hover:text-gold/80 transition-colors duration-500" />
                  </div>
                  {i === 0 && (
                    <span className="text-[10px] tracking-wider uppercase text-gold/50 bg-gold/[0.06] px-3 py-1 rounded-full border border-gold/10">
                      Kurucu
                    </span>
                  )}
                </div>

                {/* Name */}
                <h3 className="text-[17px] font-semibold mb-1.5 group-hover:text-gold transition-colors duration-500">
                  {member.name}
                </h3>

                {/* Title */}
                <div className="flex items-center gap-2 mb-5">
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
                      className="text-[11px] text-foreground/45 px-3 py-1.5 bg-white/[0.02] border border-white/[0.04] rounded-lg group-hover:border-gold/10 group-hover:text-foreground/60 transition-all duration-500"
                    >
                      {s}
                    </span>
                  ))}
                </div>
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
