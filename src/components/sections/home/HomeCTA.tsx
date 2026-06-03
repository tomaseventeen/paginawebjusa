"use client";

import { SectionTag } from "@/components/ui/SectionTag";
import { HOME_CTA_CARDS } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function HomeCTA() {
  return (
    <section className="section-padding topo-section-bg">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <SectionTag>Siguiente paso</SectionTag>
          <h2 className="font-display mt-4 text-3xl font-bold uppercase tracking-wide text-jusa-navy md:text-4xl dark:text-jusa-light">
            ¿Tu proyecto en el mapa?
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {HOME_CTA_CARDS.map((card, i) => (
            <Reveal key={card.href} transition={{ delay: i * 0.1 }}>
              <Link
                href={card.href}
                className="group relative flex h-full flex-col overflow-hidden border-2 border-jusa-navy bg-jusa-navy p-8 text-white shadow-[6px_6px_0_0_#d4642a] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-[3px_3px_0_0_#d4642a] dark:border-jusa-accent dark:shadow-[6px_6px_0_0_#a8c256]"
              >
                <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-jusa-amber/20" />
                <span className="font-mono text-xs text-jusa-amber">0{i + 1}</span>
                <h3 className="font-display mt-2 text-xl font-bold uppercase">{card.title}</h3>
                <p className="mt-3 flex-1 text-sm text-jusa-light/75">{card.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-jusa-accent group-hover:text-jusa-amber">
                  {card.label}
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
