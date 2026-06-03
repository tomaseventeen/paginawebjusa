"use client";

import { CornerMarks } from "@/components/ui/TopoDecor";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className, hover = true }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={cn("survey-card p-6", !hover && "hover:translate-y-0 hover:shadow-none", className)}
    >
      <CornerMarks />
      {children}
    </motion.div>
  );
}
