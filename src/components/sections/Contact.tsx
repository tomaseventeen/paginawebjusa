"use client";

import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/constants";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MessageCircle, Phone, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Nombre requerido"),
  company: z.string().optional(),
  phone: z.string().min(8, "Teléfono inválido"),
  email: z.string().email("Correo inválido"),
  message: z.string().min(10, "Mensaje muy corto"),
});

type ContactForm = z.infer<typeof contactSchema>;

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactForm) => {
    await new Promise((r) => setTimeout(r, 800));
    console.log("Contact form:", data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="section-padding bg-gray-50 dark:bg-jusa-dark/50">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-xl dark:border-white/10 dark:bg-white/5 md:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="form-label">Nombre *</label>
                <input id="name" {...register("name")} className="form-input" />
                {errors.name && <p className="form-error">{errors.name.message}</p>}
              </div>
              <div>
                <label htmlFor="company" className="form-label">Empresa</label>
                <input id="company" {...register("company")} className="form-input" />
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="phone" className="form-label">Teléfono *</label>
                <input id="phone" type="tel" {...register("phone")} className="form-input" />
                {errors.phone && <p className="form-error">{errors.phone.message}</p>}
              </div>
              <div>
                <label htmlFor="email" className="form-label">Correo *</label>
                <input id="email" type="email" {...register("email")} className="form-input" />
                {errors.email && <p className="form-error">{errors.email.message}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="message" className="form-label">Mensaje *</label>
              <textarea
                id="message"
                rows={5}
                {...register("message")}
                className="form-input resize-none"
              />
              {errors.message && <p className="form-error">{errors.message.message}</p>}
            </div>
            <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
              <Send size={18} />
              {isSubmitting ? "Enviando..." : "Enviar mensaje"}
            </Button>
            {submitted && (
              <p className="text-sm text-green-600 dark:text-green-400" role="status">
                ¡Mensaje enviado! Nos pondremos en contacto pronto.
              </p>
            )}
          </form>

          <div className="space-y-6">
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-semibold text-white transition-opacity hover:opacity-90"
              >
                <MessageCircle size={20} />
                WhatsApp
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-jusa-blue px-5 py-3 font-semibold text-jusa-blue transition-colors hover:bg-jusa-blue hover:text-white dark:border-jusa-accent dark:text-jusa-accent dark:hover:bg-jusa-accent dark:hover:text-jusa-navy"
              >
                <Mail size={20} />
                Correo
              </a>
              <a
                href={`tel:${SITE.phone}`}
                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-5 py-3 font-semibold text-jusa-navy transition-colors hover:bg-gray-100 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
              >
                <Phone size={20} />
                Llamar
              </a>
            </div>

            <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-lg dark:border-white/10">
              <iframe
                title="Ubicación JUSA Topografía"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.888!2d-99.1332!3d19.4326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDI1JzU3LjQiTiA5OcKwMDcnNTkuNSJX!5e0!3m2!1ses!2smx!4v1"
                width="100%"
                height="320"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="rounded-2xl bg-jusa-navy p-6 text-white">
              <h3 className="font-bold">Información de contacto</h3>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                <li>{SITE.address}</li>
                <li>{SITE.phone}</li>
                <li>{SITE.email}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
