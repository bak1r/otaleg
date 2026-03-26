"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 10, suffix: "+", label: "Yıllık Deneyim" },
  { value: 5000, suffix: "+", label: "Başarılı Dava" },
  { value: 50, suffix: "+", label: "Uzman Kadro" },
  { value: 17, suffix: "", label: "Hukuk Alanı" },
];

function Counter({ value, suffix, active }: { value: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    const dur = 2000;
    let startTime: number;
    let rafId: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / dur, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, value]);
  return <>{count.toLocaleString("tr-TR")}{suffix}</>;
}

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-20 md:py-28 mesh-deep overflow-hidden">
      {/* Gold accent borders */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gold/[0.03] rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold gold-text mb-3 leading-none">
                <Counter value={stat.value} suffix={stat.suffix} active={inView} />
              </div>
              <div className="text-foreground/50 text-xs md:text-sm tracking-[0.15em] uppercase font-medium">
                {stat.label}
              </div>
              <div className="w-8 h-px bg-gold/20 mx-auto mt-4" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
