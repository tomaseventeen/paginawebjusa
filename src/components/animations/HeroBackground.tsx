"use client";

import { TopoLines } from "@/components/ui/TopoDecor";

export function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-jusa-navy" aria-hidden>
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a3329] via-jusa-navy to-[#0a100e]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(168,194,86,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_90%_10%,rgba(232,149,47,0.15),transparent_45%)]" />

      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(232,149,47,0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(232,149,47,0.8) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      <TopoLines className="absolute -right-20 top-1/4 h-[70%] w-[120%] text-jusa-accent/40" />

      {[...Array(12)].map((_, i) => (
        <div
          key={`contour-${i}`}
          className="hero-contour absolute rounded-[50%] border border-jusa-accent/25"
          style={{
            left: `${-10 + i * 8}%`,
            top: `${20 + (i % 4) * 18}%`,
            width: `${140 + i * 45}px`,
            height: `${50 + i * 18}px`,
            transform: `rotate(${-8 + i * 3}deg)`,
            animationDelay: `${i * 0.35}s`,
            animationDuration: `${4 + i * 0.4}s`,
          }}
        />
      ))}

      {[...Array(55)].map((_, i) => (
        <div
          key={`pt-${i}`}
          className="hero-lidar-point absolute rounded-full bg-jusa-lime"
          style={{
            width: i % 3 === 0 ? 3 : 2,
            height: i % 3 === 0 ? 3 : 2,
            left: `${5 + (i * 1.9) % 92}%`,
            top: `${8 + (i * 1.4) % 85}%`,
            animationDelay: `${i * 0.12}s`,
            animationDuration: `${2 + (i % 5)}s`,
          }}
        />
      ))}

      {[
        { x: "8%", y: "22%", text: "19°25′57″ N" },
        { x: "72%", y: "18%", text: "99°07′59″ W" },
        { x: "58%", y: "72%", text: "EL. 2,240.00 m" },
        { x: "18%", y: "68%", text: "◉ RTK FIX" },
        { x: "82%", y: "55%", text: "EST. TOTAL" },
      ].map((coord, i) => (
        <div
          key={coord.text}
          className="hero-coord absolute font-mono text-[10px] font-medium text-jusa-amber/90 md:text-xs"
          style={{ left: coord.x, top: coord.y, animationDelay: `${i * 0.6}s` }}
        >
          <span className="rounded-sm border border-jusa-amber/30 bg-jusa-navy/60 px-2 py-0.5 backdrop-blur-sm">
            {coord.text}
          </span>
        </div>
      ))}

      <div className="hero-drift absolute bottom-[18%] right-[8%] hidden lg:block">
        <svg width="100" height="120" viewBox="0 0 100 120" fill="none" className="opacity-50">
          <line x1="50" y1="20" x2="50" y2="100" stroke="#e8952f" strokeWidth="2" />
          <polygon points="50,8 42,22 58,22" fill="#d4642a" />
          <line x1="50" y1="100" x2="20" y2="100" stroke="#a8c256" strokeWidth="1.5" opacity="0.7" />
          <line x1="50" y1="100" x2="80" y2="100" stroke="#a8c256" strokeWidth="1.5" opacity="0.7" />
          <circle cx="50" cy="100" r="4" fill="#e8952f" />
        </svg>
      </div>

      <div
        className="hero-drift absolute right-[22%] top-[15%] hidden md:block"
        style={{ animationDuration: "11s" }}
      >
        <svg width="72" height="72" viewBox="0 0 80 80" fill="none" className="opacity-35">
          <rect x="34" y="34" width="12" height="12" rx="2" stroke="#e8952f" strokeWidth="1.5" fill="#152420" />
          <line x1="40" y1="40" x2="12" y2="12" stroke="#a8c256" strokeWidth="1.2" />
          <line x1="40" y1="40" x2="68" y2="12" stroke="#a8c256" strokeWidth="1.2" />
          <line x1="40" y1="40" x2="12" y2="68" stroke="#a8c256" strokeWidth="1.2" />
          <line x1="40" y1="40" x2="68" y2="68" stroke="#a8c256" strokeWidth="1.2" />
          <circle cx="12" cy="12" r="10" stroke="#d4642a" strokeWidth="1" />
          <circle cx="68" cy="12" r="10" stroke="#d4642a" strokeWidth="1" />
          <circle cx="12" cy="68" r="10" stroke="#d4642a" strokeWidth="1" />
          <circle cx="68" cy="68" r="10" stroke="#d4642a" strokeWidth="1" />
        </svg>
      </div>

      <div className="caution-stripe absolute bottom-0 left-0 right-0 h-1.5 opacity-80" />
    </div>
  );
}
