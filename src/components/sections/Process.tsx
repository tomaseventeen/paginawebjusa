"use client";

import { PROCESS_STEPS } from "@/lib/constants";
import { motion } from "framer-motion";

export function Process() {
  return (
    <section className="section-padding bg-jusa-navy text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="relative">
          <div className="absolute left-6 top-0 hidden h-full w-1 bg-jusa-amber/50 md:left-1/2 md:block md:-translate-x-1/2" />

          <div className="space-y-12">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={false}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex flex-col gap-6 md:flex-row md:items-center ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div
                    className={`survey-card border-jusa-accent/20 bg-jusa-terrain/50 p-6 text-jusa-light ${
                      i % 2 === 0 ? "md:mr-12" : "md:ml-12"
                    }`}
                  >
                    <span className="text-sm font-medium text-jusa-accent">
                      Paso {step.step}
                    </span>
                    <h3 className="mt-1 text-xl font-bold">{step.title}</h3>
                    <p className="mt-2 text-white/70">{step.description}</p>
                  </div>
                </div>

                <div className="relative z-10 flex shrink-0 justify-center md:absolute md:left-1/2 md:-translate-x-1/2">
                  <motion.div
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    className="flex h-12 w-12 items-center justify-center border-2 border-jusa-amber bg-jusa-navy font-display text-lg font-bold text-jusa-amber shadow-[3px_3px_0_0_#a8c256]"
                  >
                    {step.step}
                  </motion.div>
                </div>

                <div className="hidden flex-1 md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
