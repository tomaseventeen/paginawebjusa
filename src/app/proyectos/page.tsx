import { PageHeader } from "@/components/layout/PageHeader";
import { Projects } from "@/components/sections/Projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Portafolio de proyectos en topografía, GNSS, fotogrametría y LiDAR en México.",
};

export default function ProyectosPage() {
  return (
    <>
      <PageHeader
        label="Portafolio"
        title="Proyectos realizados"
        description="Una selección de trabajos en construcción, minería, infraestructura y cartografía."
      />
      <Projects />
    </>
  );
}
