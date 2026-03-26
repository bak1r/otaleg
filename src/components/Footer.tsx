"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img src="/logo-icon.png" alt="OTA Hukuk" className="w-12 h-14 object-contain" />
              <div>
                <span className="text-foreground font-serif text-2xl tracking-[0.25em] font-bold">
                  OTA
                </span>
                <span className="text-gold/70 text-[10px] tracking-[0.35em] block mt-0.5 uppercase font-sans font-semibold">
                  Hukuk Bürosu
                </span>
              </div>
            </div>
            <p className="text-muted/60 text-sm leading-relaxed max-w-sm">
              Evrensel adalet ilkeleri merkezinde, güvenilir, şeffaf ve çözüm
              odaklı hukuki hizmet. 2016&apos;dan bu yana İstanbul&apos;da.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-gold/60 text-xs tracking-[0.3em] uppercase mb-6">
              Hızlı Erişim
            </h4>
            <nav className="space-y-3">
              {[
                { label: "Hakkımızda", href: "#hakkimizda" },
                { label: "Hizmetlerimiz", href: "#hizmetler" },
                { label: "Ekibimiz", href: "#ekip" },
                { label: "İletişim", href: "#iletisim" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-muted/60 text-sm hover:text-gold transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold/60 text-xs tracking-[0.3em] uppercase mb-6">
              İletişim
            </h4>
            <div className="space-y-3 text-muted/60 text-sm">
              <p>+90 (212) 830 30 81</p>
              <p>info@otalegal.com</p>
              <p>Etiler, Beşiktaş / İstanbul</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted/40 text-xs">
            &copy; {new Date().getFullYear()} OTA Hukuk Bürosu. Tüm hakları
            saklıdır.
          </p>
          <div className="flex gap-6">
            {[
              { label: "LinkedIn", href: "https://www.linkedin.com/company/otahukuk" },
              { label: "Instagram", href: "https://www.instagram.com/otahukuk/" },
              { label: "Facebook", href: "https://www.facebook.com/OtaLegal/" },
              { label: "X", href: "https://x.com/otahukuk" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted/40 text-xs hover:text-gold transition-colors duration-300"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Large background OTA text */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[20vw] font-serif font-bold text-white/[0.01] leading-none select-none pointer-events-none"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        OTA
      </motion.div>
    </footer>
  );
}
