"use client";

import { CornerMarks } from "@/components/ui/TopoDecor";
import { SectionTag } from "@/components/ui/SectionTag";
import { SERVICES } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function HomeServicesPreview() {
  return (
    <section className="section-padding relative overflow-hidden bg-jusa-terrain/10 dark:bg-jusa-terrain/30">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(212,100,42,0.15) 1px, transparent 0)`,
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <SectionTag>Servicios</SectionTag>
            <h2 className="font-display mt-3 text-3xl font-bold uppercase tracking-wide text-jusa-navy md:text-4xl dark:text-jusa-light">
              Tecnología de campo
            </h2>
          </div>
          <Link
            href="/servicios"
            className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-jusa-blue hover:text-jusa-amber"
          >
            Todos los servicios <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.id} transition={{ delay: i * 0.08 }}>
                <Link href={`/servicios#${service.id}`} className="survey-card group block h-full p-6">
                  <CornerMarks />
                  <div className="mb-4 inline-flex border-2 border-jusa-navy/20 bg-jusa-amber/15 p-3 dark:border-jusa-accent/30">
                    <Icon className="h-7 w-7 text-jusa-blue dark:text-jusa-amber" />
                  </div>
                  <h3 className="font-display text-base font-bold uppercase leading-tight text-jusa-navy dark:text-jusa-light">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-jusa-terrain dark:text-jusa-light/70">
                    {service.shortDescription}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs uppercase text-jusa-blue opacity-0 transition-opacity group-hover:opacity-100">
                    Ver ficha →
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
