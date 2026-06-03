"use client";

import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { STATS } from "@/lib/constants";
import { useEffect, useRef, useState } from "react";

interface StatsBarProps {
  light?: boolean;
  className?: string;
}

/** Un solo observador para toda la franja: los 4 contadores arrancan juntos al hacer scroll */
export function StatsBar({ light = false, className = "" }: StatsBarProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) {
      setInView(true);
      return;
    }

    const markVisible = () => setInView(true);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          markVisible();
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);

    const check = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top < vh * 0.85 && rect.bottom > 40) markVisible();
    };

    check();
    window.addEventListener("scroll", check, { passive: true });
    const interval = window.setInterval(check, 200);
    const stop = window.setTimeout(() => clearInterval(interval), 20000);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", check);
      clearInterval(interval);
      clearTimeout(stop);
    };
  }, []);

  return (
    <div ref={sectionRef} className={className}>
      <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
        {STATS.map((stat, i) => (
          <CounterWhenVisible
            key={stat.label}
            start={inView}
            delay={i * 120}
            value={stat.value}
            suffix={stat.suffix}
            label={stat.label}
            light={light}
          />
        ))}
      </div>
    </div>
  );
}

function CounterWhenVisible({
  start,
  delay,
  value,
  suffix,
  label,
  light,
}: {
  start: boolean;
  delay: number;
  value: number;
  suffix?: string;
  label: string;
  light?: boolean;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!start) return;
    const t = window.setTimeout(() => setReady(true), delay);
    return () => clearTimeout(t);
  }, [start, delay]);

  if (!ready) {
    return (
      <div className="text-center">
        <p
          className={`font-display text-4xl font-extrabold tabular-nums md:text-5xl ${
            light ? "text-jusa-amber" : "text-jusa-blue"
          }`}
        >
          0
          <span className={light ? "text-jusa-accent" : "text-jusa-amber"}>{suffix}</span>
        </p>
        <p
          className={`mt-2 font-mono text-xs uppercase tracking-wider md:text-sm ${
            light ? "text-jusa-light/70" : "text-jusa-terrain dark:text-jusa-light/60"
          }`}
        >
          {label}
        </p>
      </div>
    );
  }

  return (
    <AnimatedCounter value={value} suffix={suffix} label={label} light={light} />
  );
}
