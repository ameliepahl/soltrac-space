"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const points = [
  "Lightweight and compact design",
  "Gallium Arsenide or Silicon cell options",
  "In-house electrical and optical testing",
  "Based in Berlin at the EINS Innovation Platform",
];

export default function TechnologySection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section
      ref={ref}
      id="technology"
      className="py-24 md:py-32 bg-[var(--bg)]"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.blockquote
            className="md:pr-8"
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <p
              className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl lg:text-5xl font-light text-[var(--white)] leading-relaxed"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              &ldquo;Efficiency in Orbit. Low Cost on Earth.&rdquo;
            </p>
          </motion.blockquote>
          <motion.ul
            className="space-y-6"
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          >
            {points.map((point, i) => (
              <motion.li
                key={point}
                className="flex items-start gap-3"
                initial={{ opacity: 0, y: 12 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
                }
                transition={{
                  duration: 0.5,
                  delay: 0.3 + i * 0.1,
                  ease: "easeOut",
                }}
              >
                <span className="text-[var(--gold)] mt-1.5">·</span>
                <span
                  className="font-[family-name:var(--font-outfit)] text-[var(--grey)]"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >
                  {point}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
