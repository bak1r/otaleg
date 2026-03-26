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
    <section className="relative py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.p
          className="text-center text-muted/40 text-xs tracking-[0.4em] uppercase mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Güvenilir İş Ortaklarımız
        </motion.p>

        {/* Infinite scroll marquee */}
        <div className="overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

          <motion.div
            className="flex gap-12 items-center"
            animate={{ x: [0, -1200] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            {[...clients, ...clients, ...clients].map((client, i) => (
              <span
                key={`${client}-${i}`}
                className="text-muted/30 text-lg font-serif whitespace-nowrap hover:text-gold/50 transition-colors duration-300"
              >
                {client}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
