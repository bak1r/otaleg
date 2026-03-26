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
          className="text-center text-gold/60 text-xs tracking-[0.5em] uppercase mb-10 font-semibold"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Güvenilir İş Ortaklarımız
        </motion.p>

        {/* Marquee */}
        <div className="overflow-hidden relative">
          {/* Edge masks matching actual background */}
          <div className="absolute left-0 top-0 bottom-0 w-20 md:w-32 z-10" style={{ background: "linear-gradient(to right, var(--color-background), transparent)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-20 md:w-32 z-10" style={{ background: "linear-gradient(to left, var(--color-background), transparent)" }} />

          <div className="flex animate-marquee">
            {[...clients, ...clients, ...clients].map((client, i) => (
              <div key={`${client}-${i}`} className="flex items-center gap-8 md:gap-12 mx-4 md:mx-6 shrink-0">
                <span className="text-foreground/50 text-xl md:text-2xl font-serif whitespace-nowrap hover:text-gold transition-colors duration-300 font-semibold tracking-wide">
                  {client}
                </span>
                <span className="w-1.5 h-1.5 bg-gold/40 rounded-full shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
