"use client";

import { PROJECTS, PROJECT_CATEGORIES, type ProjectCategory } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useMemo, useState } from "react";

const heightClasses = {
  tall: "row-span-2 min-h-[320px]",
  medium: "min-h-[240px]",
  short: "min-h-[200px]",
};

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");

  const filtered = useMemo(
    () => (filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section className="section-padding topo-section-bg">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={cn(
                "px-4 py-2 font-display text-xs font-bold uppercase tracking-wider transition-all",
                filter === cat.id
                  ? "bg-jusa-blue text-white shadow-[3px_3px_0_0_#152420]"
                  : "border-2 border-jusa-navy/20 bg-jusa-paper text-jusa-navy hover:border-jusa-amber dark:border-jusa-accent/30 dark:bg-jusa-terrain/40 dark:text-jusa-light"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <motion.div layout className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={false}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className={cn(
                  "group relative mb-4 break-inside-avoid overflow-hidden border-2 border-jusa-navy/20",
                  heightClasses[project.height],
                  "relative"
                )}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-jusa-navy/90 via-jusa-navy/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="mb-2 inline-block bg-jusa-amber px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-jusa-navy">
                    {project.category}
                  </span>
                  <h3 className="text-lg font-bold text-white">{project.title}</h3>
                  <p className="text-sm text-white/70">{project.location}</p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
