"use client";

import { Button } from "@/components/ui/Button";
import { CornerMarks } from "@/components/ui/TopoDecor";
import { SectionTag } from "@/components/ui/SectionTag";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function HomeIntro() {
  return (
    <section className="section-padding topo-section-bg">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionTag>Empresa</SectionTag>
            <h2 className="font-display mt-4 text-3xl font-bold uppercase tracking-wide text-jusa-navy md:text-4xl dark:text-jusa-light">
              Ingeniería de terreno con identidad propia
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-jusa-terrain dark:text-jusa-light/75">
              No somos una plantilla genérica: somos topógrafos. Cada proyecto se
              levanta con protocolos de campo, equipos calibrados y entregables que
              hablan el idioma de la construcción y el diseño.
            </p>
            <Button href="/nosotros" className="mt-8">
              Conocer la empresa
              <ArrowRight size={18} />
            </Button>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { href: "/proceso", title: "Metodología", desc: "6 pasos claros hasta la entrega final.", code: "PROC-06" },
              { href: "/entregables", title: "Entregables", desc: "MDT, planos, ortofotos y nubes de puntos.", code: "DELV-10" },
            ].map((card, i) => (
              <Reveal key={card.href} transition={{ delay: i * 0.1 }}>
                <Link href={card.href} className="survey-card group block p-6">
                  <CornerMarks />
                  <span className="font-mono text-[10px] text-jusa-blue">{card.code}</span>
                  <h3 className="font-display mt-2 text-lg font-bold uppercase text-jusa-navy dark:text-jusa-light">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-jusa-terrain dark:text-jusa-light/70">{card.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold uppercase tracking-wider text-jusa-blue">
                    Explorar <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
