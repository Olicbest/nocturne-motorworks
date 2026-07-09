"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import { stats } from "@/lib/vehicles";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const revealX = useSpring(mx, { damping: 26, stiffness: 90, mass: 0.8 });
  const revealY = useSpring(my, { damping: 26, stiffness: 90, mass: 0.8 });

  const [maskPos, setMaskPos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    setReady(true);
    const unsubX = revealX.on("change", (v) =>
      setMaskPos((p) => ({ ...p, x: v }))
    );
    const unsubY = revealY.on("change", (v) =>
      setMaskPos((p) => ({ ...p, y: v }))
    );
    return () => {
      unsubX();
      unsubY();
    };
  }, [revealX, revealY]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    mx.set(x);
    my.set(y);
  };

  return (
    <section
      id="top"
      ref={containerRef}
      onMouseMove={handleMove}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink vignette"
    >
      {/* Base darkened image */}
      <div className="absolute inset-0">
        <Image
          src="/images/bugatti-chiron.jpg"
          alt="Bugatti Chiron in the dark"
          fill
          priority
          className="object-cover object-center opacity-[0.16] scale-[1.08]"
        />
      </div>

      {/* Revealed, saturated layer masked to cursor position — the signature moment */}
      <div
        className="absolute inset-0 transition-[mask-position] duration-75"
        style={{
          maskImage:
            "radial-gradient(circle 260px at var(--x) var(--y), black 0%, rgba(0,0,0,0.5) 45%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(circle 260px at var(--x) var(--y), black 0%, rgba(0,0,0,0.5) 45%, transparent 78%)",
          // @ts-ignore
          "--x": `${maskPos.x}%`,
          "--y": `${maskPos.y}%`,
        }}
      >
        <Image
          src="/images/bugatti-chiron.jpg"
          alt=""
          fill
          className="object-cover object-center scale-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-ink/20" />
      </div>

      {/* Ambient copper glow following the light source */}
      <div
        className="absolute inset-0 pointer-events-none mix-blend-screen opacity-40"
        style={{
          background: `radial-gradient(circle 320px at ${maskPos.x}% ${maskPos.y}%, rgba(201,118,47,0.35), transparent 70%)`,
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/20 to-ink" />

      {/* Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-10 flex flex-col justify-end pb-16 md:pb-24">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="font-mono text-[11px] tracking-widest2 uppercase text-copperLight mb-6"
        >
          Est. {stats.founded} — Private Sale Only
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.55 }}
          className="font-display italic text-[13vw] sm:text-[9vw] md:text-[6.4vw] leading-[0.95] text-moonlight text-balance max-w-4xl"
        >
          Move your cursor.
          <br />
          Find what&apos;s waiting.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.85 }}
          className="mt-8 max-w-lg text-steel text-base md:text-lg font-body leading-relaxed text-balance"
        >
          Every car in our collection is sourced, inspected, and delivered
          discreetly — {stats.vehicles} vehicles currently held, none of them
          listed anywhere else.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.05 }}
          className="mt-10 flex flex-wrap items-center gap-6"
        >
          <a
            href="#inventory"
            data-cursor="pointer"
            className="inline-flex items-center gap-3 bg-copper text-ink px-7 py-3.5 text-sm uppercase tracking-widest font-medium hover:bg-copperLight transition-colors duration-300"
          >
            View Inventory
          </a>
          <div className="flex items-center gap-4 font-mono text-xs text-steel">
            <span>{stats.countries} countries served</span>
            <span className="w-1 h-1 rounded-full bg-steelDim" />
            <span>{stats.avgDelivery} avg. delivery</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 right-6 md:right-10 z-10 flex flex-col items-center gap-3 text-steel"
      >
        <span className="font-mono text-[10px] tracking-widest2 uppercase [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="w-px h-10 bg-gradient-to-b from-steel to-transparent animate-drift" />
      </motion.div>
    </section>
  );
}
