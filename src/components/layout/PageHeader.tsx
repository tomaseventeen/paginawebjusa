"use client";

import { SectionTag } from "@/components/ui/SectionTag";
import { TopoLines } from "@/components/ui/TopoDecor";
import Link from "next/link";

interface PageHeaderProps {
  label?: string;
  title: string;
  description?: string;
}

export function PageHeader({ label, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-jusa-navy pt-28 pb-16 md:pt-32 md:pb-20">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a3329] via-jusa-navy to-[#0a100e]" />
      <TopoLines className="absolute -right-10 top-0 h-full w-full text-jusa-accent/25" />
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(232,149,47,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(232,149,47,1) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />
      <div className="caution-stripe absolute bottom-0 left-0 right-0 h-1 opacity-90" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="max-w-3xl">
          {label && (
            <div className="mb-4">
              <SectionTag light>{label}</SectionTag>
            </div>
          )}
          <h1 className="font-display text-4xl font-bold uppercase leading-[1.05] tracking-wide text-white md:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 text-lg leading-relaxed text-jusa-light/85">{description}</p>
          )}
        </div>

        <nav
          className="relative mt-8 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-jusa-amber/70"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="transition-colors hover:text-jusa-amber">
            ◈ Inicio
          </Link>
          <span>/</span>
          <span className="text-jusa-accent">{title}</span>
        </nav>
      </div>
    </section>
  );
}
