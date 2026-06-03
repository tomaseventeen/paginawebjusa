"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { SERVICES } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";
import { CheckCircle2 } from "lucide-react";

export function Services() {
  return (
    <section className="section-padding topo-section-bg">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="space-y-16">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;

            return (
              <Reveal
                key={service.id}
                id={service.id}
                className={`grid items-start gap-8 lg:grid-cols-2 lg:gap-12 ${
                  !isEven ? "lg:[direction:rtl]" : ""
                }`}
              >
                <div className={!isEven ? "lg:[direction:ltr]" : ""}>
                  <div className="mb-4 inline-flex border-2 border-jusa-blue/30 bg-jusa-amber/15 p-3">
                    <Icon className="h-8 w-8 text-jusa-blue dark:text-jusa-amber" />
                  </div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-jusa-navy md:text-3xl dark:text-jusa-light">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-jusa-terrain dark:text-jusa-light/80">{service.description}</p>

                  <div className="mt-6 space-y-4">
                    <div>
                      <h4 className="font-semibold text-jusa-navy dark:text-white">¿Qué es?</h4>
                      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{service.what}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-jusa-navy dark:text-white">¿Para qué sirve?</h4>
                      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{service.purpose}</p>
                    </div>
                  </div>
                </div>

                <GlassCard className={!isEven ? "lg:[direction:ltr]" : ""}>
                  <h4 className="mb-3 font-semibold text-jusa-navy dark:text-white">Aplicaciones</h4>
                  <ul className="mb-6 grid grid-cols-2 gap-2">
                    {service.applications.map((app) => (
                      <li key={app} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-jusa-blue" />
                        {app}
                      </li>
                    ))}
                  </ul>

                  <h4 className="mb-3 font-semibold text-jusa-navy dark:text-white">
                    {service.benefits ? "Beneficios" : "Ventajas"}
                  </h4>
                  <ul className="space-y-2">
                    {(service.benefits ?? service.advantages).map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-jusa-blue" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {service.extra && (
                    <div className="mt-4 rounded-lg bg-jusa-blue/5 p-3 dark:bg-jusa-accent/10">
                      <p className="text-xs font-medium text-jusa-blue dark:text-jusa-accent">
                        {service.extra.join(" · ")}
                      </p>
                    </div>
                  )}

                  {service.deliverables && (
                    <div className="mt-4">
                      <h4 className="mb-2 text-sm font-semibold">Resultados</h4>
                      <div className="flex flex-wrap gap-2">
                        {service.deliverables.map((d) => (
                          <span
                            key={d}
                            className="rounded-full bg-gray-100 px-3 py-1 text-xs dark:bg-white/10"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
