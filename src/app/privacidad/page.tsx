import { SITE } from "@/lib/constants";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Aviso de Privacidad",
  description: `Aviso de privacidad de ${SITE.name}. Conoce cómo protegemos tus datos personales.`,
};

export default function PrivacidadPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-32 md:px-6">
      <Link
        href="/"
        className="mb-8 inline-block text-sm text-jusa-blue hover:underline dark:text-jusa-accent"
      >
        ← Volver al inicio
      </Link>
      <h1 className="text-3xl font-bold text-jusa-navy dark:text-white">
        Aviso de Privacidad
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        Última actualización: {new Date().toLocaleDateString("es-MX")}
      </p>

      <div className="prose prose-gray mt-8 max-w-none space-y-6 dark:prose-invert">
        <section>
          <h2 className="text-xl font-semibold text-jusa-navy dark:text-white">
            1. Responsable
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            {SITE.name}, con domicilio en {SITE.address}, es responsable del
            tratamiento de sus datos personales conforme a la Ley Federal de
            Protección de Datos Personales en Posesión de los Particulares.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-jusa-navy dark:text-white">
            2. Datos que recabamos
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Podemos recabar nombre, empresa, teléfono, correo electrónico y
            mensajes enviados a través de formularios de contacto o cotización.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-jusa-navy dark:text-white">
            3. Finalidades
          </h2>
          <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300">
            <li>Atender solicitudes de información y cotización</li>
            <li>Prestar servicios topográficos contratados</li>
            <li>Enviar comunicaciones relacionadas con su proyecto</li>
            <li>Cumplir obligaciones legales</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-jusa-navy dark:text-white">
            4. Derechos ARCO
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Usted puede ejercer sus derechos de acceso, rectificación, cancelación
            u oposición escribiendo a{" "}
            <a href={`mailto:${SITE.email}`} className="text-jusa-blue">
              {SITE.email}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-jusa-navy dark:text-white">
            5. Contacto
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Para dudas sobre este aviso: {SITE.email} · {SITE.phone}
          </p>
        </section>
      </div>
    </article>
  );
}
