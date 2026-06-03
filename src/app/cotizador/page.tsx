import { PageHeader } from "@/components/layout/PageHeader";
import { Quoter } from "@/components/sections/Quoter";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cotizador",
  description:
    "Estima el rango de inversión y tiempo de tu proyecto topográfico con nuestro cotizador inteligente.",
};

export default function CotizadorPage() {
  return (
    <>
      <PageHeader
        label="Estimación"
        title="Cotizador inteligente"
        description="Obtén una referencia orientativa según tipo de servicio, superficie y complejidad del terreno."
      />
      <Quoter />
    </>
  );
}
