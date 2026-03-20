"use client";

import { motion } from "framer-motion";

const ease = [0.25, 0.46, 0.45, 0.94] as const;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.08 } },
};

const item = {
  hidden:   { opacity: 0, y: 18 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

export default function TechHero() {
  return (
    <section
      id="tech-hero"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden
                 pb-20 pl-6 md:pl-[max(48px,8vw)]"
    >
      {/* Faint grid, masked at edges */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 90% 90% at 50% 50%, black 20%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 90% at 50% 50%, black 20%, transparent 78%)",
        }}
      />

      {/* Orange radial glow — top center */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 0%, rgba(201,168,76,0.11) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-3xl"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* Label */}
        <motion.p
          variants={item}
          className="font-[family-name:var(--font-outfit)] text-xs uppercase
                     tracking-[0.45em] mb-10"
          style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
        >
          Technology
        </motion.p>

        {/* Headline */}
        <h1
          className="font-[family-name:var(--font-cormorant)] font-light leading-[1.05] mb-10"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(3rem, 8vw, 7rem)",
          }}
        >
          {(["Reliable.", "Cost-efficient."] as const).map((line) => (
            <motion.span key={line} variants={item} className="block text-[var(--white)]">
              {line}
            </motion.span>
          ))}
          <motion.span
            variants={item}
            className="block"
            style={{ color: "#c9a84c" }}
          >
            Vertically integrated.
          </motion.span>
        </h1>

        {/* Subline */}
        <motion.p
          variants={item}
          className="font-[family-name:var(--font-outfit)] text-base md:text-lg
                     text-[var(--grey)] leading-relaxed tracking-[0.03em]"
          style={{ fontFamily: "var(--font-outfit)", maxWidth: 520 }}
        >
          Every mechanical component, every cell, every array — designed, tested,
          and built by our team. No black-box suppliers. No hidden markups.
        </motion.p>
      </motion.div>
    </section>
  );
}
