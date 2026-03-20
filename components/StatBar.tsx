"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { label: "Power Range", value: "100W to 2000W" },
  { label: "Cell Type", value: "Gallium Arsenide and Silicon" },
  { label: "Lead Time", value: "Weeks, not months" },
  { label: "Cost Reduction", value: "Up to 75%" },
];

export default function StatBar() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="w-full bg-[var(--surface)] py-16 md:py-20"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: "easeOut",
              }}
            >
              <p
                className="font-[family-name:var(--font-outfit)] text-xs uppercase tracking-[0.25em] text-[var(--grey)] mb-2"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                {stat.label}
              </p>
              <p
                className="font-[family-name:var(--font-cormorant)] text-2xl md:text-3xl font-light text-[var(--white)]"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {stat.value}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
