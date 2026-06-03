"use client";

import { StatsBar } from "@/components/sections/StatsBar";

export function HomeStats() {
  return (
    <section className="relative border-y-4 border-jusa-navy bg-jusa-navy py-16 dark:border-jusa-accent/30">
      <div className="caution-stripe absolute left-0 right-0 top-0 h-1" />
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <StatsBar light />
      </div>
      <div className="caution-stripe absolute bottom-0 left-0 right-0 h-1" />
    </section>
  );
}
