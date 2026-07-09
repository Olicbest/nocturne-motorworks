"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Footer() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <footer id="contact" className="relative bg-ink border-t border-white/5">
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32 grid grid-cols-1 md:grid-cols-2 gap-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-[11px] tracking-widest2 uppercase text-copperLight mb-5">
            Request a Viewing
          </p>
          <h2 className="font-display italic text-4xl md:text-5xl text-moonlight leading-tight mb-6 text-balance">
            The right car doesn&apos;t stay
            <br />
            listed for long.
          </h2>
          <p className="text-steel leading-relaxed max-w-md">
            Tell us what you&apos;re looking for and we&apos;ll set up a
            private viewing — in person, or on a call, whichever gets you
            behind the wheel faster.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          {submitted ? (
            <div className="border border-copper/40 bg-copper/5 p-8">
              <p className="font-display italic text-2xl text-moonlight mb-2">
                Message received.
              </p>
              <p className="text-steel text-sm">
                Someone from our team will reach out within one business day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <Field label="Name" type="text" required />
              <Field label="Email" type="email" required />
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-widest text-steel mb-2">
                  What are you after?
                </label>
                <textarea
                  required
                  rows={3}
                  className="w-full bg-transparent border-b border-white/15 py-2 text-moonlight placeholder:text-steelDim focus:outline-none focus:border-copper transition-colors duration-300 resize-none"
                  placeholder="A weekend car, something electric, a daily that doesn't feel like one..."
                />
              </div>
              <button
                type="submit"
                data-cursor="pointer"
                className="inline-flex items-center gap-2 bg-copper text-ink px-7 py-3.5 text-sm uppercase tracking-widest font-medium hover:bg-copperLight transition-colors duration-300"
              >
                Send Request
              </button>
            </form>
          )}
        </motion.div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-display italic text-lg text-moonlight">
          Nocturne Motorworks
        </span>
        <p className="font-mono text-[10px] uppercase tracking-widest text-steel">
          © {new Date().getFullYear()} — Private Sale Only — Design Portfolio Piece
        </p>
      </div>
    </footer>
  );
}

function Field({
  label,
  type,
  required,
}: {
  label: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block font-mono text-[10px] uppercase tracking-widest text-steel mb-2">
        {label}
      </label>
      <input
        type={type}
        required={required}
        className="w-full bg-transparent border-b border-white/15 py-2 text-moonlight placeholder:text-steelDim focus:outline-none focus:border-copper transition-colors duration-300"
      />
    </div>
  );
}
