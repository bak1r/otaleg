"use client";

export default function HeroSection() {
  return (
    <section className="relative min-h-[110vh] flex items-center justify-center overflow-hidden mesh-hero">
      <style>{`
        @keyframes heroFadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes heroReveal { from { transform: translateY(130%); } to { transform: translateY(0%); } }
        @keyframes heroLineScale { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes heroLineScaleY { from { transform: scaleY(0); } to { transform: scaleY(1); } }
        @keyframes heroLetterSpace { from { letter-spacing: 0.8em; opacity: 0; } to { letter-spacing: 0.5em; opacity: 1; } }
        @keyframes starPulse { 0%, 100% { opacity: 0; transform: scale(0.3); } 50% { opacity: 0.8; transform: scale(1.2); } }
        @keyframes scrollLine { 0%, 100% { transform: scaleY(0.3); opacity: 0.2; } 50% { transform: scaleY(1); opacity: 0.5; } }

        .hero-vline { animation: heroLineScaleY 1.5s cubic-bezier(0.76,0,0.24,1) 2.2s both; }
        .hero-overline { animation: heroLetterSpace 1s ease 2.5s both; }
        .hero-line-l { animation: heroLineScale 0.8s ease-out 2.7s both; transform-origin: right; }
        .hero-line-r { animation: heroLineScale 0.8s ease-out 2.7s both; transform-origin: left; }
        .hero-h1-1 { animation: heroReveal 1s cubic-bezier(0.76,0,0.24,1) 2.5s both; }
        .hero-h1-2 { animation: heroReveal 1s cubic-bezier(0.76,0,0.24,1) 2.65s both; }
        .hero-sep { animation: heroLineScale 0.8s ease 2.9s both; transform-origin: center; }
        .hero-sub { animation: heroFadeInUp 0.8s ease 3s both; }
        .hero-cta { animation: heroFadeInUp 0.8s ease 3.2s both; }
        .hero-scroll { animation: heroFadeInUp 0.5s ease 3.8s both; }
        .hero-scroll-line { animation: scrollLine 3s ease-in-out infinite; transform-origin: top; }
        .hero-star { animation: starPulse var(--dur) ease-in-out var(--delay) infinite; }
        .hero-lamp { animation: heroFadeInUp 1.5s ease 2.2s both; }
      `}</style>

      {/* Aurora animated background */}
      <div className="absolute inset-0 aurora opacity-60" />

      {/* Dot grid */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(212,175,55,0.5) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Orbs */}
      <div className="orb orb-purple orb-animate-1 w-[700px] h-[700px] -top-[15%] -left-[20%]" />
      <div className="orb orb-blue orb-animate-2 w-[600px] h-[600px] top-[20%] -right-[15%]" />
      <div className="orb orb-gold orb-animate-2 w-[500px] h-[500px] bottom-[0%] left-[20%]" />
      <div className="orb orb-teal orb-animate-1 w-[400px] h-[400px] top-[50%] left-[0%]" />

      {/* CSS-only star particles */}
      {[
        { x: "12%", y: "18%", s: 4, d: "5s", dl: "0s" },
        { x: "82%", y: "12%", s: 3, d: "6s", dl: "1.2s" },
        { x: "22%", y: "72%", s: 3, d: "5.5s", dl: "0.6s" },
        { x: "72%", y: "58%", s: 3, d: "6.5s", dl: "2s" },
        { x: "48%", y: "25%", s: 4, d: "5s", dl: "2.8s" },
        { x: "92%", y: "42%", s: 3, d: "7s", dl: "0.8s" },
        { x: "58%", y: "82%", s: 3, d: "6s", dl: "3.2s" },
        { x: "38%", y: "8%", s: 4, d: "5s", dl: "0.3s" },
      ].map((star, i) => (
        <div
          key={i}
          className="absolute rounded-full hero-star"
          style={{
            left: star.x, top: star.y, width: star.s, height: star.s,
            background: "radial-gradient(circle, rgba(212,175,55,0.8) 0%, transparent 70%)",
            "--dur": star.d, "--delay": star.dl,
          } as React.CSSProperties}
        />
      ))}

      {/* Gold accent lines */}
      <div className="absolute left-[5%] top-0 w-px h-full hero-vline"
        style={{ background: "linear-gradient(180deg, transparent, rgba(212,175,55,0.12) 30%, rgba(212,175,55,0.12) 70%, transparent)" }}
      />
      <div className="absolute right-[5%] top-0 w-px h-full hero-vline"
        style={{ background: "linear-gradient(180deg, transparent, rgba(212,175,55,0.12) 30%, rgba(212,175,55,0.12) 70%, transparent)", animationDelay: "4.7s" }}
      />

      {/* Lamp glow */}
      <div className="absolute top-[15%] left-1/2 -translate-x-1/2 hero-lamp">
        <div className="relative">
          <div className="w-px h-24 bg-gradient-to-b from-gold/60 via-gold/30 to-transparent mx-auto" />
          <div className="w-[600px] md:w-[900px] h-[300px] mx-auto -mt-2"
            style={{
              background: "conic-gradient(from 0deg at 50% 0%, transparent 25%, rgba(212,175,55,0.10) 40%, rgba(212,175,55,0.18) 50%, rgba(212,175,55,0.10) 60%, transparent 75%)",
              filter: "blur(30px)",
            }}
          />
        </div>
      </div>

      {/* Content — all CSS animations */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto pt-28 md:pt-16">
        {/* Overline */}
        <div className="flex items-center justify-center gap-5 mb-12">
          <div className="h-px bg-gradient-to-r from-transparent via-gold/50 to-gold/30 w-20 hero-line-l" />
          <span className="text-gold/70 text-[11px] md:text-xs tracking-[0.5em] uppercase font-semibold hero-overline">
            2016&apos;dan Beri Güvenilir Hukuki Danışmanlık
          </span>
          <div className="h-px bg-gradient-to-l from-transparent via-gold/50 to-gold/30 w-20 hero-line-r" />
        </div>

        {/* Headline line 1 */}
        <div className="overflow-hidden mb-2">
          <h1 className="text-[clamp(3.5rem,9vw,9rem)] font-serif font-bold leading-[1.02] tracking-[-0.02em] glow-gold hero-h1-1">
            Adaletin <span className="gold-text italic font-normal">Gücü</span>
          </h1>
        </div>

        {/* Headline line 2 */}
        <div className="overflow-hidden mb-12">
          <h1 className="text-[clamp(3.5rem,9vw,9rem)] font-serif font-bold leading-[1.02] tracking-[-0.02em] glow-gold hero-h1-2">
            Yanınızda
          </h1>
        </div>

        {/* Gold separator */}
        <div className="w-24 h-px mx-auto mb-10 hero-sep"
          style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }}
        />

        {/* Subtitle */}
        <p className="text-foreground/80 text-base md:text-lg max-w-xl mx-auto leading-[1.9] mb-16 hero-sub">
          Evrensel adalet ilkeleri merkezinde, stratejik ve çözüm odaklı hukuki
          danışmanlık. İstanbul Etiler&apos;de uzman kadromuzla hizmetinizdeyiz.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 hero-cta">
          <a href="#iletisim" className="btn-primary">Danışmanlık</a>
          <a href="#hizmetler" className="btn-secondary">Hizmetlerimiz</a>
        </div>
      </div>

      {/* Scroll line */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hero-scroll">
        <div className="w-px h-12 bg-gradient-to-b from-gold/40 to-transparent hero-scroll-line" />
      </div>
    </section>
  );
}
