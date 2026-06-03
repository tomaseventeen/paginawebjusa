import { PageHeader } from "@/components/layout/PageHeader";
import { Services } from "@/components/sections/Services";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Estación total, GNSS RTK/PPK, fotogrametría con dron y escaneo LiDAR. Soluciones topográficas integrales.",
};

export default function ServiciosPage() {
  return (
    <>
      <PageHeader
        label="Soluciones"
        title="Nuestros servicios"
        description="Tecnología de vanguardia para levantamientos, modelado del terreno y captura avanzada de datos."
      />
      <Services />
      <div className="border-t-2 border-jusa-blue/20 bg-jusa-terrain/10 py-12 dark:border-jusa-accent/20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:text-left md:px-6 lg:px-8">
          <p className="text-gray-600 dark:text-gray-400">
            ¿Necesitas conocer los entregables o nuestro proceso de trabajo?
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/entregables"
              className="inline-flex items-center gap-2 font-semibold text-jusa-blue hover:underline dark:text-jusa-accent"
            >
              Ver entregables <ArrowRight size={16} />
            </Link>
            <Link
              href="/proceso"
              className="inline-flex items-center gap-2 font-semibold text-jusa-blue hover:underline dark:text-jusa-accent"
            >
              Ver proceso <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
