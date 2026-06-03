import { FOOTER_LINKS, SITE } from "@/lib/constants";
import { Globe, Mail, MapPin, Phone, Share2 } from "lucide-react";
import Link from "next/link";

const SOCIAL_LINKS = [
  { href: SITE.social.linkedin, label: "LinkedIn", icon: Share2 },
  { href: SITE.social.facebook, label: "Facebook", icon: Globe },
  { href: SITE.social.instagram, label: "Instagram", icon: Globe },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-jusa-navy text-white">
      <div className="caution-stripe h-1.5" />
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex h-12 w-12 items-center justify-center border-2 border-jusa-amber bg-jusa-terrain font-display text-xl font-extrabold text-jusa-amber shadow-[3px_3px_0_0_#d4642a]">
              J
            </div>
            <h3 className="font-display text-xl font-bold uppercase tracking-wide">{SITE.name}</h3>
            <p className="mt-2 text-sm text-jusa-light/70">{SITE.slogan}</p>
            <div className="mt-6 flex gap-3">
              {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-jusa-accent/30 p-2 transition-colors hover:border-jusa-amber hover:bg-jusa-amber/20"
                  aria-label={label}
                >
                  <Icon size={20} className="text-jusa-accent" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display mb-4 text-sm font-bold uppercase tracking-wider text-jusa-amber">
              Enlaces
            </h4>
            <ul className="space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-mono text-xs uppercase tracking-wide text-jusa-light/70 transition-colors hover:text-jusa-lime"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display mb-4 text-sm font-bold uppercase tracking-wider text-jusa-amber">
              Contacto
            </h4>
            <ul className="space-y-3 text-sm text-jusa-light/70">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-0.5 shrink-0 text-jusa-accent" />
                {SITE.address}
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="shrink-0 text-jusa-accent" />
                <a href={`tel:${SITE.phone}`} className="hover:text-jusa-amber">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="shrink-0 text-jusa-accent" />
                <a href={`mailto:${SITE.email}`} className="hover:text-jusa-amber">
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display mb-4 text-sm font-bold uppercase tracking-wider text-jusa-amber">
              Servicios
            </h4>
            <ul className="space-y-2 font-mono text-xs uppercase tracking-wide text-jusa-light/70">
              <li>Estación total</li>
              <li>GNSS RTK / PPK</li>
              <li>Fotogrametría dron</li>
              <li>LiDAR aéreo</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-jusa-accent/20 pt-8 md:flex-row">
          <p className="font-mono text-xs text-jusa-light/50">
            © {year} {SITE.name} · Todos los derechos reservados
          </p>
          <Link
            href="/privacidad"
            className="font-mono text-xs uppercase tracking-wide text-jusa-light/50 transition-colors hover:text-jusa-amber"
          >
            Aviso de privacidad
          </Link>
        </div>
      </div>
    </footer>
  );
}
