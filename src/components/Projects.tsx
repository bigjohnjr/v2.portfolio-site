"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, type Variants } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { projects, type ProjectItem } from "@/data/portfolio";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function ProjectCard({ project }: { project: ProjectItem }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-6, 6]);
  const glowX = useTransform(mouseX, [-0.5, 0.5], [0, 100]);
  const glowY = useTransform(mouseY, [-0.5, 0.5], [0, 100]);

  const springRotateX = useSpring(rotateX, { stiffness: 200, damping: 30 });
  const springRotateY = useSpring(rotateY, { stiffness: 200, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2));
    mouseY.set((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      variants={fadeUp}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative"
    >
      {/* Glow on hover */}
      <motion.div
        className="absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${glowX}% ${glowY}%, ${project.accent}30 0%, transparent 70%)`,
        }}
      />

      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 hover:border-slate-300 dark:hover:border-slate-700 transition-all"
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <span
              className="inline-block px-2 py-0.5 rounded text-xs font-medium mb-2"
              style={{
                backgroundColor: `${project.accent}18`,
                color: project.accent,
                border: `1px solid ${project.accent}30`,
              }}
            >
              {project.category}
            </span>
            <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
              {project.name}
            </h3>
          </div>
          <ExternalLink
            size={15}
            className="text-slate-400 dark:text-slate-600 group-hover:text-teal-500 transition-colors flex-shrink-0 mt-1"
          />
        </div>

        {/* Accent bar */}
        <div
          className="w-10 h-0.5 rounded-full mb-3 transition-all duration-300 group-hover:w-16"
          style={{ backgroundColor: project.accent }}
        />

        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
            >
              {t}
            </span>
          ))}
        </div>
      </a>
    </motion.div>
  );
}

export function Projects() {
  const personal = projects.filter((p) => p.category === "Personal");
  const client = projects.filter((p) => p.category === "Client");

  return (
    <section
      id="projects"
      className="py-24 px-6 bg-white dark:bg-slate-900 transition-colors scroll-mt-16"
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
            Projects
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-12"
          >
            Things I&apos;ve built
          </motion.h2>

          {/* Client Work */}
          <motion.h3
            variants={fadeUp}
            className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-4"
          >
            Client Work
          </motion.h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {client.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>

          {/* Personal Projects */}
          <motion.h3
            variants={fadeUp}
            className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-4"
          >
            Personal
          </motion.h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {personal.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
