"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

const ease = [0.25, 0.46, 0.45, 0.94] as const;
const GOLD = "#c9a84c";

const heroContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.06 } },
};
const heroItem = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease } },
};

// ── Reusable spec row ─────────────────────────────────────────────
function SpecRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 border-b border-[var(--border)]">
      <span
        className="font-[family-name:var(--font-outfit)] text-xs text-[var(--grey)] uppercase tracking-[0.2em]"
        style={{ fontFamily: "var(--font-outfit)" }}
      >
        {label}
      </span>
      <span
        className="font-[family-name:var(--font-outfit)] text-sm text-right leading-relaxed"
        style={{ fontFamily: "var(--font-outfit)", color: highlight ? GOLD : "var(--white)" }}
      >
        {value}
      </span>
    </div>
  );
}

// ── SVG: Deployed two-panel array (hero) ─────────────────────────
function HeroArraySVG() {
  const cellRowsY = [72, 88, 104, 120, 136];
  const p1ColsX   = [14, 30, 46, 62, 78, 94];
  const p2ColsX   = [268, 284, 300, 316, 332, 348];
  return (
    <svg viewBox="0 0 430 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ha-cell" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#181000"/>
          <stop offset="100%" stopColor="#080500"/>
        </linearGradient>
        <radialGradient id="ha-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={GOLD} stopOpacity="0.08"/>
          <stop offset="100%" stopColor={GOLD} stopOpacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="215" cy="100" rx="160" ry="80" fill="url(#ha-glow)"/>
      {/* Left panel */}
      <rect x="2" y="60" width="110" height="90" fill="rgba(201,168,76,0.12)" stroke={GOLD} strokeWidth="0.7"/>
      {p1ColsX.map(x => <line key={x} x1={x} y1="60" x2={x} y2="150" stroke={GOLD} strokeWidth="0.25" opacity="0.45"/>)}
      {cellRowsY.map(y => <line key={y} x1="2" y1={y} x2="112" y2={y} stroke={GOLD} strokeWidth="0.25" opacity="0.45"/>)}
      <rect x="2" y="60" width="110" height="5" fill={GOLD} opacity="0.45"/>
      <rect x="2" y="145" width="110" height="5" fill={GOLD} opacity="0.45"/>
      <rect x="8" y="66" width="18" height="10" fill="white" opacity="0.07"/>
      {/* Left hinge */}
      <rect x="112" y="82" width="16" height="26" fill="#1a1a1c" stroke="#2a2a2e" strokeWidth="0.8" rx="1"/>
      <circle cx="120" cy="95" r="5.5" fill="#252527" stroke={GOLD} strokeWidth="0.55" opacity="0.85"/>
      <circle cx="120" cy="95" r="2" fill={GOLD} opacity="0.9"/>
      {/* Satellite body */}
      <rect x="128" y="28" width="80" height="144" fill="#1a1a1c" stroke="#2a2a2e" strokeWidth="0.9"/>
      <rect x="134" y="36" width="68" height="28" fill="#202022" stroke="#2a2a2e" strokeWidth="0.5"/>
      <text x="139" y="54" fontSize="7" fill="rgba(255,255,255,0.18)" fontFamily="monospace">OBC</text>
      <rect x="134" y="72" width="68" height="32" fill="#1e1e20" stroke="#2a2a2e" strokeWidth="0.5"/>
      <text x="139" y="92" fontSize="7" fill="rgba(255,255,255,0.18)" fontFamily="monospace">EPS</text>
      <rect x="134" y="112" width="68" height="36" fill="#202022" stroke="#2a2a2e" strokeWidth="0.5"/>
      <text x="139" y="134" fontSize="7" fill="rgba(255,255,255,0.18)" fontFamily="monospace">PWR</text>
      <line x1="168" y1="172" x2="168" y2="190" stroke="#2a2a2e" strokeWidth="1.2"/>
      <circle cx="168" cy="191" r="3" fill="#2a2a2e" stroke="#3a3a3a" strokeWidth="0.6"/>
      {/* Right hinge */}
      <rect x="208" y="82" width="16" height="26" fill="#1a1a1c" stroke="#2a2a2e" strokeWidth="0.8" rx="1"/>
      <circle cx="216" cy="95" r="5.5" fill="#252527" stroke={GOLD} strokeWidth="0.55" opacity="0.85"/>
      <circle cx="216" cy="95" r="2" fill={GOLD} opacity="0.9"/>
      {/* Right panel */}
      <rect x="224" y="60" width="110" height="90" fill="rgba(201,168,76,0.12)" stroke={GOLD} strokeWidth="0.7"/>
      {p2ColsX.map(x => <line key={x} x1={x} y1="60" x2={x} y2="150" stroke={GOLD} strokeWidth="0.25" opacity="0.45"/>)}
      {cellRowsY.map(y => <line key={y} x1="224" y1={y} x2="334" y2={y} stroke={GOLD} strokeWidth="0.25" opacity="0.45"/>)}
      <rect x="224" y="60" width="110" height="5" fill={GOLD} opacity="0.45"/>
      <rect x="224" y="145" width="110" height="5" fill={GOLD} opacity="0.45"/>
      <rect x="230" y="66" width="18" height="10" fill="white" opacity="0.07"/>
      {/* Dimension annotation */}
      <line x1="2" y1="168" x2="334" y2="168" stroke="rgba(255,255,255,0.07)" strokeWidth="0.4" strokeDasharray="3 2"/>
      <line x1="2" y1="165" x2="2" y2="171" stroke="rgba(255,255,255,0.07)" strokeWidth="0.4"/>
      <line x1="334" y1="165" x2="334" y2="171" stroke="rgba(255,255,255,0.07)" strokeWidth="0.4"/>
      <text x="168" y="181" fontSize="8" fontFamily="monospace" fill="rgba(201,168,76,0.40)" textAnchor="middle" letterSpacing="1">
        Two-panel deployed configuration
      </text>
    </svg>
  );
}

// ── SVG: Body-mounted PCB panel ───────────────────────────────────
function BodyMountedSVG() {
  const cols = [42, 82, 122, 162, 202, 242, 282, 322];
  const rows = [52, 82, 112, 142];
  return (
    <svg viewBox="0 0 380 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bm-cell" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#181000"/>
          <stop offset="100%" stopColor="#080500"/>
        </linearGradient>
      </defs>
      <rect x="20" y="30" width="340" height="140" fill="#0e0e10" stroke="#2a2a2e" strokeWidth="1"/>
      <rect x="24" y="34" width="332" height="132" fill="url(#bm-cell)"/>
      {cols.map(x => <line key={x} x1={x} y1="34" x2={x} y2="166" stroke={GOLD} strokeWidth="0.22" opacity="0.45"/>)}
      {rows.map(y => <line key={y} x1="24" y1={y} x2="356" y2={y} stroke={GOLD} strokeWidth="0.22" opacity="0.42"/>)}
      <rect x="24" y="34" width="332" height="3" fill={GOLD} opacity="0.45"/>
      <rect x="24" y="163" width="332" height="3" fill={GOLD} opacity="0.45"/>
      <rect x="28" y="38" width="32" height="14" fill="white" opacity="0.06"/>
      {[40, 80, 120, 160, 200, 240, 280, 320].map(x => (
        <rect key={x} x={x} y="170" width="14" height="8" rx="1" fill={GOLD} opacity="0.55"/>
      ))}
      <rect x="20" y="30" width="340" height="140" fill="none" stroke={GOLD} strokeWidth="0.5" opacity="0.55"/>
      <text x="190" y="193" fontSize="8" fontFamily="monospace" fill="rgba(201,168,76,0.40)" textAnchor="middle" letterSpacing="1">
        PCB-mounted · plug and play
      </text>
    </svg>
  );
}

// ── SVG: Deployable small (two-panel) ────────────────────────────
function DeployableSmallSVG() {
  const cellRowsY = [72, 90, 108, 126, 144];
  const p1Cols    = [14, 32, 50, 68, 86];
  const p2Cols    = [248, 266, 284, 302, 320];
  return (
    <svg viewBox="0 0 380 196" width="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="ds-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={GOLD} stopOpacity="0.07"/>
          <stop offset="100%" stopColor={GOLD} stopOpacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="190" cy="95" rx="150" ry="70" fill="url(#ds-glow)"/>
      <rect x="2" y="60" width="100" height="95" fill="rgba(201,168,76,0.12)" stroke={GOLD} strokeWidth="0.7"/>
      {p1Cols.map(x => <line key={x} x1={x} y1="60" x2={x} y2="155" stroke={GOLD} strokeWidth="0.25" opacity="0.45"/>)}
      {cellRowsY.map(y => <line key={y} x1="2" y1={y} x2="102" y2={y} stroke={GOLD} strokeWidth="0.25" opacity="0.45"/>)}
      <rect x="2" y="60" width="100" height="4" fill={GOLD} opacity="0.45"/>
      <rect x="2" y="151" width="100" height="4" fill={GOLD} opacity="0.45"/>
      <rect x="6" y="64" width="16" height="9" fill="white" opacity="0.07"/>
      <rect x="102" y="82" width="14" height="26" fill="#1a1a1c" stroke="#2a2a2e" strokeWidth="0.8" rx="1"/>
      <circle cx="109" cy="95" r="5" fill="#252527" stroke={GOLD} strokeWidth="0.5" opacity="0.85"/>
      <circle cx="109" cy="95" r="2" fill={GOLD} opacity="0.9"/>
      <rect x="116" y="32" width="76" height="136" fill="#1a1a1c" stroke="#2a2a2e" strokeWidth="0.9"/>
      <rect x="122" y="40" width="64" height="24" fill="#202022" stroke="#2a2a2e" strokeWidth="0.5"/>
      <text x="127" y="56" fontSize="7" fill="rgba(255,255,255,0.18)" fontFamily="monospace">OBC</text>
      <rect x="122" y="70" width="64" height="28" fill="#1e1e20" stroke="#2a2a2e" strokeWidth="0.5"/>
      <text x="127" y="88" fontSize="7" fill="rgba(255,255,255,0.18)" fontFamily="monospace">EPS</text>
      <rect x="122" y="104" width="64" height="36" fill="#202022" stroke="#2a2a2e" strokeWidth="0.5"/>
      <text x="127" y="126" fontSize="7" fill="rgba(255,255,255,0.18)" fontFamily="monospace">PWR</text>
      <line x1="154" y1="168" x2="154" y2="182" stroke="#2a2a2e" strokeWidth="1.2"/>
      <circle cx="154" cy="183" r="2.5" fill="#2a2a2e" stroke="#3a3a3a" strokeWidth="0.6"/>
      <rect x="192" y="82" width="14" height="26" fill="#1a1a1c" stroke="#2a2a2e" strokeWidth="0.8" rx="1"/>
      <circle cx="199" cy="95" r="5" fill="#252527" stroke={GOLD} strokeWidth="0.5" opacity="0.85"/>
      <circle cx="199" cy="95" r="2" fill={GOLD} opacity="0.9"/>
      <rect x="206" y="60" width="100" height="95" fill="rgba(201,168,76,0.12)" stroke={GOLD} strokeWidth="0.7"/>
      {p2Cols.map(x => <line key={x} x1={x} y1="60" x2={x} y2="155" stroke={GOLD} strokeWidth="0.25" opacity="0.45"/>)}
      {cellRowsY.map(y => <line key={y} x1="206" y1={y} x2="306" y2={y} stroke={GOLD} strokeWidth="0.25" opacity="0.45"/>)}
      <rect x="206" y="60" width="100" height="4" fill={GOLD} opacity="0.45"/>
      <rect x="206" y="151" width="100" height="4" fill={GOLD} opacity="0.45"/>
      <rect x="210" y="64" width="16" height="9" fill="white" opacity="0.07"/>
      <text x="154" y="196" fontSize="8" fontFamily="monospace" fill="rgba(201,168,76,0.40)" textAnchor="middle" letterSpacing="1">
        Two-panel · 100 – 500 Watts
      </text>
    </svg>
  );
}

// ── SVG: Deployable large (three-panel) ──────────────────────────
function DeployableLargeSVG() {
  const rowsY = [70, 88, 106, 124, 142];
  return (
    <svg viewBox="0 0 340 196" width="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="dl-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={GOLD} stopOpacity="0.07"/>
          <stop offset="100%" stopColor={GOLD} stopOpacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="170" cy="95" rx="155" ry="75" fill="url(#dl-glow)"/>
      {/* Outer left panel */}
      <rect x="2" y="62" width="70" height="90" fill="rgba(201,168,76,0.12)" stroke={GOLD} strokeWidth="0.7"/>
      {[18,36,54].map(x => <line key={x} x1={x} y1="62" x2={x} y2="152" stroke={GOLD} strokeWidth="0.25" opacity="0.45"/>)}
      {rowsY.map(y => <line key={y} x1="2" y1={y} x2="72" y2={y} stroke={GOLD} strokeWidth="0.25" opacity="0.45"/>)}
      <rect x="2" y="62" width="70" height="4" fill={GOLD} opacity="0.45"/>
      <rect x="2" y="148" width="70" height="4" fill={GOLD} opacity="0.45"/>
      <rect x="5" y="66" width="12" height="7" fill="white" opacity="0.07"/>
      {/* Left outer hinge */}
      <rect x="72" y="82" width="12" height="22" fill="#1a1a1c" stroke="#2a2a2e" strokeWidth="0.8" rx="1"/>
      <circle cx="78" cy="93" r="4" fill="#252527" stroke={GOLD} strokeWidth="0.5" opacity="0.85"/>
      <circle cx="78" cy="93" r="1.6" fill={GOLD} opacity="0.9"/>
      {/* Center panel */}
      <rect x="84" y="28" width="104" height="140" fill="rgba(201,168,76,0.15)" stroke={GOLD} strokeWidth="0.8"/>
      {[110,136,162].map(x => <line key={x} x1={x} y1="28" x2={x} y2="168" stroke={GOLD} strokeWidth="0.25" opacity="0.45"/>)}
      {[52,78,104,130].map(y => <line key={y} x1="84" y1={y} x2="188" y2={y} stroke={GOLD} strokeWidth="0.25" opacity="0.45"/>)}
      <rect x="84" y="28" width="104" height="4" fill={GOLD} opacity="0.5"/>
      <rect x="84" y="164" width="104" height="4" fill={GOLD} opacity="0.5"/>
      <rect x="94" y="62" width="84" height="20" fill="#202022" stroke="#2a2a2e" strokeWidth="0.5"/>
      <text x="98" y="76" fontSize="6.5" fill="rgba(255,255,255,0.18)" fontFamily="monospace">OBC / EPS</text>
      <rect x="94" y="88" width="84" height="20" fill="#1e1e20" stroke="#2a2a2e" strokeWidth="0.5"/>
      <text x="98" y="102" fontSize="6.5" fill="rgba(255,255,255,0.18)" fontFamily="monospace">PWR / COMM</text>
      <line x1="136" y1="168" x2="136" y2="180" stroke="#2a2a2e" strokeWidth="1.2"/>
      <circle cx="136" cy="181" r="2.5" fill="#2a2a2e" stroke="#3a3a3a" strokeWidth="0.6"/>
      {/* Right inner hinge */}
      <rect x="188" y="82" width="12" height="22" fill="#1a1a1c" stroke="#2a2a2e" strokeWidth="0.8" rx="1"/>
      <circle cx="194" cy="93" r="4" fill="#252527" stroke={GOLD} strokeWidth="0.5" opacity="0.85"/>
      <circle cx="194" cy="93" r="1.6" fill={GOLD} opacity="0.9"/>
      {/* Outer right panel */}
      <rect x="200" y="62" width="70" height="90" fill="rgba(201,168,76,0.12)" stroke={GOLD} strokeWidth="0.7"/>
      {[216,234,252].map(x => <line key={x} x1={x} y1="62" x2={x} y2="152" stroke={GOLD} strokeWidth="0.25" opacity="0.45"/>)}
      {rowsY.map(y => <line key={y} x1="200" y1={y} x2="270" y2={y} stroke={GOLD} strokeWidth="0.25" opacity="0.45"/>)}
      <rect x="200" y="62" width="70" height="4" fill={GOLD} opacity="0.45"/>
      <rect x="200" y="148" width="70" height="4" fill={GOLD} opacity="0.45"/>
      <rect x="203" y="66" width="12" height="7" fill="white" opacity="0.07"/>
      <text x="136" y="194" fontSize="8" fontFamily="monospace" fill="rgba(201,168,76,0.40)" textAnchor="middle" letterSpacing="1">
        Three-panel · 500 – 2000 Watts
      </text>
    </svg>
  );
}

// ── Tier data ─────────────────────────────────────────────────────
const tiers = [
  {
    tab:      { num: "01", name: "Body-Mounted",       power: "CubeSat panels" },
    label:    "01 — Body-Mounted",
    headline: "CubeSat & Body-Mounted Arrays",
    body:     "The cost-effective, plug and play solution for CubeSat and small satellites. Solar cells are mounted directly onto a printed circuit board — minimal integration effort, maximum mission readiness.",
    badge:    "Flight proven — 12U Silicon, 4 missions",
    specs: [
      { label: "Form factor",      value: "Printed circuit board mounted" },
      { label: "Compatible sizes", value: "1U, 3U, 6U, 12U, custom", highlight: true },
      { label: "Cell technology",  value: "Silicon or Gallium Arsenide" },
      { label: "Flight heritage",  value: "12U Silicon — 4 flights on record" },
      { label: "Integration",      value: "Plug and play, support included" },
      { label: "Lead time",        value: "Weeks, not months", highlight: true },
    ],
    svg: <BodyMountedSVG />,
  },
  {
    tab:      { num: "02", name: "Deployable — Small", power: "100 – 500 Watts" },
    label:    "02 — Deployable Small",
    headline: "Deployable Arrays 100 – 500 Watts",
    body:     "Two or three panel configuration with a central hold-down mechanism and single hinge. Built on modular Gallium Arsenide or Silicon cell assemblies for industrial, repeatable production.",
    badge:    "Gallium Arsenide or Silicon modules",
    specs: [
      { label: "Power range",     value: "100 – 500 Watts", highlight: true },
      { label: "Configuration",   value: "Two or three panels, single hinge" },
      { label: "Hold-down",       value: "Central hold-down mechanism" },
      { label: "Cell technology", value: "Gallium Arsenide or Silicon modules" },
      { label: "Production",      value: "Module-based, industrial reliability" },
      { label: "Lead time",       value: "Weeks, not months", highlight: true },
    ],
    svg: <DeployableSmallSVG />,
  },
  {
    tab:      { num: "03", name: "Deployable — Large", power: "500 – 2000 Watts" },
    label:    "03 — Deployable Large",
    headline: "Deployable Arrays 500 – 2000 Watts",
    body:     "Three panel configuration for high-power small satellite missions. The same modular architecture as the smaller tier — scaled up. Gallium Arsenide cell modules ensure maximum efficiency per unit area at commercial pricing.",
    badge:    "High-power small satellite missions",
    specs: [
      { label: "Power range",     value: "500 – 2000 Watts", highlight: true },
      { label: "Configuration",   value: "Two or three panels, central hold-down" },
      { label: "Cell technology", value: "Gallium Arsenide or Silicon modules" },
      { label: "Architecture",    value: "Module assembly — industrial production" },
      { label: "Target",          value: "Small to mini satellite missions" },
      { label: "Lead time",       value: "Weeks, not months", highlight: true },
    ],
    svg: <DeployableLargeSVG />,
  },
];

// ── Feature card ──────────────────────────────────────────────────
function FeatureCard({ title, body, delay, fromLeft }: {
  title: string; body: string; delay: number; fromLeft: boolean;
}) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: fromLeft ? -28 : 28 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease, delay }}
      className="group relative p-8 border-b border-r border-[var(--border)] last:border-r-0
                 transition-colors duration-300 hover:bg-[rgba(201,168,76,0.02)] overflow-hidden"
    >
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(to right, ${GOLD}, transparent)` }}
      />
      <p
        className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.35em] mb-4"
        style={{ fontFamily: "var(--font-outfit)", color: GOLD }}
      >{title}</p>
      <p
        className="font-[family-name:var(--font-outfit)] text-sm text-[var(--grey)] leading-relaxed"
        style={{ fontFamily: "var(--font-outfit)" }}
      >{body}</p>
    </motion.div>
  );
}

// ── Stat card ─────────────────────────────────────────────────────
function StatCard({ value, suffix, label, delay, splitLabel }: {
  value?: string; suffix?: string; label: string; delay: number;
  splitLabel?: [string, string];
}) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease, delay }}
      className="p-8 border-r border-[var(--border)] last:border-r-0"
    >
      {splitLabel ? (
        <div
          className="font-[family-name:var(--font-cormorant)] font-light leading-none mb-3"
          style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}
        >
          <span className="text-[var(--white)]">{splitLabel[0]} </span>
          <span style={{ color: "var(--grey)", fontSize: "0.65em" }}>{splitLabel[1]}</span>
        </div>
      ) : (
        <p
          className="font-[family-name:var(--font-cormorant)] font-light leading-none mb-3 text-[var(--white)]"
          style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
        >
          {value}<span style={{ color: GOLD }}>{suffix}</span>
        </p>
      )}
      <p
        className="font-[family-name:var(--font-outfit)] text-xs uppercase tracking-[0.2em] text-[var(--grey)]"
        style={{ fontFamily: "var(--font-outfit)" }}
      >{label}</p>
    </motion.div>
  );
}

// ── Section label with scroll reveal ─────────────────────────────
function SectionLabel({ text }: { text: string }) {
  const ref    = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <motion.p
      ref={ref}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease }}
      className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.45em] mb-10"
      style={{ fontFamily: "var(--font-outfit)", color: GOLD }}
    >{text}</motion.p>
  );
}

// ── Main export ───────────────────────────────────────────────────
export default function ArraysPage() {
  const [activeTab, setActiveTab] = useState(0);
  const tier = tiers[activeTab];

  const tiersRef    = useRef<HTMLElement>(null);
  const tiersInView = useInView(tiersRef, { once: true, margin: "-10% 0px" });

  return (
    <>
      {/* ── Breadcrumb ──────────────────────────────────────────── */}
      <div className="pt-24 pb-0 px-6 md:px-[max(48px,8vw)]">
        <p
          className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.3em]"
          style={{ fontFamily: "var(--font-outfit)" }}
        >
          <Link href="/products" className="text-[var(--grey)] hover:text-[var(--white)] transition-colors duration-200">
            Products
          </Link>
          <span className="mx-2" style={{ color: "var(--border)" }}>/</span>
          <span style={{ color: "var(--white)" }}>Solar Arrays</span>
        </p>
      </div>

      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="min-h-screen grid grid-cols-1 md:grid-cols-2 items-center
                          px-6 md:px-[max(48px,8vw)] py-20 md:py-32 gap-0">
        {/* Left */}
        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          className="pr-0 md:pr-16"
        >
          <motion.p
            variants={heroItem}
            className="font-[family-name:var(--font-outfit)] text-xs uppercase tracking-[0.45em] mb-10"
            style={{ fontFamily: "var(--font-outfit)", color: GOLD }}
          >
            Solar Arrays
          </motion.p>
          <h1
            className="font-[family-name:var(--font-cormorant)] font-light leading-[1.05] mb-10"
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(2.8rem, 7vw, 6rem)" }}
          >
            {(["Reliable.", "Scalable."] as const).map(line => (
              <motion.span key={line} variants={heroItem} className="block text-[var(--white)]">{line}</motion.span>
            ))}
            <motion.span variants={heroItem} className="block" style={{ color: GOLD }}>Ready to fly.</motion.span>
          </h1>
          <motion.p
            variants={heroItem}
            className="font-[family-name:var(--font-outfit)] text-base text-[var(--grey)] leading-relaxed mb-12"
            style={{ fontFamily: "var(--font-outfit)", maxWidth: 480 }}
          >
            Flight-proven solar arrays for CubeSat, mini, and small satellite missions. Gallium Arsenide or Silicon cells, plug and play integration, and delivery in weeks — not months.
          </motion.p>
          <motion.div variants={heroItem} className="flex flex-wrap gap-4">
            <Link
              href="/get-in-touch"
              className="inline-flex font-[family-name:var(--font-outfit)] text-sm uppercase tracking-[0.2em] px-10 py-4 rounded-full border border-[var(--white)]/60 text-[var(--white)] font-medium hover:border-[var(--white)] hover:bg-[var(--white)]/5 transition-all duration-300"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Request a Quote
            </Link>
            <a
              href="#tiers"
              className="inline-flex font-[family-name:var(--font-outfit)] text-sm uppercase tracking-[0.2em] px-10 py-4 rounded-full border border-[var(--border)] text-[var(--grey)] font-medium hover:border-[var(--white)]/40 hover:text-[var(--white)] transition-all duration-300"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              View Products
            </a>
          </motion.div>
        </motion.div>

        {/* Right — hero SVG */}
        <motion.div
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.2 }}
          className="hidden md:flex items-center justify-center"
        >
          <div className="w-full max-w-lg">
            <HeroArraySVG />
          </div>
        </motion.div>
      </section>

      {/* ── Stats bar ───────────────────────────────────────────── */}
      <section className="border-t border-b border-[var(--border)]" style={{ background: "var(--surface)" }}>
        <div className="grid grid-cols-2 md:grid-cols-4">
          <StatCard value="100"  suffix="W" label="Minimum power output"           delay={0}/>
          <StatCard value="2000" suffix="W" label="Maximum power output"           delay={0.07}/>
          <StatCard value="75"   suffix="%" label="Less than incumbent suppliers"  delay={0.14}/>
          <StatCard label="Lead time" delay={0.21} splitLabel={["Weeks,", "not months"]}/>
        </div>
      </section>

      {/* ── Tier selector ───────────────────────────────────────── */}
      <section id="tiers" ref={tiersRef} className="py-20 md:py-28">
        <div className="px-6 md:px-[max(48px,8vw)]">
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={tiersInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease }}
            className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.45em] mb-10"
            style={{ fontFamily: "var(--font-outfit)", color: GOLD }}
          >
            Product Tiers
          </motion.p>

          {/* Tab row */}
          <div className="grid grid-cols-3 border border-[var(--border)]">
            {tiers.map((t, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className="relative p-6 text-left transition-colors duration-200 border-r border-[var(--border)] last:border-r-0"
                style={{ background: activeTab === i ? "rgba(201,168,76,0.05)" : "transparent" }}
              >
                {activeTab === i && (
                  <div
                    className="absolute bottom-0 left-0 right-0 h-[2px]"
                    style={{ background: `linear-gradient(to right, ${GOLD}, transparent)` }}
                  />
                )}
                <p
                  className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.3em] mb-2"
                  style={{ fontFamily: "var(--font-outfit)", color: GOLD }}
                >{t.tab.num}</p>
                <p
                  className="font-[family-name:var(--font-cormorant)] text-lg font-light text-[var(--white)] mb-1"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >{t.tab.name}</p>
                <p
                  className="font-[family-name:var(--font-outfit)] text-xs text-[var(--grey)]"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >{t.tab.power}</p>
              </button>
            ))}
          </div>

          {/* Tab content area */}
          <div className="relative border border-t-0 border-[var(--border)] overflow-hidden">
            {tiers.map((t, i) => (
              <div
                key={i}
                className="grid grid-cols-1 md:grid-cols-2 transition-opacity duration-300"
                style={{
                  opacity:      activeTab === i ? 1 : 0,
                  pointerEvents: activeTab === i ? "auto" : "none",
                  position:     activeTab === i ? "relative" : "absolute",
                  top:          activeTab === i ? "auto" : 0,
                  left:         activeTab === i ? "auto" : 0,
                  right:        activeTab === i ? "auto" : 0,
                }}
              >
                {/* SVG illustration */}
                <div
                  className="flex flex-col items-center justify-center p-10 border-b md:border-b-0 md:border-r border-[var(--border)]"
                  style={{ background: "var(--surface)" }}
                >
                  <div className="w-full max-w-md">
                    {t.svg}
                  </div>
                  <div className="mt-5 self-start">
                    <span
                      className="inline-block font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.2em] px-3 py-1 border"
                      style={{ fontFamily: "var(--font-outfit)", borderColor: GOLD, color: GOLD }}
                    >
                      {t.badge}
                    </span>
                  </div>
                </div>

                {/* Specs */}
                <div className="p-10">
                  <p
                    className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.35em] mb-5"
                    style={{ fontFamily: "var(--font-outfit)", color: GOLD }}
                  >{t.label}</p>
                  <h2
                    className="font-[family-name:var(--font-cormorant)] font-light text-[var(--white)] leading-tight mb-5"
                    style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(1.6rem, 3vw, 2.5rem)" }}
                  >
                    {t.headline}
                  </h2>
                  <p
                    className="font-[family-name:var(--font-outfit)] text-sm text-[var(--grey)] leading-relaxed mb-8"
                    style={{ fontFamily: "var(--font-outfit)", maxWidth: 420 }}
                  >{t.body}</p>
                  <div className="mb-8">
                    {t.specs.map(s => <SpecRow key={s.label} {...s}/>)}
                  </div>
                  <Link
                    href="/get-in-touch"
                    className="inline-flex font-[family-name:var(--font-outfit)] text-sm uppercase tracking-[0.2em] px-8 py-3 rounded-full border border-[var(--white)]/60 text-[var(--white)] font-medium hover:border-[var(--white)] hover:bg-[var(--white)]/5 transition-all duration-300"
                    style={{ fontFamily: "var(--font-outfit)" }}
                  >
                    Request a Quote
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Shared features grid ────────────────────────────────── */}
      <section className="py-20 md:py-28 border-t border-[var(--border)]" style={{ background: "var(--surface)" }}>
        <div className="px-6 md:px-[max(48px,8vw)]">
          <SectionLabel text="What Every Array Includes"/>
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--border)]">
            <FeatureCard title="Plug and Play" delay={0} fromLeft
              body="Minimal integration effort. Our engineers support you through qualification and integration for every order, at no additional cost."/>
            <FeatureCard title="Gallium Arsenide or Silicon" delay={0.08} fromLeft={false}
              body="Cell technology matched to your mission lifetime, efficiency target, and budget. We recommend the right choice for your specific programme."/>
            <FeatureCard title="Flight Proven" delay={0.12} fromLeft
              body="The 12U Silicon body-mounted version has four successful flights on record. Heritage you can reference in your mission documentation."/>
            <FeatureCard title="Module-Based Production" delay={0.18} fromLeft={false}
              body="Module assemblies enable industrial, repeatable manufacturing. Consistent quality across every unit — not one-off artisan builds."/>
          </div>
        </div>
      </section>

    </>
  );
}
