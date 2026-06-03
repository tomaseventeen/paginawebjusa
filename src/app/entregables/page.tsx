import { PageHeader } from "@/components/layout/PageHeader";
import { Deliverables } from "@/components/sections/Deliverables";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Entregables",
  description:
    "Planos topográficos, MDT, MDS, ortofotos, nubes de puntos, modelos 3D, CAD, GIS e informes técnicos.",
};

export default function EntregablesPage() {
  return (
    <>
      <PageHeader
        label="Productos"
        title="Procesamiento y entregables"
        description="Todo lo que recibes al finalizar tu proyecto, en formatos estándar de la industria."
      />
      <Deliverables />
    </>
  );
}
