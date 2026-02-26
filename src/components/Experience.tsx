"use client";

import { motion, type Variants } from "framer-motion";
import { experience } from "@/data/portfolio";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function Experience() {
  return (
    <section
      id="experience"
      className="py-24 px-6 bg-slate-50 dark:bg-slate-950 transition-colors scroll-mt-16"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.p
            variants={fadeUp}
            className="text-teal-600 dark:text-teal-400 text-xs font-semibold tracking-[0.2em] uppercase mb-2"
          >
            Experience
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-12"
          >
            Where I&apos;ve worked
          </motion.h2>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-3 top-2 bottom-2 w-px bg-slate-200 dark:bg-slate-800" />

            <div className="space-y-10">
              {experience.map((job, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="relative pl-10"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-1.5 w-7 h-7 flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-teal-500 ring-4 ring-white dark:ring-slate-950" />
                  </div>

                  <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 hover:border-teal-500/30 dark:hover:border-teal-500/30 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-white text-base">
                          {job.company}
                        </h3>
                        <p className="text-teal-600 dark:text-teal-400 text-sm font-medium">
                          {job.role}
                        </p>
                      </div>
                      <span className="text-xs text-slate-500 dark:text-slate-500 font-mono whitespace-nowrap mt-0.5">
                        {job.period}
                      </span>
                    </div>

                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                      {job.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {job.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
