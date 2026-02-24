"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, type Variants } from "framer-motion";
import { Github, Linkedin, Download, Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function MagneticBtn({
  href,
  children,
  download,
  className,
}: {
  href: string;
  children: React.ReactNode;
  download?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 25 });
  const springY = useSpring(y, { stiffness: 300, damping: 25 });

  return (
    <motion.a
      ref={ref}
      href={href}
      download={download}
      target={download ? undefined : "_blank"}
      rel={download ? undefined : "noopener noreferrer"}
      style={{ x: springX, y: springY }}
      onMouseMove={(e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((e.clientX - (rect.left + rect.width / 2)) * 0.3);
        y.set((e.clientY - (rect.top + rect.height / 2)) * 0.3);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={className}
    >
      {children}
    </motion.a>
  );
}

export function Footer() {
  return (
    <footer
      id="contact"
      className="py-24 px-6 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          className="text-center"
        >
          <motion.p
            variants={fadeUp}
            className="text-teal-600 dark:text-teal-400 text-xs font-semibold tracking-[0.2em] uppercase mb-2"
          >
            Contact
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4"
          >
            Let&apos;s work together
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-slate-500 dark:text-slate-400 text-base mb-10 max-w-md mx-auto"
          >
            I&apos;m always open to discussing new opportunities. Feel free to
            reach out via LinkedIn or check out my work on GitHub.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-3 justify-center mb-12"
          >
            <MagneticBtn
              href={personalInfo.linkedin}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal-500 hover:bg-teal-600 text-white font-semibold text-sm transition-colors shadow-lg shadow-teal-500/20"
            >
              <Linkedin size={15} />
              Connect on LinkedIn
            </MagneticBtn>

            <MagneticBtn
              href={personalInfo.github}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-500 dark:hover:border-teal-500 hover:text-teal-600 dark:hover:text-teal-400 font-semibold text-sm transition-all"
            >
              <Github size={15} />
              GitHub
            </MagneticBtn>

            <MagneticBtn
              href={personalInfo.resumeUrl}
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-500 dark:hover:border-teal-500 hover:text-teal-600 dark:hover:text-teal-400 font-semibold text-sm transition-all"
            >
              <Download size={15} />
              Download Resume
            </MagneticBtn>
          </motion.div>

          {/* Divider */}
          <motion.div
            variants={fadeUp}
            className="border-t border-slate-200 dark:border-slate-800 pt-8"
          >
            <p className="text-slate-400 dark:text-slate-600 text-sm">
              &copy; {new Date().getFullYear()} {personalInfo.name} &middot;
              Built with{" "}
              <span className="text-teal-500 dark:text-teal-400">Next.js 15</span>
              ,{" "}
              <span className="text-teal-500 dark:text-teal-400">
                Tailwind CSS 4
              </span>
              {" & "}
              <span className="text-teal-500 dark:text-teal-400">
                Framer Motion
              </span>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}
