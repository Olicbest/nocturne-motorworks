"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { vehicles, Vehicle } from "@/lib/vehicles";
import VehicleCard from "./VehicleCard";
import VehicleModal from "./VehicleModal";

const FILTERS = ["All", "Electric", "Under $100k", "Supercar"] as const;

export default function Inventory() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [active, setActive] = useState<Vehicle | null>(null);

  const filtered = useMemo(() => {
    switch (filter) {
      case "Electric":
        return vehicles.filter((v) => v.make === "Tesla");
      case "Under $100k":
        return vehicles.filter((v) => v.price < 100000);
      case "Supercar":
        return vehicles.filter((v) => v.price > 150000);
      default:
        return vehicles;
    }
  }, [filter]);

  return (
    <section id="inventory" className="relative bg-ink py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-mono text-[11px] tracking-widest2 uppercase text-copperLight mb-4"
            >
              Current Collection
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-display italic text-4xl md:text-6xl text-moonlight text-balance"
            >
              {vehicles.length} vehicles, held in trust.
            </motion.h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                data-cursor="pointer"
                onClick={() => setFilter(f)}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-widest border transition-all duration-300 ${
                  filter === f
                    ? "border-copper bg-copper/10 text-copperLight"
                    : "border-white/10 text-steel hover:border-white/30 hover:text-moonlight"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((v, i) => (
            <VehicleCard key={v.id} vehicle={v} index={i} onOpen={setActive} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-steel font-mono text-sm py-16 text-center">
            Nothing matches that filter right now — check back soon.
          </p>
        )}
      </div>

      <VehicleModal vehicle={active} onClose={() => setActive(null)} />
    </section>
  );
}
