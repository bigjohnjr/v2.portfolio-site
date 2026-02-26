"use client";

import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { skills } from "@/data/portfolio";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function SkillPill({ name }: { name: string }) {
  const [bouncing, setBouncing] = useState(false);

  const handleClick = () => {
    setBouncing(true);
    setTimeout(() => setBouncing(false), 400);
  };

  return (
    <motion.button
      onClick={handleClick}
      animate={bouncing ? { y: [-4, 0, -2, 0] } : {}}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className="px-3.5 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 cursor-pointer
        bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300
        border-slate-200 dark:border-slate-700
        hover:border-teal-400 dark:hover:border-teal-500
        hover:text-teal-700 dark:hover:text-teal-300
        hover:bg-teal-50 dark:hover:bg-teal-500/10
        focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
    >
      {name}
    </motion.button>
  );
}

export function Skills() {
  return (
    <section
      id="skills"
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
            Skills
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-12"
          >
            My toolkit
          </motion.h2>

          <div className="space-y-8">
            {Object.entries(skills).map(([category, items]) => (
              <motion.div key={category} variants={fadeUp}>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <SkillPill key={skill} name={skill} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
