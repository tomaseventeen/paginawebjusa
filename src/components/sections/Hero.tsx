"use client";

import { HeroBackground } from "@/components/animations/HeroBackground";
import { Button } from "@/components/ui/Button";
import { SectionTag } from "@/components/ui/SectionTag";
import { SITE } from "@/lib/constants";
import { ArrowRight, ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <HeroBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 md:px-6 lg:px-8">
        <div className="max-w-4xl">
          <div className="hero-animate-in mb-6">
            <SectionTag light>{SITE.slogan}</SectionTag>
          </div>

          <h1 className="hero-animate-in-delay font-display text-4xl font-extrabold uppercase leading-[1.05] tracking-wide text-white md:text-5xl lg:text-7xl">
            <span className="text-jusa-amber">Precisión</span> en cada
            <br />
            punto del terreno
          </h1>

          <p className="hero-animate-in-delay-2 mt-6 max-w-2xl border-l-4 border-jusa-amber pl-5 text-lg leading-relaxed text-jusa-light/90 md:text-xl">
            Topografía, GNSS, fotogrametría con dron y LiDAR para construcción,
            minería e infraestructura. Tecnología de campo y entregables listos
            para obra.
          </p>

          <div className="hero-animate-in-delay-2 mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="/cotizador" size="lg">
              Solicitar cotización
              <ArrowRight size={20} />
            </Button>
            <Button href="/servicios" variant="secondary" size="lg">
              Ver servicios
            </Button>
          </div>

          <div className="hero-animate-in-delay-2 mt-12 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-widest text-jusa-accent/90">
            <span>◎ Estación total</span>
            <span>◎ GNSS RTK</span>
            <span>◎ Dron + LiDAR</span>
          </div>
        </div>

        <a
          href="#explorar"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-jusa-amber/70 transition-colors hover:text-jusa-amber"
          aria-label="Explorar"
        >
          <ChevronDown size={32} />
        </a>
      </div>
    </section>
  );
}
