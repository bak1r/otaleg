"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote: "OTA Hukuk ekibi, en zor sürecimizde yanımızda oldu. Profesyonel yaklaşımları ve çözüm odaklı çalışma tarzları ile davamızı başarıyla sonuçlandırdılar.",
    author: "Kurumsal Müvekkil",
    company: "İnşaat Sektörü",
    rating: 5,
  },
  {
    quote: "Şirketimizin tüm hukuki süreçlerini güvenle emanet ediyoruz. KVKK uyum sürecimizi eksiksiz yönettiler. Çok memnunuz.",
    author: "Kurumsal Müvekkil",
    company: "Teknoloji Sektörü",
    rating: 5,
  },
  {
    quote: "Aile hukuku alanındaki deneyimleri ve empatik yaklaşımları ile çok zor bir dönemde bize rehberlik ettiler. Sonuç mükemmeldi.",
    author: "Bireysel Müvekkil",
    company: "İstanbul",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 7000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative py-20 md:py-40 overflow-hidden section-deep">
      <div className="section-divider" />

      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.015]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-gold rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-gold rounded-full" />
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 pt-16 md:pt-32 relative z-10">
        {/* Section label */}
        <motion.div
          className="flex items-center justify-center gap-5 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="w-10 h-px bg-gold/20" />
          <span className="text-gold/40 text-[11px] tracking-[0.5em] uppercase">Müvekkil Görüşleri</span>
          <span className="w-10 h-px bg-gold/20" />
        </motion.div>

        {/* Quote container */}
        <div className="relative min-h-[280px] flex items-center justify-center">
          {/* Large quote mark */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-gold/[0.06] text-[200px] font-serif leading-none select-none pointer-events-none">
            &ldquo;
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="text-center px-4"
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.98 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              {/* Stars */}
              <div className="flex items-center justify-center gap-1.5 mb-8">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <svg key={i} viewBox="0 0 20 20" fill="#C9A84C" className="w-4 h-4">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>

              {/* Quote text */}
              <p className="text-xl md:text-2xl lg:text-[26px] font-serif leading-[1.7] text-foreground/85 italic font-light max-w-3xl mx-auto mb-10">
                &ldquo;{testimonials[current].quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center justify-center gap-3">
                <div className="w-8 h-px bg-gold/30" />
                <span className="text-gold text-sm font-medium tracking-wider">
                  {testimonials[current].author}
                </span>
                <span className="text-foreground/20">|</span>
                <span className="text-foreground/40 text-sm font-light">
                  {testimonials[current].company}
                </span>
                <div className="w-8 h-px bg-gold/30" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6 mt-12">
          {/* Prev button */}
          <button onClick={prev} className="w-10 h-10 border border-gold/15 rounded-full flex items-center justify-center text-gold/40 hover:text-gold hover:border-gold/40 hover:bg-gold/5 transition-all duration-300">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><path d="M15 18l-6-6 6-6"/></svg>
          </button>

          {/* Dots */}
          <div className="flex items-center gap-2.5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all duration-500 ${
                  i === current
                    ? "w-8 h-2 bg-gold"
                    : "w-2 h-2 bg-white/15 hover:bg-white/30"
                }`}
              />
            ))}
          </div>

          {/* Next button */}
          <button onClick={next} className="w-10 h-10 border border-gold/15 rounded-full flex items-center justify-center text-gold/40 hover:text-gold hover:border-gold/40 hover:bg-gold/5 transition-all duration-300">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
