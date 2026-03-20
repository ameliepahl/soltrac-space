"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

// ─────────────────────────────────────────────────────────────────
// SVG: GaAs cell — fine grid with two busbars (Card 2 illustration)
// ─────────────────────────────────────────────────────────────────
function GaAsCellSVG() {
  const step = 44.4;
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="396" height="396" stroke="currentColor" strokeWidth="1.5" />
      {Array.from({ length: 8 }, (_, i) => (
        <line key={`v${i}`} x1={(i + 1) * step} y1="2" x2={(i + 1) * step} y2="398"
          stroke="currentColor" strokeWidth="0.35" strokeOpacity="0.45" />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <line key={`h${i}`} x1="2" y1={(i + 1) * step} x2="398" y2={(i + 1) * step}
          stroke="currentColor" strokeWidth="0.35" strokeOpacity="0.45" />
      ))}
      <line x1="2" y1="133" x2="398" y2="133" stroke="currentColor" strokeWidth="3" />
      <line x1="2" y1="267" x2="398" y2="267" stroke="currentColor" strokeWidth="3" />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={`f${i}`} x1={i * step} y1="133" x2={i * step} y2="267"
          stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.5" />
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────
// Spec row
// ─────────────────────────────────────────────────────────────────
function SpecRow({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-4">
      <div
        className="shrink-0"
        style={{ width: 20, height: 1, backgroundColor: "rgba(232,82,10,0.9)" }}
      />
      <span
        className="font-[family-name:var(--font-outfit)] text-sm text-[var(--grey)]"
        style={{ fontFamily: "var(--font-outfit)" }}
      >
        {text}
      </span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// Card
// ─────────────────────────────────────────────────────────────────
type CardProps = {
  number: string;
  category: string;
  headline: string;
  subline: string;
  specs: string[];
  linkLabel: string;
  href: string;
  /** Real photo — fades edges into bg */
  photoSrc?: string;
  /** SVG fallback illustration */
  svgIllustration?: ReactNode;
  glowOrigin: string;
  isInView: boolean;
  slideFrom: "left" | "right";
  borderBottom?: boolean;
};

const ease = [0.25, 0.46, 0.45, 0.94] as const;

function Card({
  number, category, headline, subline, specs,
  linkLabel, href, photoSrc, svgIllustration, glowOrigin,
  isInView: sectionInView, slideFrom, borderBottom,
}: CardProps) {
  const [hovered, setHovered] = useState(false);
  const xOff = slideFrom === "left" ? -40 : 40;

  return (
    <motion.div
      className={`relative w-full min-h-[80vh] overflow-hidden bg-[var(--bg)]${
        borderBottom ? " border-b border-[var(--border)]" : ""
      }`}
      initial={{ x: xOff, opacity: 0 }}
      animate={sectionInView ? { x: 0, opacity: 1 } : { x: xOff, opacity: 0 }}
      transition={{ duration: 0.8, ease, delay: slideFrom === "right" ? 0.12 : 0 }}
    >
      <Link
        href={href}
        className="relative flex w-full h-full min-h-[80vh]"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Hover glow */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-700 z-[2]"
          style={{
            background: `radial-gradient(circle at ${glowOrigin}, rgba(232,82,10,0.10) 0%, transparent 55%)`,
            opacity: hovered ? 1 : 0,
          }}
        />

        {/* ── Right visual — photo or SVG ── */}
        {photoSrc ? (
          // Real photo with all-edge fade into dark background
          <div
            className="absolute right-0 top-0 w-[54%] h-full pointer-events-none z-[1]"
            style={{
              maskImage:
                "radial-gradient(ellipse 82% 85% at 58% 50%, black 22%, transparent 68%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 82% 85% at 58% 50%, black 22%, transparent 68%)",
            }}
          >
            <Image
              src={photoSrc}
              alt={headline}
              fill
              className="object-cover object-center"
              sizes="54vw"
            />
          </div>
        ) : (
          // SVG illustration at low opacity
          <div
            className="absolute right-0 top-0 w-[54%] h-full flex items-center
                       justify-center pointer-events-none transition-opacity duration-700
                       z-[1] px-[4vw]"
            style={{
              color: "rgba(232,82,10,1)",
              opacity: hovered ? 0.13 : 0.07,
            }}
          >
            {svgIllustration}
          </div>
        )}

        {/* ── Text content ── */}
        <div className="relative z-[3] flex flex-col justify-between w-full min-h-[80vh]
                        pt-10 pb-14 pl-[10vw] pr-6 md:pr-[52vw]">
          {/* Corner label */}
          <p
            className="font-[family-name:var(--font-outfit)] text-xs uppercase
                       tracking-[0.35em] text-[var(--grey)]"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            {number} — {category}
          </p>

          {/* Main block */}
          <div>
            <h2
              className="font-[family-name:var(--font-cormorant)] font-light
                         text-[var(--white)] leading-tight mb-5"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(2rem, 3.8vw, 3.5rem)",
              }}
            >
              {headline}
            </h2>
            <p
              className="font-[family-name:var(--font-outfit)] text-sm md:text-base
                         text-[var(--grey)] mb-10 max-w-md leading-relaxed"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              {subline}
            </p>
            <div className="flex flex-col gap-[14px] mb-12">
              {specs.map((s) => (
                <SpecRow key={s} text={s} />
              ))}
            </div>
            {/* Link with arrow shift */}
            <div className="flex items-center gap-2">
              <span
                className="font-[family-name:var(--font-outfit)] text-sm uppercase
                           tracking-[0.2em] text-[var(--white)]"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                {linkLabel.replace(" →", "")}
              </span>
              <span
                className="text-[var(--white)] transition-transform duration-300"
                style={{ transform: hovered ? "translateX(4px)" : "translateX(0px)" }}
              >
                →
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────
// Main export — stacked cards
// ─────────────────────────────────────────────────────────────────
export default function ProductCards() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section
      ref={sectionRef}
      className="flex flex-col border-t border-[var(--border)] bg-[var(--bg)]"
    >
      {/* Card 1 — Solar Arrays with real product photo */}
      <Card
        number="01"
        category="Solar Arrays"
        headline="Deployable & Body-Mounted Arrays"
        subline="For satellite integrators building micro, mini, and small satellites for LEO missions."
        specs={[
          "100 Watts to 2000 Watts power range",
          "Gallium Arsenide or Silicon cell options",
          "Available for all CubeSat sizes",
          "Plug and play integration",
        ]}
        linkLabel="View Arrays →"
        href="/products/arrays"
        photoSrc="/solar-array-product.png"
        glowOrigin="100% 0%"
        isInView={isInView}
        slideFrom="left"
        borderBottom
      />

      {/* Card 2 — Cells & Strings with real product photo */}
      <Card
        number="02"
        category="Cells & Strings"
        headline="Triple Junction Gallium Arsenide Cells"
        subline="For satellite manufacturers and engineers who source cells and strings directly for integration."
        specs={[
          "30% efficiency, beginning of life, AM0",
          "Coverglass interconnected cells in two sizes",
          "Custom string configurations available",
          "Individual test report per cell",
        ]}
        linkLabel="View Cells & Strings →"
        href="/products/cells"
        photoSrc="/gaas-cells-product.png"
        glowOrigin="100% 100%"
        isInView={isInView}
        slideFrom="right"
      />
    </section>
  );
}
