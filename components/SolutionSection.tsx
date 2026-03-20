"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function SolutionSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      ref={ref}
      className="min-h-screen flex items-center justify-center bg-[var(--bg)] py-24"
    >
      <div className="max-w-3xl mx-auto px-8 md:px-16 text-center">
        <motion.p
          className="font-[family-name:var(--font-outfit)] text-xs uppercase tracking-[0.35em] font-bold text-[var(--grey)] mb-8"
          style={{ fontFamily: "var(--font-outfit)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Solution
        </motion.p>
        <motion.p
          className="font-[family-name:var(--font-cormorant)] text-3xl md:text-5xl lg:text-6xl font-light text-[var(--white)] leading-snug"
          style={{ fontFamily: "var(--font-cormorant)" }}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
        >
          Making space-grade solar power accessible to every commercial
          satellite mission.
        </motion.p>
      </div>
    </section>
  );
}
