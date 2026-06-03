import { PageHeader } from "@/components/layout/PageHeader";
import { About } from "@/components/sections/About";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce a JUSA TOPOGRAFÍA: experiencia, precisión y tecnología en servicios topográficos profesionales.",
};

export default function NosotrosPage() {
  return (
    <>
      <PageHeader
        label="Empresa"
        title="Sobre nosotros"
        description="Equipo especializado en topografía, GNSS, fotogrametría y LiDAR con enfoque en ingeniería y resultados confiables."
      />
      <About />
    </>
  );
}
