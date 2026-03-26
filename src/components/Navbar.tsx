"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "#hakkimizda", label: "Hakkımızda" },
  { href: "#hizmetler", label: "Hizmetlerimiz" },
  { href: "#ekip", label: "Ekibimiz" },
  { href: "#iletisim", label: "İletişim" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);

      // Track active section
      const sections = ["iletisim", "ekip", "hizmetler", "hakkimizda"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(id);
            break;
          }
        }
      }
      if (window.scrollY < 400) setActiveSection("");
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-[1000]"
        initial={{ y: -120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 4.5, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* ═══ TOP MICRO BAR ═══ */}
        <div className={`bg-[#0c0d15]/90 backdrop-blur-md border-b border-gold/[0.06] transition-all duration-500 overflow-hidden ${scrolled ? "h-0 border-b-0" : "h-10"}`}>
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-10">
            {/* Social icons */}
            <div className="flex items-center gap-0.5">
              {[
                { href: "https://www.linkedin.com/company/otahukuk", icon: "M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.2 1.4-2.2 2.9v5.7H9.4V9h3.4v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.3zM5.3 7.4A2.1 2.1 0 1 1 5.3 3.3a2.1 2.1 0 0 1 0 4.2zm1.8 13H3.6V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.5C0 23.2.8 24 1.8 24h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z" },
                { href: "https://www.instagram.com/otahukuk/", icon: "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8 0 3.2 0 3.6-.1 4.8-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1-3.2 0-3.6 0-4.8-.1-3.3-.1-4.8-1.7-4.9-4.9-.1-1.3-.1-1.6-.1-4.8 0-3.2 0-3.6.1-4.8.1-3.2 1.7-4.8 4.9-4.9 1.3-.1 1.6-.1 4.8-.1zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2 0 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 0-1.2.1-1.7.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z" },
                { href: "https://www.facebook.com/OtaLegal/", icon: "M24 12.1c0-6.6-5.4-12-12-12S0 5.4 0 12.1c0 6 4.4 11 10.1 11.9v-8.4H7.1v-3.5h3v-2.6c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3H15.8c-1.5 0-2 .9-2 1.9v2.2h3.3l-.5 3.5h-2.8v8.4C19.6 23 24 18 24 12.1z" },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center text-gold/50 hover:text-gold transition-colors duration-300 rounded-full hover:bg-gold/5">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5"><path d={s.icon}/></svg>
                </a>
              ))}
            </div>
            {/* Contact info */}
            <div className="flex items-center gap-3 sm:gap-5 text-[10px] sm:text-[11px] tracking-wide">
              <a href="tel:+902128303081" className="flex items-center gap-1.5 text-foreground/60 hover:text-gold transition-colors duration-300">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3 h-3 shrink-0"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.1 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span className="whitespace-nowrap">(212) 830 30 81</span>
              </a>
              <span className="hidden sm:block w-px h-3 bg-gold/10" />
              <a href="mailto:info@otalegal.com" className="hidden sm:flex items-center gap-1.5 text-foreground/60 hover:text-gold transition-colors duration-300">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3 h-3 shrink-0"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                info@otalegal.com
              </a>
            </div>
          </div>
        </div>

        {/* ═══ MAIN NAV ═══ */}
        <div className={`transition-all duration-500 ${
          scrolled
            ? "bg-[#0a0b14]/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.5)] border-b border-gold/[0.08]"
            : "bg-[#0c0d18]/60 backdrop-blur-md border-b border-white/[0.03]"
        }`}>
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-[68px]">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3.5 group">
              <img src="/logo-icon.png" alt="OTA Hukuk" className="w-8 h-10 sm:w-9 sm:h-11 object-contain group-hover:drop-shadow-[0_0_10px_rgba(201,168,76,0.25)] transition-all duration-500" />
              <div className="flex flex-col leading-none">
                <span className="text-foreground font-serif text-[16px] sm:text-[19px] tracking-[0.2em] font-medium">OTA</span>
                <span className="text-gold/40 text-[7px] sm:text-[8px] tracking-[0.3em] sm:tracking-[0.35em] uppercase font-sans font-light mt-0.5">Hukuk Bürosu</span>
              </div>
            </a>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative px-5 py-2 text-[13px] tracking-[0.05em] font-light rounded-full transition-all duration-400 ${
                    activeSection === link.href.slice(1)
                      ? "text-gold bg-gold/[0.06]"
                      : "text-foreground/55 hover:text-foreground/90 hover:bg-white/[0.02]"
                  }`}
                >
                  {link.label}
                </a>
              ))}

              {/* CTA */}
              <a href="tel:+902128303081" className="btn-nav ml-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.1 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Bizi Arayın
              </a>
            </div>

            {/* Mobile menu btn */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2">
              <motion.div className="flex flex-col gap-[5px]">
                <motion.span className="w-5 h-px bg-gold block origin-center" animate={menuOpen ? { rotate: 45, y: 3 } : { rotate: 0, y: 0 }} />
                <motion.span className="w-3.5 h-px bg-gold/60 block" animate={menuOpen ? { opacity: 0 } : { opacity: 1 }} />
                <motion.span className="w-5 h-px bg-gold block origin-center" animate={menuOpen ? { rotate: -45, y: -3 } : { rotate: 0, y: 0 }} />
              </motion.div>
            </button>
          </div>
        </div>
      </motion.header>

      {/* ═══ MOBILE MENU ═══ */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div className="fixed inset-0 z-[999] bg-[#050505]/98 backdrop-blur-3xl flex items-center justify-center"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            <nav className="flex flex-col items-center gap-6">
              {navLinks.map((link, i) => (
                <motion.a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
                  className="text-3xl font-serif text-foreground/80 hover:text-gold transition-colors font-light tracking-wide"
                  initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}>
                  {link.label}
                </motion.a>
              ))}
              <motion.div className="w-10 h-px bg-gold/20 my-3" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.4 }} />
              <motion.a href="tel:+902128303081" className="btn-primary" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                Bizi Arayın
              </motion.a>
              <motion.div className="flex gap-3 mt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
                {[
                  { href: "https://www.linkedin.com/company/otahukuk", label: "in" },
                  { href: "https://www.instagram.com/otahukuk/", label: "ig" },
                  { href: "https://www.facebook.com/OtaLegal/", label: "fb" },
                ].map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center border border-gold/15 rounded-full text-gold/50 hover:text-gold hover:border-gold/40 text-xs transition-all duration-300">
                    {s.label}
                  </a>
                ))}
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
