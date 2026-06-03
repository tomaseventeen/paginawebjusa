"use client";

import { cn } from "@/lib/utils";
import { motion, type HTMLMotionProps } from "framer-motion";

type RevealProps = HTMLMotionProps<"div"> & {
  children: React.ReactNode;
  className?: string;
};

/** Siempre visible por defecto; animación suave al entrar en pantalla (compatible con móvil y túneles). */
export function Reveal({ children, className, transition, ...props }: RevealProps) {
  return (
    <motion.div
      className={cn(className)}
      initial={false}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4, ease: "easeOut", ...transition }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
