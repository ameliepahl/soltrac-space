"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const stagger = 0.2;

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1920&q=80"
          alt=""
          fill
          className="object-cover opacity-40"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg)]/80 via-[var(--bg)]/60 to-[var(--bg)]" />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.h1
          className="font-[family-name:var(--font-cormorant)] text-5xl md:text-7xl lg:text-8xl font-light text-[var(--white)] leading-tight mb-8"
          style={{ fontFamily: "var(--font-cormorant)" }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Space-Grade Solar Arrays, Built for the New Space Economy.
        </motion.h1>
        <motion.p
          className="font-[family-name:var(--font-outfit)] text-lg md:text-xl text-[var(--grey)] max-w-2xl mx-auto mb-12"
          style={{ fontFamily: "var(--font-outfit)" }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: stagger, ease: "easeOut" }}
        >
          Silicon and Gallium Arsenide solar arrays for LEO satellites —
          reliable, flight-ready, and priced for commercial mission budgets.
        </motion.p>
        <motion.a
          href="#contact"
          className="inline-block font-[family-name:var(--font-outfit)] text-sm uppercase tracking-[0.2em] px-10 py-4 rounded-full border border-[var(--white)]/60 text-[var(--white)] font-medium hover:border-[var(--white)] hover:bg-[var(--white)]/5 transition-all duration-300"
          style={{ fontFamily: "var(--font-outfit)" }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: stagger * 2, ease: "easeOut" }}
        >
          Start Your Power Budget
        </motion.a>
      </div>
    </section>
  );
}
