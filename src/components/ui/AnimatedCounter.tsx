"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  label: string;
  light?: boolean;
}

/** Anima al montarse (usar solo cuando el padre confirma que está visible). */
export function AnimatedCounter({
  value,
  suffix = "",
  label,
  light = false,
}: AnimatedCounterProps) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let rafId = 0;

    const duration = 2200;
    const start = performance.now();

    const tick = (now: number) => {
      if (cancelled) return;
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(value * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [value]);

  const formatted = display.toLocaleString("es-MX");

  return (
    <div className="text-center">
      <p
        className={cn(
          "font-display text-4xl font-extrabold tabular-nums md:text-5xl",
          light ? "text-jusa-amber" : "text-jusa-blue"
        )}
      >
        {formatted}
        <span className={light ? "text-jusa-accent" : "text-jusa-amber"}>{suffix}</span>
      </p>
      <p
        className={cn(
          "mt-2 font-mono text-xs uppercase tracking-wider md:text-sm",
          light ? "text-jusa-light/70" : "text-jusa-terrain dark:text-jusa-light/60"
        )}
      >
        {label}
      </p>
    </div>
  );
}
