"use client";

import { useEffect, useState } from "react";

export default function IntroAnimation() {
  const [phase, setPhase] = useState<"intro" | "split" | "done">("intro");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const t1 = setTimeout(() => setPhase("split"), 2200);
    const t2 = setTimeout(() => {
      setPhase("done");
      document.body.style.overflow = "";
    }, 3000);
    return () => { clearTimeout(t1); clearTimeout(t2); document.body.style.overflow = ""; };
  }, []);

  if (phase === "done") return null;

  return (
    <div className="fixed inset-0 z-[10000]" style={{ opacity: phase === "split" ? undefined : 1 }}>
      <style>{`
        @keyframes slideLeft { to { transform: translateX(-100%); } }
        @keyframes slideRight { to { transform: translateX(100%); } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.5); } to { opacity: 1; transform: scale(1); } }
        @keyframes glowPulse { from { transform: scale(0); opacity: 0; } 60% { transform: scale(1.5); opacity: 1; } to { transform: scale(1.2); opacity: 0.8; } }
        @keyframes introFadeOut { from { opacity: 1; } to { opacity: 0; } }

        .intro-left { transform: translateX(0); }
        .intro-right { transform: translateX(0); }
        .intro-left.split { animation: slideLeft 0.7s cubic-bezier(0.76,0,0.24,1) forwards; }
        .intro-right.split { animation: slideRight 0.7s cubic-bezier(0.76,0,0.24,1) forwards; }
        .intro-glow { animation: glowPulse 1.5s ease-out 0.2s both; }
        .intro-logo { animation: scaleIn 0.8s cubic-bezier(0.23,1,0.32,1) 0.3s both; }
        .intro-letter { animation: fadeInUp 0.5s cubic-bezier(0.76,0,0.24,1) both; }
        .intro-sub { animation: fadeIn 0.4s ease 1.4s both; }
        .intro-est { animation: fadeIn 0.4s ease 1.7s both; }
        .intro-flash { animation: fadeIn 0.3s ease both, introFadeOut 0.4s ease 0.3s both; }
        .intro-wrapper.fading { animation: introFadeOut 0.4s ease forwards; }
      `}</style>

      <div className={`fixed inset-0 z-[10000] ${phase === "split" ? "fading intro-wrapper" : "intro-wrapper"}`}
        style={{ animationDelay: phase === "split" ? "0.6s" : undefined }}>
        {/* Left half */}
        <div className={`absolute top-0 left-0 w-1/2 h-full bg-[#0a0b10] intro-left ${phase === "split" ? "split" : ""}`}>
          <div className="absolute right-0 top-[15%] bottom-[15%] w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent" />
        </div>

        {/* Right half */}
        <div className={`absolute top-0 right-0 w-1/2 h-full bg-[#0a0b10] intro-right ${phase === "split" ? "split" : ""}`}>
          <div className="absolute left-0 top-[15%] bottom-[15%] w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent" />
        </div>

        {/* Center content */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <div className="flex flex-col items-center">
            {/* Ambient glow */}
            <div className="absolute w-[300px] h-[300px] rounded-full intro-glow"
              style={{ background: "radial-gradient(circle, rgba(212,175,55,0.1) 0%, transparent 60%)" }}
            />

            {/* Logo */}
            <img
              src="/logo-icon-hq.png"
              alt="OTA"
              className="w-16 h-20 md:w-20 md:h-24 object-contain relative z-10 mb-6 intro-logo"
            />

            {/* OTA text */}
            <div className="flex items-center gap-0.5 relative z-10 overflow-hidden">
              {"OTA".split("").map((letter, i) => (
                <span
                  key={i}
                  className="text-4xl md:text-6xl font-serif tracking-[0.3em] font-semibold gold-text intro-letter"
                  style={{ animationDelay: `${0.9 + i * 0.08}s` }}
                >
                  {letter}
                </span>
              ))}
            </div>

            {/* HUKUK BÜROSU */}
            <div className="flex items-center gap-3 mt-3 relative z-10 intro-sub">
              <span className="w-5 h-px bg-gold/40" />
              <span className="text-[10px] md:text-xs tracking-[0.5em] text-gold/50 uppercase font-medium">Hukuk Bürosu</span>
              <span className="w-5 h-px bg-gold/40" />
            </div>

            {/* Est. year */}
            <span className="text-[10px] text-gold/30 tracking-[0.4em] mt-4 relative z-10 intro-est">
              EST. 2016 — İSTANBUL
            </span>
          </div>
        </div>

        {/* Gold flash on split */}
        {phase === "split" && (
          <div className="absolute inset-0 z-[5] intro-flash"
            style={{ background: "radial-gradient(ellipse at center, rgba(212,175,55,0.08) 0%, transparent 60%)" }}
          />
        )}
      </div>
    </div>
  );
}
