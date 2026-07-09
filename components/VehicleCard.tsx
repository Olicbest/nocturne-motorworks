"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Vehicle } from "@/lib/vehicles";

export default function VehicleCard({
  vehicle,
  index,
  onOpen,
}: {
  vehicle: Vehicle;
  index: number;
  onOpen: (v: Vehicle) => void;
}) {
  return (
    <motion.button
      onClick={() => onOpen(vehicle)}
      data-cursor="pointer"
      initial={{ opacity: 0, y: 60, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 1.1,
        ease: [0.22, 1, 0.36, 1],
        delay: (index % 3) * 0.12,
      }}
      className="group relative text-left overflow-hidden bg-graphite border border-white/5 hover:border-copper/40 transition-colors duration-500"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={vehicle.image}
          alt={`${vehicle.make} ${vehicle.model}`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-center scale-[1.06] group-hover:scale-[1.14] transition-transform duration-[1400ms] ease-slowmo grayscale-[0.55] group-hover:grayscale-0 brightness-[0.75] group-hover:brightness-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-80" />

        <div className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-widest2 text-copperLight opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          {vehicle.category}
        </div>

        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-steel">
              {vehicle.year}
            </p>
            <h3 className="font-display italic text-2xl text-moonlight leading-tight mt-1">
              {vehicle.make} {vehicle.model}
            </h3>
          </div>
        </div>
      </div>

      <div className="p-5 flex items-center justify-between">
        <span className="font-mono text-sm text-moonlight">
          ${vehicle.price.toLocaleString()}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-steel group-hover:text-copperLight transition-colors duration-300 flex items-center gap-1.5">
          Details
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </motion.button>
  );
}
