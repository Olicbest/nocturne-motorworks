"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink/80 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        <a href="#top" data-cursor="pointer" className="flex items-baseline gap-2">
          <span className="font-display italic text-2xl tracking-wide text-moonlight">
            Nocturne
          </span>
          <span className="hidden sm:inline text-[10px] tracking-widest2 uppercase text-steel font-mono">
            Motorworks
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10 text-sm font-mono uppercase tracking-widest">
          <a href="#inventory" data-cursor="pointer" className="text-steel hover:text-moonlight transition-colors duration-300">
            Inventory
          </a>
          <a href="#story" data-cursor="pointer" className="text-steel hover:text-moonlight transition-colors duration-300">
            Story
          </a>
          <a href="#contact" data-cursor="pointer" className="text-steel hover:text-moonlight transition-colors duration-300">
            Contact
          </a>
        </nav>

        <a
          href="#contact"
          data-cursor="pointer"
          className="hidden md:inline-flex items-center gap-2 border border-copper/50 text-copperLight text-xs uppercase tracking-widest px-5 py-2.5 hover:bg-copper hover:text-ink hover:border-copper transition-all duration-300"
        >
          Request Viewing
        </a>

        <a
          href="#inventory"
          data-cursor="pointer"
          className="md:hidden text-xs uppercase tracking-widest text-moonlight border border-white/20 px-4 py-2"
        >
          Menu
        </a>
      </div>
    </motion.header>
  );
}
