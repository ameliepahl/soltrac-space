"use client";

import { motion } from "framer-motion";

const ease = [0.25, 0.46, 0.45, 0.94] as const;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease },
  },
};

export default function ProductHero() {
  return (
    <section className="relative flex items-center justify-center min-h-screen bg-[var(--bg)] overflow-hidden">
      {/* Radial gold glow — top center, same treatment as homepage */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% -2%, rgba(201,168,76,0.18) 0%, transparent 70%)",
        }}
      />

      <motion.div
        className="relative z-[1] flex flex-col items-center text-center px-6 max-w-5xl"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* Gold label */}
        <motion.p
          variants={fadeUp}
          className="font-[family-name:var(--font-outfit)] text-xs uppercase tracking-[0.45em] text-[var(--gold)] mb-10"
          style={{ fontFamily: "var(--font-outfit)" }}
        >
          Product Portfolio
        </motion.p>

        {/* Headline — each line staggers in */}
        <h1
          className="font-[family-name:var(--font-cormorant)] font-light text-[var(--white)] leading-tight mb-10"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(2.8rem, 7.5vw, 6.5rem)",
          }}
        >
          {["Solar Arrays.", "Gallium Arsenide Cells.", "Built for LEO."].map((line) => (
            <motion.span key={line} variants={fadeUp} className="block">
              {line}
            </motion.span>
          ))}
        </h1>

        {/* Subline */}
        <motion.p
          variants={fadeUp}
          className="font-[family-name:var(--font-outfit)] text-base md:text-lg text-[var(--grey)] tracking-[0.05em]"
          style={{ fontFamily: "var(--font-outfit)" }}
        >
          Two product lines. One supplier. Weeks to delivery.
        </motion.p>
      </motion.div>

      {/* Fade to bg — leads eye into product cards */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[var(--bg)] to-transparent pointer-events-none" />
    </section>
  );
}
