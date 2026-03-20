"use client";

import { motion } from "framer-motion";

const ease = [0.25, 0.46, 0.45, 0.94] as const;
const reveal = { duration: 0.7, ease };

function SpecRow({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-4 py-[10px] border-b border-[var(--border)]">
      <span
        className="shrink-0 font-[family-name:var(--font-outfit)] text-sm"
        style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
      >
        —
      </span>
      <span
        className="font-[family-name:var(--font-outfit)] text-sm text-[var(--grey)] leading-relaxed"
        style={{ fontFamily: "var(--font-outfit)" }}
      >
        {text}
      </span>
    </div>
  );
}

function Badge({ label }: { label: string }) {
  return (
    <span
      className="inline-block font-[family-name:var(--font-outfit)] text-[10px]
                 uppercase tracking-[0.2em] px-2 py-[3px]"
      style={{
        fontFamily: "var(--font-outfit)",
        border: "1px solid #c9a84c",
        color: "#c9a84c",
      }}
    >
      {label}
    </span>
  );
}

// ── SVG: Silicon Cell Module ──────────────────────────────────────
function SiliconCellSVG() {
  const blue = "rgba(100,150,220,1)";
  const blueFaint = "rgba(100,150,220,0.4)";
  const bluePanel = "rgba(100,150,220,0.12)";
  const colsX  = [55, 82, 109, 136, 163, 190, 217];
  const rowsY  = [45, 72, 99, 126, 153, 180];

  return (
    <svg viewBox="0 0 280 220" width="100%" xmlns="http://www.w3.org/2000/svg">
      {/* Cell body */}
      <rect x="18" y="18" width="244" height="184"
        fill={bluePanel} stroke={blue} strokeWidth="0.7"/>

      {/* Interior grid columns */}
      {colsX.map(x =>
        <line key={x} x1={x} y1="18" x2={x} y2="202"
          stroke={blueFaint} strokeWidth="0.35" opacity="0.55"/>
      )}
      {/* Interior grid rows */}
      {rowsY.map(y =>
        <line key={y} x1="18" y1={y} x2="262" y2={y}
          stroke={blueFaint} strokeWidth="0.35" opacity="0.55"/>
      )}

      {/* Front contact lines (thicker vertical) */}
      <line x1="18" y1="18" x2="18" y2="202"
        stroke={blue} strokeWidth="0.8"/>
      <line x1="262" y1="18" x2="262" y2="202"
        stroke={blue} strokeWidth="0.8"/>

      {/* Back contact pads at bottom */}
      {[38, 78, 118, 158, 198, 238].map(x =>
        <rect key={x} x={x} y="196" width="16" height="10"
          fill={blue} opacity="0.7"/>
      )}

      {/* Glint highlight */}
      <rect x="24" y="24" width="22" height="12"
        fill="white" opacity="0.07"/>

      {/* "Back contact" label */}
      <text x="140" y="212" fontSize="8" textAnchor="middle"
        fill="rgba(100,150,220,0.4)" fontFamily="monospace">
        back contact — no front grid shadowing
      </text>
    </svg>
  );
}

// ── SVG: Gallium Arsenide Cell ────────────────────────────────────
function GaAsCellSVG() {
  const colsX = [52, 90, 128, 166, 204, 242];
  const rowsY  = [42, 77, 112, 147, 182];

  return (
    <svg viewBox="0 0 280 220" width="100%" xmlns="http://www.w3.org/2000/svg">
      {/* Cell body */}
      <rect x="18" y="18" width="244" height="184"
        fill="rgba(201,168,76,0.13)" stroke="#c9a84c" strokeWidth="0.7"/>

      {/* Fine interior grid */}
      {colsX.map(x =>
        <line key={x} x1={x} y1="18" x2={x} y2="202"
          stroke="#c9a84c" strokeWidth="0.3" opacity="0.4"/>
      )}
      {rowsY.map(y =>
        <line key={y} x1="18" y1={y} x2="262" y2={y}
          stroke="#c9a84c" strokeWidth="0.3" opacity="0.4"/>
      )}

      {/* Thick horizontal busbars */}
      <line x1="18" y1="80" x2="262" y2="80"
        stroke="#c9a84c" strokeWidth="1.8" opacity="0.85"/>
      <line x1="18" y1="140" x2="262" y2="140"
        stroke="#c9a84c" strokeWidth="1.8" opacity="0.85"/>

      {/* Coverglass shimmer — top-left */}
      <rect x="22" y="22" width="36" height="20"
        fill="white" opacity="0.07"/>
      <line x1="22" y1="22" x2="58" y2="22"
        stroke="white" strokeWidth="0.4" opacity="0.12"/>
      <line x1="22" y1="42" x2="58" y2="42"
        stroke="white" strokeWidth="0.4" opacity="0.12"/>

      {/* Bypass diode indicator — bottom right */}
      <circle cx="243" cy="185" r="11"
        fill="#1e1e20" stroke="#c9a84c" strokeWidth="0.8" opacity="0.9"/>
      <text x="243" y="189" fontSize="6" textAnchor="middle"
        fill="rgba(201,168,76,0.7)" fontFamily="monospace">BD</text>

      {/* Glint */}
      <rect x="24" y="24" width="18" height="10"
        fill="white" opacity="0.08"/>

      <text x="140" y="212" fontSize="8" textAnchor="middle"
        fill="rgba(201,168,76,0.35)" fontFamily="monospace">
        coverglass anti-reflection coated
      </text>
    </svg>
  );
}

// ── Main Component ────────────────────────────────────────────────
export default function CellTechnologySection() {
  return (
    <section
      id="tech-cells"
      className="bg-[var(--surface)] py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16">

        {/* Label + Headline + Body */}
        <motion.div
          className="max-w-2xl mb-20"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={reveal}
        >
          <p
            className="font-[family-name:var(--font-outfit)] text-xs uppercase
                       tracking-[0.45em] mb-8"
            style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
          >
            02 — Cell Technology
          </p>
          <h2
            className="font-[family-name:var(--font-cormorant)] font-light
                       text-[var(--white)] leading-tight mb-8"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2rem, 4.5vw, 3.75rem)",
            }}
          >
            All cell types have flight heritage.
          </h2>
          <p
            className="font-[family-name:var(--font-outfit)] text-base
                       text-[var(--grey)] leading-relaxed"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            Two cell technologies — Silicon for cost-driven missions, Gallium
            Arsenide for missions that demand maximum efficiency and radiation
            hardness. Both proven in orbit.
          </p>
        </motion.div>

        {/* Two cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 border border-[var(--border)] mb-0">

          {/* Silicon Cell Card */}
          <motion.div
            className="border-b md:border-b-0 md:border-r border-[var(--border)]
                       p-8 md:p-12"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={reveal}
          >
            <div className="flex items-start justify-between mb-8">
              <p
                className="font-[family-name:var(--font-outfit)] text-[10px] uppercase
                           tracking-[0.35em] text-[var(--grey)]"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                Silicon
              </p>
              <Badge label="Flight Proven" />
            </div>
            <div className="w-full mb-10">
              <SiliconCellSVG />
            </div>
            <h3
              className="font-[family-name:var(--font-cormorant)] font-light
                         text-[var(--white)] mb-8"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
              }}
            >
              Silicon Cell Module
            </h3>
            {/* Large efficiency number */}
            <div className="mb-8">
              <p
                className="font-[family-name:var(--font-cormorant)] font-light
                           leading-none mb-2"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "clamp(3.5rem, 7vw, 5.5rem)",
                  color: "#6496DC",
                }}
              >
                25%
              </p>
              <p
                className="font-[family-name:var(--font-outfit)] text-[11px]
                           uppercase tracking-[0.25em] text-[var(--grey)]"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                Efficiency — beginning of life, AM0
              </p>
            </div>
            <div>
              <SpecRow text="Available for all CubeSat sizes" />
              <SpecRow text="Highly cost-efficient and easy to handle" />
              <SpecRow text="Back contact design — no front grid shadowing" />
              <SpecRow text="Polycarbonate encapsulation" />
            </div>
          </motion.div>

          {/* GaAs Cell Card */}
          <motion.div
            className="p-8 md:p-12"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={reveal}
          >
            <div className="flex items-start justify-between mb-8">
              <p
                className="font-[family-name:var(--font-outfit)] text-[10px] uppercase
                           tracking-[0.35em] text-[var(--grey)]"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                Gallium Arsenide
              </p>
              <Badge label="Flight Proven" />
            </div>
            <div className="w-full mb-10">
              <GaAsCellSVG />
            </div>
            <h3
              className="font-[family-name:var(--font-cormorant)] font-light
                         text-[var(--white)] mb-8"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
              }}
            >
              Gallium Arsenide Cells and Strings
            </h3>
            {/* Large efficiency number */}
            <div className="mb-8">
              <p
                className="font-[family-name:var(--font-cormorant)] font-light
                           leading-none mb-2"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "clamp(3.5rem, 7vw, 5.5rem)",
                  color: "#c9a84c",
                }}
              >
                30%
              </p>
              <p
                className="font-[family-name:var(--font-outfit)] text-[11px]
                           uppercase tracking-[0.25em] text-[var(--grey)]"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                Efficiency — beginning of life, AM0
              </p>
            </div>
            <div>
              <SpecRow text="Triple junction architecture for maximum efficiency" />
              <SpecRow text="Superior radiation hardness for long missions" />
              <SpecRow text="External Silicon bypass diode included" />
              <SpecRow text="Anti-reflection coated cover glass" />
            </div>
          </motion.div>

        </div>

        {/* Efficiency Comparison Bar */}
        <motion.div
          className="border border-t-0 border-[var(--border)] p-8 md:p-12"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ ...reveal, delay: 0.1 }}
        >
          <p
            className="font-[family-name:var(--font-outfit)] text-[10px] uppercase
                       tracking-[0.35em] text-[var(--grey)] mb-10"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            Efficiency comparison — beginning of life, AM0
          </p>

          {/* Silicon bar */}
          <div className="flex items-center gap-6 mb-6">
            <p
              className="font-[family-name:var(--font-outfit)] text-xs uppercase
                         tracking-[0.2em] text-[var(--grey)] w-44 shrink-0"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Silicon
            </p>
            <div className="flex-1 h-[3px] bg-[var(--border)] relative">
              <motion.div
                className="absolute top-0 left-0 h-full"
                style={{ backgroundColor: "#6496DC" }}
                initial={{ width: "0%" }}
                whileInView={{ width: "83.3%" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.4, ease, delay: 0.2 }}
              />
            </div>
            <p
              className="font-[family-name:var(--font-outfit)] text-sm w-10
                         shrink-0 text-right"
              style={{ fontFamily: "var(--font-outfit)", color: "#6496DC" }}
            >
              25%
            </p>
          </div>

          {/* Gallium Arsenide bar */}
          <div className="flex items-center gap-6">
            <p
              className="font-[family-name:var(--font-outfit)] text-xs uppercase
                         tracking-[0.2em] text-[var(--grey)] w-44 shrink-0"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Gallium Arsenide
            </p>
            <div className="flex-1 h-[3px] bg-[var(--border)] relative">
              <motion.div
                className="absolute top-0 left-0 h-full"
                style={{ backgroundColor: "#c9a84c" }}
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.6, ease, delay: 0.35 }}
              />
            </div>
            <p
              className="font-[family-name:var(--font-outfit)] text-sm w-10
                         shrink-0 text-right"
              style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
            >
              30%
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
