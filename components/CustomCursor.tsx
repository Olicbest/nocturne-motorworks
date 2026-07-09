"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Trailing glow spring — slower, creates the "light lag" cinematic feel
  const glowX = useSpring(mouseX, { damping: 30, stiffness: 200, mass: 0.6 });
  const glowY = useSpring(mouseY, { damping: 30, stiffness: 200, mass: 0.6 });

  // Dot follows tighter
  const dotX = useSpring(mouseX, { damping: 40, stiffness: 900, mass: 0.2 });
  const dotY = useSpring(mouseY, { damping: 40, stiffness: 900, mass: 0.2 });

  useEffect(() => {
    const isTouchDevice = window.matchMedia("(hover: none)").matches;
    setIsTouch(isTouchDevice);
    if (isTouchDevice) return;

    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement;
      const interactive = target.closest(
        "a, button, [data-cursor='pointer'], [role='button']"
      );
      setIsPointer(!!interactive);
    };

    const leave = () => setIsVisible(false);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible]);

  if (isTouch) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[70]"
      style={{ opacity: isVisible ? 1 : 0, transition: "opacity 0.3s" }}
    >
      {/* Ambient headlight glow that trails behind cursor */}
      <motion.div
        className="absolute rounded-full"
        style={{
          left: glowX,
          top: glowY,
          x: "-50%",
          y: "-50%",
          width: isPointer ? 220 : 160,
          height: isPointer ? 220 : 160,
          background:
            "radial-gradient(circle, rgba(201,118,47,0.22) 0%, rgba(201,118,47,0.08) 45%, transparent 72%)",
          transition: "width 0.4s cubic-bezier(0.16,1,0.3,1), height 0.4s cubic-bezier(0.16,1,0.3,1)",
        }}
      />
      {/* Tight core dot */}
      <motion.div
        className="absolute rounded-full mix-blend-difference"
        style={{
          left: dotX,
          top: dotY,
          x: "-50%",
          y: "-50%",
          width: isPointer ? 10 : 7,
          height: isPointer ? 10 : 7,
          background: "#E8EDF2",
        }}
      />
      {/* Thin ring */}
      <motion.div
        className="absolute rounded-full border"
        style={{
          left: glowX,
          top: glowY,
          x: "-50%",
          y: "-50%",
          width: isPointer ? 44 : 30,
          height: isPointer ? 44 : 30,
          borderColor: "rgba(232,237,242,0.35)",
          borderWidth: 1,
          transition: "width 0.35s cubic-bezier(0.16,1,0.3,1), height 0.35s cubic-bezier(0.16,1,0.3,1)",
        }}
      />
    </div>
  );
}
