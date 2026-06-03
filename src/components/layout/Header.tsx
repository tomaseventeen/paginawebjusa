"use client";

import { useTheme } from "@/components/providers/ThemeProvider";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const solid = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        solid
          ? "border-b-2 border-jusa-navy/10 bg-jusa-paper/95 shadow-[0_4px_0_0_rgba(212,100,42,0.3)] backdrop-blur-md dark:border-jusa-accent/20 dark:bg-jusa-dark/95"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div
            className={cn(
              "relative flex h-11 w-11 items-center justify-center border-2 font-display text-lg font-extrabold",
              solid
                ? "border-jusa-blue bg-jusa-navy text-jusa-amber shadow-[2px_2px_0_0_#d4642a]"
                : "border-jusa-amber bg-jusa-navy/80 text-jusa-amber shadow-[2px_2px_0_0_#e8952f]"
            )}
          >
            <span className="absolute inset-0 m-auto h-px w-6 bg-jusa-accent/50" />
            <span className="absolute inset-0 m-auto h-6 w-px bg-jusa-accent/50" />
            J
          </div>
          <div className="hidden sm:block">
            <p
              className={cn(
                "font-display text-sm font-bold uppercase leading-tight tracking-wide",
                solid ? "text-jusa-navy dark:text-jusa-light" : "text-white"
              )}
            >
              {SITE.name}
            </p>
            <p
              className={cn(
                "font-mono text-[10px] uppercase tracking-widest",
                solid ? "text-jusa-blue" : "text-jusa-amber/80"
              )}
            >
              Topografía · GNSS · LiDAR
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 font-display text-xs font-bold uppercase tracking-wider transition-colors",
                  solid
                    ? active
                      ? "border-b-2 border-jusa-blue text-jusa-blue"
                      : "text-jusa-navy hover:text-jusa-blue dark:text-jusa-light dark:hover:text-jusa-amber"
                    : active
                      ? "border-b-2 border-jusa-amber text-jusa-amber"
                      : "text-white/90 hover:text-jusa-amber"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className={cn(
              "rounded-lg p-2 transition-colors",
              solid
                ? "text-jusa-navy hover:bg-gray-100 dark:text-white dark:hover:bg-white/10"
                : "text-white hover:bg-white/10"
            )}
            aria-label={theme === "dark" ? "Modo claro" : "Modo oscuro"}
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <div className="hidden md:block">
            <Button
              href="/cotizador"
              variant={solid ? "primary" : "secondary"}
              size="sm"
            >
              Cotizar
            </Button>
          </div>

          <button
            type="button"
            className={cn(
              "rounded-lg p-2 lg:hidden",
              solid ? "text-jusa-navy dark:text-white" : "text-white"
            )}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t-2 border-jusa-blue/30 bg-jusa-paper lg:hidden dark:border-jusa-accent/30 dark:bg-jusa-dark"
          >
            <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Móvil">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-lg px-4 py-3 text-jusa-navy hover:bg-jusa-blue/10 dark:text-white dark:hover:bg-white/10",
                    pathname === link.href ||
                      (link.href !== "/" && pathname.startsWith(link.href))
                      ? "bg-jusa-blue/10 font-semibold text-jusa-blue dark:text-jusa-accent"
                      : ""
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Button href="/cotizador" className="mt-2 w-full">
                Solicitar Cotización
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
