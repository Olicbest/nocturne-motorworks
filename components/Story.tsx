"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Story() {
  return (
    <section id="story" className="relative bg-graphite py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[4/5] overflow-hidden"
        >
          <Image
            src="/images/mclaren-720s.jpg"
            alt="McLaren 720S in the mountains"
            fill
            className="object-cover object-center grayscale-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          <p className="font-mono text-[11px] tracking-widest2 uppercase text-copperLight mb-5">
            Why Nocturne
          </p>
          <h2 className="font-display italic text-4xl md:text-5xl text-moonlight leading-tight mb-6 text-balance">
            We don&apos;t list inventory.
            <br />
            We introduce it.
          </h2>
          <p className="text-steel leading-relaxed mb-6 max-w-md">
            Most dealerships photograph cars at noon, under flat light, in a
            parking lot. We wait for the hour when a car actually looks like
            itself — headlamps cutting fog, chrome catching a low sun,
            silhouettes against wet asphalt. Every vehicle here was chosen,
            not stocked.
          </p>
          <p className="text-steel leading-relaxed max-w-md">
            Founded in 2016 by a small group of collectors tired of buying
            cars from spreadsheets, Nocturne now sources and delivers to
            fourteen countries — quietly, and usually within 72 hours.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-sm">
            <StoryStat value="850+" label="Cars placed" />
            <StoryStat value="14" label="Countries" />
            <StoryStat value="9 yrs" label="In business" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StoryStat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display italic text-3xl text-moonlight">{value}</p>
      <p className="font-mono text-[10px] uppercase tracking-widest text-steel mt-1">
        {label}
      </p>
    </div>
  );
}
