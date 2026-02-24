"use client";

import { useRef } from "react";
import type { Variants } from "framer-motion";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowDown, Download, FolderOpen } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

function MagneticButton({
  children,
  className,
  href,
  download,
}: {
  children: React.ReactNode;
  className?: string;
  href: string;
  download?: boolean;
}) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 25 });
  const springY = useSpring(y, { stiffness: 300, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.35);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={btnRef}
      href={href}
      download={download}
      target={download ? undefined : "_blank"}
      rel={download ? undefined : "noopener noreferrer"}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.a>
  );
}

export function Hero() {
  return (
    <section
      id="hero"
      className="animated-bg relative min-h-screen flex flex-col items-center justify-center px-6 pt-14 lg:pt-0 overflow-hidden"
    >
      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        className="relative z-10 max-w-3xl w-full text-center"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p
          variants={item}
          className="text-teal-500 dark:text-teal-400 text-sm font-semibold tracking-[0.2em] uppercase mb-5"
        >
          Hi, I&apos;m
        </motion.p>

        <motion.h1
          variants={item}
          className="text-6xl md:text-7xl lg:text-8xl font-bold text-slate-900 dark:text-white tracking-tight leading-none mb-4"
        >
          {personalInfo.name}
        </motion.h1>

        <motion.div variants={item} className="mb-6">
          <span className="gradient-text text-3xl md:text-4xl font-bold">
            {personalInfo.title}
          </span>
        </motion.div>

        <motion.p
          variants={item}
          className="text-slate-500 dark:text-slate-400 text-base md:text-lg mb-10 max-w-lg mx-auto leading-relaxed"
        >
          {personalInfo.location} &middot;{" "}
          <span className="text-teal-600 dark:text-teal-400 font-medium">
            {personalInfo.yearsExperience} years
          </span>{" "}
          of experience
        </motion.p>

        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row gap-3 justify-center items-center"
        >
          <MagneticButton
            href="#projects"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-teal-500 hover:bg-teal-600 text-white font-semibold text-sm transition-colors shadow-lg shadow-teal-500/20 hover:shadow-teal-500/30"
          >
            <FolderOpen size={15} />
            View Projects
          </MagneticButton>

          <MagneticButton
            href={personalInfo.resumeUrl}
            download
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-500 dark:hover:border-teal-500 hover:text-teal-600 dark:hover:text-teal-400 font-semibold text-sm transition-all"
          >
            <Download size={15} />
            Resume
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 dark:text-slate-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
