"use client";

import { motion } from "framer-motion";

const clients = [
  "NEF İnşaat",
  "Doğa Sigorta",
  "Armis Yatak",
  "ACME Holding",
  "Altur Turizm",
  "Aynes",
  "Birlik Conta",
  "Artemis Halı",
  "Metal Oto",
  "KromTel",
  "Boğaziçi Okulları",
];

export default function ClientsSection() {
  return (
    <section className="relative py-16 md:py-24 mesh-warm overflow-hidden">
      {/* Top/bottom borders */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.p
          className="text-center text-gold/50 text-xs tracking-[0.5em] uppercase mb-10 font-medium"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Güvenilir İş Ortaklarımız
        </motion.p>

        {/* Marquee — daha belirgin */}
        <div className="overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-[#09090f] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-[#09090f] to-transparent z-10" />

          <div className="flex animate-marquee">
            {[...clients, ...clients, ...clients].map((client, i) => (
              <div key={`${client}-${i}`} className="flex items-center gap-8 md:gap-12 mx-4 md:mx-6 shrink-0">
                <span className="text-foreground/40 text-lg md:text-xl font-serif whitespace-nowrap hover:text-gold transition-colors duration-300 font-medium">
                  {client}
                </span>
                <span className="w-1.5 h-1.5 bg-gold/30 rounded-full shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
