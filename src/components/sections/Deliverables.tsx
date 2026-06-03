"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { DELIVERABLES } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";

export function Deliverables() {
  return (
    <section className="section-padding bg-gradient-to-b from-gray-50 to-white dark:from-jusa-dark/50 dark:to-jusa-navy">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {DELIVERABLES.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} transition={{ delay: i * 0.05 }}>
                <GlassCard className="h-full text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-jusa-blue/10 dark:bg-jusa-accent/10">
                    <Icon className="h-7 w-7 text-jusa-blue dark:text-jusa-accent" />
                  </div>
                  <h3 className="font-semibold text-jusa-navy dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
