"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect } from "react";
import { Vehicle } from "@/lib/vehicles";

export default function VehicleModal({
  vehicle,
  onClose,
}: {
  vehicle: Vehicle | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (vehicle) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [vehicle, onClose]);

  return (
    <AnimatePresence>
      {vehicle && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="absolute inset-0 bg-ink/90 backdrop-blur-md"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.97, y: 20, filter: "blur(6px)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[88vh] overflow-y-auto bg-graphite border border-white/10 grid grid-cols-1 md:grid-cols-2"
          >
            <button
              onClick={onClose}
              data-cursor="pointer"
              className="absolute top-4 right-4 z-20 w-9 h-9 flex items-center justify-center border border-white/20 text-moonlight bg-ink/50 hover:bg-copper hover:border-copper hover:text-ink transition-colors duration-300"
              aria-label="Close"
            >
              ✕
            </button>

            <div className="relative h-64 md:h-full min-h-[280px]">
              <Image
                src={vehicle.image}
                alt={`${vehicle.make} ${vehicle.model}`}
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-ink/60 via-transparent to-transparent" />
            </div>

            <div className="p-7 md:p-10 flex flex-col">
              <p className="font-mono text-[10px] uppercase tracking-widest2 text-copperLight mb-3">
                {vehicle.category} — {vehicle.year}
              </p>
              <h3 className="font-display italic text-3xl md:text-4xl text-moonlight leading-tight mb-4 text-balance">
                {vehicle.make} {vehicle.model}
              </h3>
              <p className="text-steel text-sm leading-relaxed mb-8">
                {vehicle.blurb}
              </p>

              <div className="grid grid-cols-3 gap-4 mb-8 border-y border-white/10 py-6">
                <Spec label="0–60" value={vehicle.zeroToSixty} />
                <Spec label="Top Speed" value={vehicle.topSpeed} />
                <Spec label="Power" value={vehicle.power} />
              </div>

              <div className="mt-auto flex items-center justify-between">
                <span className="font-mono text-xl text-moonlight">
                  ${vehicle.price.toLocaleString()}
                </span>
                <a
                  href="#contact"
                  onClick={onClose}
                  data-cursor="pointer"
                  className="inline-flex items-center gap-2 bg-copper text-ink px-6 py-3 text-xs uppercase tracking-widest font-medium hover:bg-copperLight transition-colors duration-300"
                >
                  Request Viewing
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-mono text-[9px] uppercase tracking-widest text-steel mb-1.5">
        {label}
      </p>
      <p className="font-mono text-sm text-moonlight">{value}</p>
    </div>
  );
}
