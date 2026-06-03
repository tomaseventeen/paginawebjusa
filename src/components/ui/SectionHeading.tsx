import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeading({
  label,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn("mb-12 md:mb-16", align === "center" && "mx-auto max-w-3xl text-center")}
    >
      {label && (
        <span
          className={cn(
            "mb-3 inline-block text-sm font-semibold uppercase tracking-widest",
            light ? "text-jusa-accent" : "text-jusa-blue"
          )}
        >
          {label}
        </span>
      )}
      <h2
        className={cn(
          "font-display text-3xl font-bold uppercase tracking-wide md:text-4xl lg:text-5xl",
          light ? "text-white" : "text-jusa-navy dark:text-jusa-light"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-lg leading-relaxed",
            light ? "text-white/80" : "text-jusa-terrain dark:text-jusa-light/75"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
