"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}

const sizes = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  onClick,
  type = "button",
  disabled,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jusa-amber disabled:cursor-not-allowed disabled:opacity-50",
    sizes[size],
    variant === "primary" && "btn-survey rounded-sm",
    variant === "secondary" &&
      "rounded-sm border-2 border-jusa-amber/60 bg-jusa-navy/40 font-display font-bold uppercase tracking-wider text-jusa-amber backdrop-blur-sm hover:bg-jusa-amber/20",
    variant === "outline" && "btn-survey-outline rounded-sm",
    variant === "ghost" &&
      "rounded-sm font-semibold text-jusa-navy hover:bg-jusa-amber/15 dark:text-jusa-light dark:hover:bg-jusa-accent/10",
    className
  );

  if (href) {
    return (
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Link href={href} className={classes}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
    >
      {children}
    </motion.button>
  );
}
