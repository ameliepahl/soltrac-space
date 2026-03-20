"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function ProductCTABand() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative border-t border-[var(--border)] bg-[var(--bg)] overflow-hidden"
    >
      {/* Radial gold glow — left side atmospheric */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 90% at -5% 50%, rgba(201,168,76,0.10) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-[1] flex flex-col md:flex-row items-start md:items-center justify-between gap-10 px-[10vw] py-20 md:py-24">
        {/* Left: headline + subline */}
        <div className="max-w-xl">
          <h2
            className="font-[family-name:var(--font-cormorant)] font-light text-[var(--white)]
                       leading-tight mb-4"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(1.9rem, 4vw, 3.2rem)",
            }}
          >
            Not sure where to start?
          </h2>
          <p
            className="font-[family-name:var(--font-outfit)] text-sm md:text-base
                       text-[var(--grey)] leading-relaxed"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            Tell us your satellite class, orbit, and power budget — we will recommend
            the right product and size it for your mission.
          </p>
        </div>

        {/* Right: primary filled CTA */}
        <a
          href="/get-in-touch"
          className="shrink-0 inline-flex font-[family-name:var(--font-outfit)] text-sm uppercase
                     tracking-[0.2em] px-10 py-4 rounded-full border border-[var(--white)]/60
                     text-[var(--white)] font-medium hover:border-[var(--white)]
                     hover:bg-[var(--white)]/5 transition-all duration-300"
          style={{ fontFamily: "var(--font-outfit)" }}
        >
          Talk to an Engineer
        </a>
      </div>
    </motion.section>
  );
}
