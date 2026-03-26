"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-7 h-7">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Ceza Hukuku",
    description: "Ceza davalarında uzman savunma ve stratejik danışmanlık hizmetleri.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-7 h-7">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Aile Hukuku",
    description: "Boşanma, velayet, nafaka ve aile uyuşmazlık çözümleri.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-7 h-7">
        <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4" strokeLinecap="round"/>
      </svg>
    ),
    title: "Ticaret Hukuku",
    description: "Şirketler hukuku, ticari sözleşmeler ve kurumsal danışmanlık.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-7 h-7">
        <path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "İş Hukuku",
    description: "İşçi-işveren uyuşmazlıkları ve sosyal güvenlik hukuku.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-7 h-7">
        <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Bankacılık & Finans",
    description: "Bankacılık hukuku, finansal işlemler ve düzenleyici uyum.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-7 h-7">
        <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4" strokeLinecap="round"/>
      </svg>
    ),
    title: "KVKK & Bilişim",
    description: "Kişisel verilerin korunması, e-ticaret ve bilişim hukuku.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-7 h-7">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="14 2 14 8 20 8"/>
      </svg>
    ),
    title: "İcra & İflas",
    description: "Alacak tahsili, icra takibi ve iflas süreçleri yönetimi.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-7 h-7">
        <path d="M3 21h18M3 7v1a3 3 0 0 0 6 0V7m0 1a3 3 0 0 0 6 0V7m0 1a3 3 0 0 0 6 0V7H3l2-4h14l2 4M5 21V10.87M19 21V10.87" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "İdare Hukuku",
    description: "İdari davalar, kamu ihaleleri ve düzenleyici uyum.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-7 h-7">
        <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Fikri Mülkiyet",
    description: "Marka, patent, telif hakkı tescil ve ihlal davaları.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-7 h-7">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
    title: "Enerji Hukuku",
    description: "Enerji projeleri, lisanslama ve sektörel düzenlemeler.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-7 h-7">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Sigorta & Tahkim",
    description: "Sigorta uyuşmazlıkları ve alternatif uyuşmazlık çözümleri.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-7 h-7">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Vergi Hukuku",
    description: "Vergi danışmanlığı, vergi davaları ve uyuşmazlık çözümü.",
  },
];

function SpotlightCard({
  children,
  index,
}: {
  children: React.ReactNode;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--spotlight-x", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--spotlight-y", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      className="spotlight-card group p-7 md:p-8 cursor-default"
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.06, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function ServicesSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="hizmetler" className="relative py-20 md:py-44 mesh-cool overflow-hidden">
      <div className="section-divider" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 md:pt-32">
        {/* Section header */}
        <div ref={headerRef} className="text-center mb-20 md:mb-28">
          <motion.div
            className="flex items-center justify-center gap-5 mb-8"
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="w-10 h-px bg-gold/20" />
            <span className="text-gold/40 text-[11px] tracking-[0.5em] uppercase">
              Çalışma Alanlarımız
            </span>
            <span className="w-10 h-px bg-gold/20" />
          </motion.div>

          <div className="overflow-hidden">
            <motion.h2
              className="text-[clamp(2.8rem,5.5vw,5rem)] font-serif font-bold leading-[1.08] glow-gold"
              initial={{ y: "100%" }}
              animate={headerInView ? { y: "0%" } : {}}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            >
              Kapsamlı <span className="gold-text italic font-normal">Hukuki</span> Hizmet
            </motion.h2>
          </div>

          <motion.p
            className="text-muted text-sm md:text-base max-w-lg mx-auto mt-6 leading-relaxed font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            17 farklı hukuk alanında uzmanlaşmış ekibimizle, ihtiyacınız olan
            her türlü hukuki desteği sunuyoruz.
          </motion.p>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
          {services.map((service, i) => (
            <SpotlightCard key={service.title} index={i}>
              {/* Icon */}
              <div className="text-gold/50 group-hover:text-gold transition-colors duration-500 mb-5">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-[15px] font-semibold mb-2.5 group-hover:text-gold transition-colors duration-500">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-foreground/50 text-[13px] leading-[1.7] font-light">
                {service.description}
              </p>

              {/* Arrow on hover */}
              <motion.div
                className="mt-4 text-gold/0 group-hover:text-gold/40 transition-all duration-500 text-sm"
              >
                →
              </motion.div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
