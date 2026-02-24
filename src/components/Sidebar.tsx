"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import { personalInfo, navLinks, sectionIds } from "@/data/portfolio";

function GradientBlob() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-l-none">
      <motion.div
        className="blob absolute w-72 h-72 opacity-[0.07] dark:opacity-[0.12]"
        style={{
          background:
            "radial-gradient(circle at center, #14b8a6 0%, #6366f1 50%, transparent 80%)",
          filter: "blur(32px)",
          top: "-60px",
          left: "-60px",
        }}
        animate={{
          x: [0, 16, 0],
          y: [0, -12, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
      className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-teal-500 dark:hover:text-teal-400 transition-colors text-sm cursor-pointer"
    >
      {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
      <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
    </button>
  );
}

export function Sidebar() {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.3, rootMargin: "-80px 0px -60% 0px" }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <aside className="hidden lg:flex flex-col fixed left-0 top-0 w-[280px] h-screen bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-40 transition-colors duration-300 overflow-hidden">
      <GradientBlob />

      <div className="relative flex flex-col h-full px-8 py-10 z-10">
        {/* Identity */}
        <div className="mb-10">
          <div className="relative w-16 h-16 rounded-full overflow-hidden ring-2 ring-teal-500/30 mb-4">
            <Image
              src="/john-headshot.jpeg"
              alt="John White"
              fill
              className="object-cover"
            />
          </div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
            {personalInfo.name}
          </h1>
          <p className="text-sm text-teal-600 dark:text-teal-400 mt-0.5 font-medium">
            {personalInfo.title}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
            {personalInfo.location}
          </p>
        </div>

        {/* Nav */}
        <nav className="flex-1">
          <ul className="space-y-1">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 group ${
                      isActive
                        ? "text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-500/10"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                        isActive
                          ? "bg-teal-500 scale-125"
                          : "bg-slate-300 dark:bg-slate-600 group-hover:bg-slate-500 dark:group-hover:bg-slate-400"
                      }`}
                    />
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Social + Theme */}
        <div className="mt-auto space-y-4">
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex items-center justify-center w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-500/10 transition-all"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex items-center justify-center w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-500/10 transition-all"
            >
              <Github size={16} />
            </a>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </aside>
  );
}
