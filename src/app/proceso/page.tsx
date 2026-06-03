import { PageHeader } from "@/components/layout/PageHeader";
import { Process } from "@/components/sections/Process";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proceso de trabajo",
  description:
    "Metodología en 6 pasos: contacto, análisis, cotización, campo, procesamiento y entrega.",
};

export default function ProcesoPage() {
  return (
    <>
      <PageHeader
        label="Metodología"
        title="Cómo trabajamos"
        description="Un flujo claro y transparente desde el primer contacto hasta la entrega final."
      />
      <Process />
    </>
  );
}
