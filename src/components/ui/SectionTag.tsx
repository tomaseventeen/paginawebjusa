import { cn } from "@/lib/utils";

interface SectionTagProps {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}

export function SectionTag({ children, className, light }: SectionTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em]",
        light ? "text-jusa-accent" : "text-jusa-amber",
        className
      )}
    >
      <span className={cn("h-px w-6", light ? "bg-jusa-accent" : "bg-jusa-amber")} />
      {children}
      <span className={cn("h-px w-6", light ? "bg-jusa-accent" : "bg-jusa-amber")} />
    </span>
  );
}
