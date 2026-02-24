"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { damping: 28, stiffness: 400 });
  const dotY = useSpring(mouseY, { damping: 28, stiffness: 400 });

  const ringX = useSpring(mouseX, { damping: 35, stiffness: 200 });
  const ringY = useSpring(mouseY, { damping: 35, stiffness: 200 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const onEnter = () => setHovering(true);
    const onLeave = () => setHovering(false);

    window.addEventListener("mousemove", onMove);

    const addListeners = () => {
      const els = document.querySelectorAll<Element>(
        "a, button, [role='button'], input, textarea, select, label, [data-hover]"
      );
      els.forEach((el) => {
        el.addEventListener("mouseenter", onEnter as EventListener);
        el.addEventListener("mouseleave", onLeave as EventListener);
      });
      return els;
    };

    let els = addListeners();

    // Re-scan after a short delay to catch dynamically rendered elements
    const timer = setTimeout(() => {
      els = addListeners();
    }, 1000);

    return () => {
      window.removeEventListener("mousemove", onMove);
      clearTimeout(timer);
      els.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter as EventListener);
        el.removeEventListener("mouseleave", onLeave as EventListener);
      });
    };
  }, [mouseX, mouseY, visible]);

  if (!visible) return null;

  return (
    <div className="custom-cursor pointer-events-none fixed inset-0 z-[9999]">
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          className="rounded-full bg-teal-400"
          animate={{ width: hovering ? 6 : 8, height: hovering ? 6 : 8 }}
          transition={{ duration: 0.15 }}
        />
      </motion.div>

      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border border-teal-400"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: hovering ? 44 : 28,
          height: hovering ? 44 : 28,
          opacity: hovering ? 0.7 : 0.35,
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      />
    </div>
  );
}
