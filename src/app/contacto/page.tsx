import { PageHeader } from "@/components/layout/PageHeader";
import { Contact } from "@/components/sections/Contact";
import { FAQ } from "@/components/sections/FAQ";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contáctanos por formulario, WhatsApp o teléfono. Resolvemos tus dudas sobre topografía y cotizaciones.",
};

export default function ContactoPage() {
  return (
    <>
      <PageHeader
        label="Estamos aquí"
        title="Contacto"
        description="Cuéntanos sobre tu proyecto. Respondemos en menos de 24 horas hábiles."
      />
      <Contact />
      <FAQ />
    </>
  );
}
