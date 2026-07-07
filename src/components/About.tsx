"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { MapPin, Briefcase } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

export function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-white dark:bg-slate-900 transition-colors scroll-mt-16"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12 } },
          }}
        >
          {/* Section label */}
          <motion.p
            variants={fadeUp}
            className="text-teal-600 dark:text-teal-400 text-xs font-semibold tracking-[0.2em] uppercase mb-2"
          >
            About
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-12"
          >
            Who I am
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Photo */}
            <motion.div variants={fadeUp} className="flex justify-center md:justify-start">
              <div className="relative">
                <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-2xl overflow-hidden">
                  <Image
                    src="/john-headshot.jpeg"
                    alt="John White"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                {/* Decorative frame */}
                <div className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl border-2 border-teal-500/30 -z-10" />
              </div>
            </motion.div>

            {/* Text */}
            <motion.div variants={fadeUp} className="space-y-5">
              <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                {personalInfo.bio}
              </p>

              <div className="space-y-2 pt-2">
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
                  <MapPin size={14} className="text-teal-500" />
                  <span>{personalInfo.location}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
                  <Briefcase size={14} className="text-teal-500" />
                  <span>
                    {personalInfo.yearsExperience} years of professional
                    experience
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-2">
                {["HTML", "CSS", "React", "TypeScript", "WordPress", "Webflow"].map(
                  (skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-teal-50 dark:bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-500/20"
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
