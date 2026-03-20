"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const perks = [
  {
    context: "Keeping your mission on schedule",
    lines: ["Reduce your lead time", "to weeks, not months"],
  },
  {
    context:
      "Reducing your mission costs without compromising on space-grade reliability",
    lines: ["Up to 75% less than", "incumbent suppliers"],
  },
];

function PerkPanel({ perk }: { perk: (typeof perks)[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <div
      ref={ref}
      className="min-h-screen flex items-center border-t border-[var(--border)]"
    >
      <div className="w-full max-w-6xl mx-auto px-12 md:px-24 lg:px-32 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-16 md:gap-24 items-center py-24">
        <motion.p
          className="font-[family-name:var(--font-outfit)] text-[var(--grey)] text-sm leading-relaxed"
          style={{ fontFamily: "var(--font-outfit)" }}
          initial={{ opacity: 0, x: -24 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        >
          {perk.context}
        </motion.p>
        <motion.p
          className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal text-[var(--white)] leading-tight text-center md:text-left"
          style={{ fontFamily: "var(--font-cormorant)" }}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {perk.lines.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </motion.p>
      </div>
    </div>
  );
}

export default function PerksSection() {
  return (
    <section className="bg-[var(--bg)]">
      {perks.map((perk, i) => (
        <PerkPanel key={i} perk={perk} />
      ))}
    </section>
  );
}
