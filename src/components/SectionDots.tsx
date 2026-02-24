"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { sectionIds, navLinks } from "@/data/portfolio";

export function SectionDots() {
  const [activeSection, setActiveSection] = useState(sectionIds[0]);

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
    <div className="hidden lg:flex flex-col items-center gap-3 fixed right-5 top-1/2 -translate-y-1/2 z-30">
      {sectionIds.map((id) => {
        const link = navLinks.find((l) => l.href === `#${id}`);
        const isActive = activeSection === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-label={link?.label ?? id}
            title={link?.label ?? id}
            className="group relative flex items-center justify-center w-5 h-5"
          >
            <motion.span
              className="block rounded-full bg-teal-500"
              animate={{
                width: isActive ? 8 : 6,
                height: isActive ? 8 : 6,
                opacity: isActive ? 1 : 0.35,
              }}
              transition={{ duration: 0.2 }}
            />
            {/* Tooltip */}
            <span className="absolute right-7 px-2 py-1 rounded bg-slate-800 text-white text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              {link?.label ?? id}
            </span>
          </a>
        );
      })}
    </div>
  );
}
