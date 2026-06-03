"use client";

import { Reveal } from "@/components/ui/Reveal";
import { StatsBar } from "@/components/sections/StatsBar";
import { Award, Shield, Target, Zap } from "lucide-react";

const VALUES = [
  { icon: Target, title: "Precisión", text: "Mediciones certificadas con equipos de última generación." },
  { icon: Zap, title: "Tecnología", text: "GNSS RTK, drones LiDAR y estaciones totales robóticas." },
  { icon: Shield, title: "Confiabilidad", text: "Entregables conformes a normativa y estándares de ingeniería." },
  { icon: Award, title: "Experiencia", text: "Equipo multidisciplinario con trayectoria en proyectos complejos." },
];

export function About() {
  return (
    <section className="section-padding topo-section-bg">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="space-y-6 text-jusa-terrain dark:text-jusa-light/80">
            <p className="text-lg leading-relaxed">
              Somos una empresa especializada en servicios topográficos integrales,
              con enfoque en la precisión, la innovación tecnológica y la confianza
              que requieren los proyectos de ingeniería modernos.
            </p>
            <p className="leading-relaxed">
              Nuestro equipo domina levantamientos con estación total, posicionamiento
              GNSS RTK/PPK, fotogrametría con drones y escaneo LiDAR aéreo. Cada
              proyecto se ejecuta bajo protocolos de calidad, trazabilidad de datos
              y entregables listos para diseño, construcción y toma de decisiones.
            </p>
            <p className="leading-relaxed">
              Trabajamos con desarrolladores, constructoras, dependencias públicas
              y empresas mineras que exigen resultados exactos, en tiempo y con soporte
              técnico especializado.
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {VALUES.map((item, i) => (
              <Reveal key={item.title} transition={{ delay: i * 0.1 }} className="survey-card p-6">
                <item.icon className="mb-3 h-8 w-8 text-jusa-blue dark:text-jusa-amber" />
                <h3 className="font-display font-bold uppercase text-jusa-navy dark:text-jusa-light">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-jusa-terrain dark:text-jusa-light/70">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <StatsBar className="mt-20" />
      </div>
    </section>
  );
}
