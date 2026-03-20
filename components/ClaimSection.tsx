"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";

export default function ClaimSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [displayPercent, setDisplayPercent] = useState(30);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // ── Sentence entrance ─────────────────────────────────────────────
  // Fades in at start, fades out before "Reclaim" appears
  const textOpacity = useTransform(scrollYProgress, [0, 0.11, 0.76, 0.85], [0, 1, 1, 0]);
  const textY       = useTransform(scrollYProgress, [0, 0.11], [24, 0]);

  // ── Number countdown ──────────────────────────────────────────────
  const counterRaw = useTransform(scrollYProgress, [0.14, 0.60], [30, 9]);
  useMotionValueEvent(counterRaw, "change", (v) => {
    setDisplayPercent(Math.round(v));
  });

  const isUnder10 = displayPercent <= 10;

  // ── Caption "Efficiency in Orbit…" ───────────────────────────────
  // Fades in at ~60%, stays visible for the rest of the section
  const captionOpacity = useTransform(scrollYProgress, [0.62, 0.72], [0, 1]);
  const captionY       = useTransform(scrollYProgress, [0.62, 0.72], [24, 0]);

  // ── Reclaim 20% final phase ───────────────────────────────────────
  // Fades in as countdown text fades out
  const reclaimOpacity = useTransform(scrollYProgress, [0.76, 0.86], [0, 1]);
  const reclaimY       = useTransform(scrollYProgress, [0.76, 0.86], [24, 0]);

  return (
    <div ref={containerRef} style={{ height: "500vh" }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden bg-[var(--bg)]">

        {/* Star field */}
        <div
          className="absolute inset-0 z-[0] pointer-events-none opacity-35"
          style={{
            backgroundImage: `
              radial-gradient(1.5px 1.5px at  8% 12%, rgba(245,245,240,0.6), transparent),
              radial-gradient(1px   1px   at 22% 44%, rgba(136,136,128,0.5), transparent),
              radial-gradient(1.5px 1.5px at 36% 74%, rgba(245,245,240,0.4), transparent),
              radial-gradient(1px   1px   at 48% 22%, rgba(245,245,240,0.5), transparent),
              radial-gradient(1.5px 1.5px at 62% 88%, rgba(136,136,128,0.4), transparent),
              radial-gradient(1px   1px   at 73% 55%, rgba(245,245,240,0.6), transparent),
              radial-gradient(1.5px 1.5px at 84% 30%, rgba(245,245,240,0.3), transparent),
              radial-gradient(1px   1px   at 93% 67%, rgba(136,136,128,0.5), transparent),
              radial-gradient(1px   1px   at 15% 80%, rgba(245,245,240,0.4), transparent),
              radial-gradient(1.5px 1.5px at 55% 40%, rgba(245,245,240,0.3), transparent)
            `,
            backgroundSize: "520px 380px",
          }}
        />

        {/* Atmosphere glow at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-[35%] z-[1] pointer-events-none bg-gradient-to-t from-[#0d1b2e] via-[#0d2b5e]/25 to-transparent rounded-t-[50%]" />

        {/* ── Countdown text (fades out before Reclaim) ─────────────── */}
        <motion.div
          className="absolute inset-0 z-[4] flex flex-col items-center justify-center px-6 text-center"
          style={{ opacity: textOpacity, y: textY, willChange: "transform, opacity" }}
        >
          {/* Top line — crossfade between full sentences to avoid width gap */}
          <div className="relative mb-2 md:mb-4">
            {/* Invisible spacer maintains height of the longer line */}
            <p
              className="invisible pointer-events-none font-[family-name:var(--font-cormorant)] text-lg md:text-2xl font-light tracking-wide"
              aria-hidden="true"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Solar arrays traditionally consume
            </p>
            <motion.p
              className="absolute inset-0 flex items-center justify-center font-[family-name:var(--font-cormorant)] text-lg md:text-2xl font-light text-[var(--grey)] tracking-wide"
              animate={{ opacity: isUnder10 ? 0 : 1 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Solar arrays traditionally consume
            </motion.p>
            <motion.p
              className="absolute inset-0 flex items-center justify-center font-[family-name:var(--font-cormorant)] text-lg md:text-2xl font-light text-[var(--grey)] tracking-wide"
              animate={{ opacity: isUnder10 ? 1 : 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              initial={{ opacity: 0 }}
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Solar arrays now consume
            </motion.p>
          </div>

          {/* Giant number */}
          <div className="my-2 md:my-4">
            <span
              className="font-[family-name:var(--font-cormorant)] font-light text-[var(--white)] tabular-nums leading-none"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(5rem, 18vw, 18rem)",
                willChange: "contents",
              }}
            >
              {isUnder10 ? "under 10" : displayPercent}%
            </span>
          </div>

          <p
            className="font-[family-name:var(--font-cormorant)] text-lg md:text-2xl font-light text-[var(--grey)] mt-2 md:mt-4 tracking-wide"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            of your mission budget.
          </p>
        </motion.div>

        {/* ── Reclaim 20% (replaces countdown) ─────────────────────── */}
        <motion.div
          className="absolute inset-0 z-[4] flex flex-col items-center justify-center px-6 text-center pointer-events-none"
          style={{ opacity: reclaimOpacity, y: reclaimY, willChange: "transform, opacity" }}
        >
          <p
            className="font-[family-name:var(--font-cormorant)] text-lg md:text-2xl font-light text-[var(--grey)] mb-2 md:mb-4 tracking-wide"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Reclaim
          </p>
          <div className="my-2 md:my-4">
            <span
              className="font-[family-name:var(--font-cormorant)] font-light text-[var(--white)] leading-none"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(5rem, 18vw, 18rem)",
              }}
            >
              20%
            </span>
          </div>
          <p
            className="font-[family-name:var(--font-cormorant)] text-lg md:text-2xl font-light text-[var(--grey)] mt-2 md:mt-4 tracking-wide"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            of your mission budget.
          </p>
        </motion.div>

        {/* ── Caption "Efficiency in Orbit. Low Cost on Earth." ─────── */}
        <motion.div
          className="absolute inset-x-0 bottom-20 md:bottom-24 z-[5] flex justify-center px-6 pointer-events-none"
          style={{ opacity: captionOpacity, y: captionY, willChange: "transform, opacity" }}
        >
          <p
            className="font-[family-name:var(--font-cormorant)] text-2xl md:text-3xl lg:text-4xl font-light text-[var(--gold)] italic text-center"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            &ldquo;Efficiency in Orbit. Low Cost on Earth.&rdquo;
          </p>
        </motion.div>

      </div>
    </div>
  );
}
