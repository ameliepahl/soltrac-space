"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

const ease   = [0.25, 0.46, 0.45, 0.94] as const;
const GOLD   = "#c9a84c";
const DATASHEET = "https://drive.google.com/file/d/13o0kuy9C7ShTXEoqpUZnW49ktNWTqiAQ/view";

const heroContainer = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.06 } },
};
const heroItem = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease } },
};

// ── Shared helpers ────────────────────────────────────────────────
function SpecRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 border-b border-[var(--border)]">
      <span className="font-[family-name:var(--font-outfit)] text-xs text-[var(--grey)] uppercase tracking-[0.2em]"
        style={{ fontFamily: "var(--font-outfit)" }}>{label}</span>
      <span className="font-[family-name:var(--font-outfit)] text-sm text-right leading-relaxed"
        style={{ fontFamily: "var(--font-outfit)", color: highlight ? GOLD : "var(--white)" }}>{value}</span>
    </div>
  );
}

function SectionHeading({ text }: { text: string }) {
  const ref    = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <motion.h2 ref={ref}
      initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease }}
      className="font-[family-name:var(--font-cormorant)] font-light text-[var(--white)] leading-tight mb-10"
      style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(1.9rem, 4vw, 3.2rem)" }}
    >{text}</motion.h2>
  );
}

function SectionLabel({ text }: { text: string }) {
  const ref    = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <motion.p ref={ref}
      initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease }}
      className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.45em] mb-10"
      style={{ fontFamily: "var(--font-outfit)", color: GOLD }}
    >{text}</motion.p>
  );
}

// ── SVG: Hero GaAs cell (portrait) ────────────────────────────────
function HeroCellSVG() {
  const fingers = Array.from({ length: 14 }, (_, i) => 182 + i * 17);
  return (
    <svg viewBox="0 0 560 440" width="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="hc-cell" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#181000"/><stop offset="100%" stopColor="#080500"/>
        </linearGradient>
        <linearGradient id="hc-sheen-v" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={GOLD} stopOpacity="0.22"/>
          <stop offset="100%" stopColor={GOLD} stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="hc-sheen-h" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={GOLD} stopOpacity="0"/>
          <stop offset="60%" stopColor={GOLD} stopOpacity="0.18"/>
          <stop offset="100%" stopColor={GOLD} stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="hc-tab" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a07808" stopOpacity="0.9"/>
          <stop offset="50%" stopColor="#e8c040"/>
          <stop offset="100%" stopColor="#906800" stopOpacity="0.8"/>
        </linearGradient>
        <filter id="hc-dot-glow">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <radialGradient id="hc-bg-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={GOLD} stopOpacity="0.07"/>
          <stop offset="100%" stopColor={GOLD} stopOpacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="300" cy="220" rx="220" ry="180" fill="url(#hc-bg-glow)"/>
      {/* Cell body */}
      <rect x="170" y="40" width="240" height="340" fill="url(#hc-cell)"/>
      {/* Chamfered corner */}
      <polygon points="370,40 410,40 410,80" fill="#080500"/>
      <line x1="370" y1="40" x2="410" y2="80" stroke={GOLD} strokeWidth="0.8"/>
      {/* Contact fingers */}
      {fingers.map(x => <line key={x} x1={x} y1="40" x2={x} y2="380" stroke={GOLD} strokeWidth="0.4" opacity="0.6"/>)}
      {/* Busbars */}
      <rect x="170" y="38" width="240" height="6" fill={GOLD} opacity="0.55"/>
      <rect x="170" y="152" width="240" height="3" fill={GOLD} opacity="0.38"/>
      <rect x="170" y="262" width="240" height="3" fill={GOLD} opacity="0.38"/>
      <rect x="170" y="374" width="240" height="6" fill={GOLD} opacity="0.55"/>
      {/* Sheens */}
      <rect x="170" y="40" width="240" height="90" fill="url(#hc-sheen-v)"/>
      <rect x="350" y="40" width="60" height="340" fill="url(#hc-sheen-h)"/>
      {/* Cell outline */}
      <rect x="170" y="40" width="240" height="340" fill="none" stroke={GOLD} strokeWidth="0.8" opacity="0.65"/>
      {/* Indicator dot */}
      <circle cx="290" cy="210" r="10" fill={GOLD} opacity="0.08" filter="url(#hc-dot-glow)"/>
      <circle cx="290" cy="210" r="5" fill="#e8c040" opacity="0.9"/>
      {/* Interconnect tabs */}
      {[90, 200, 310].map((y, i) => (
        <g key={i}>
          <rect x="410" y={y} width="38" height="24" rx="2" fill="url(#hc-tab)" stroke="#e8c040" strokeWidth="0.5" opacity="0.65"/>
          {[4, 13, 22].map(dx => <rect key={dx} x={410 + dx} y={y + 6} width="6" height="12" rx="1" fill="#1a1400" opacity="0.55"/>)}
        </g>
      ))}
      {/* Tab leader */}
      <line x1="448" y1="212" x2="490" y2="212" stroke={`rgba(201,168,76,0.32)`} strokeWidth="0.5" strokeDasharray="3 2"/>
      <text x="494" y="208" fontSize="9" fontFamily="monospace" fill={`rgba(201,168,76,0.5)`}>Interconnect</text>
      <text x="494" y="220" fontSize="9" fontFamily="monospace" fill={`rgba(201,168,76,0.5)`}>tabs</text>
      {/* Junction labels */}
      {[{ y: 97, label: "J1" }, { y: 207, label: "J2" }, { y: 317, label: "J3" }].map(({ y, label }) => (
        <g key={label}>
          <line x1="170" y1={y} x2="140" y2={y} stroke={`rgba(201,168,76,0.35)`} strokeWidth="0.5" strokeDasharray="3 2"/>
          <text x="135" y={y + 3} fontSize="9" fontFamily="monospace" fill={`rgba(201,168,76,0.55)`} textAnchor="end">{label}</text>
        </g>
      ))}
      {/* Floor reflection */}
      <ellipse cx="290" cy="385" rx="120" ry="9" fill={GOLD} opacity="0.06"/>
      {/* Dimension line */}
      <line x1="170" y1="405" x2="410" y2="405" stroke="rgba(255,255,255,0.07)" strokeWidth="0.4" strokeDasharray="3 2"/>
      <line x1="170" y1="402" x2="170" y2="408" stroke="rgba(255,255,255,0.07)" strokeWidth="0.4"/>
      <line x1="410" y1="402" x2="410" y2="408" stroke="rgba(255,255,255,0.07)" strokeWidth="0.4"/>
      {/* Bottom annotation */}
      <text x="290" y="428" fontSize="9" fontFamily="monospace" fill={`rgba(201,168,76,0.45)`} textAnchor="middle" letterSpacing="1">
        Triple junction · 30% efficiency · AR cover glass
      </text>
    </svg>
  );
}

// ── SVG: Small cell (landscape, 40×80mm) ──────────────────────────
function SmallCellSVG() {
  const fingers = [52, 84, 116, 148, 180, 212];
  return (
    <svg viewBox="0 0 340 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sc-cell" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#181000"/><stop offset="100%" stopColor="#080500"/>
        </linearGradient>
        <linearGradient id="sc-tab" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a07808" stopOpacity="0.9"/>
          <stop offset="50%" stopColor="#e8c040"/>
          <stop offset="100%" stopColor="#906800" stopOpacity="0.8"/>
        </linearGradient>
      </defs>
      {/* Cell */}
      <rect x="20" y="30" width="240" height="120" fill="url(#sc-cell)"/>
      {/* Chamfered corner */}
      <polygon points="240,30 260,30 260,50" fill="#080500"/>
      <line x1="240" y1="30" x2="260" y2="50" stroke={GOLD} strokeWidth="0.7"/>
      {/* Contact fingers */}
      {fingers.map(x => <line key={x} x1={x} y1="30" x2={x} y2="150" stroke={GOLD} strokeWidth="0.3" opacity="0.55"/>)}
      {/* Busbars */}
      <rect x="20" y="30" width="240" height="4" fill={GOLD} opacity="0.5"/>
      <rect x="20" y="88" width="240" height="3" fill={GOLD} opacity="0.38"/>
      <rect x="20" y="146" width="240" height="4" fill={GOLD} opacity="0.5"/>
      {/* Glint */}
      <rect x="24" y="34" width="28" height="12" fill="white" opacity="0.06"/>
      {/* Outline */}
      <rect x="20" y="30" width="240" height="120" fill="none" stroke={GOLD} strokeWidth="0.7" opacity="0.6"/>
      {/* Bypass diode */}
      <circle cx="246" cy="140" r="7" fill="#1a1a1c" stroke={GOLD} strokeWidth="0.6" opacity="0.8"/>
      <text x="246" y="143" fontSize="6" fontFamily="monospace" fill={`rgba(201,168,76,0.6)`} textAnchor="middle">D+</text>
      {/* Tab */}
      <rect x="260" y="78" width="30" height="18" rx="2" fill="url(#sc-tab)" stroke="#e8c040" strokeWidth="0.5" opacity="0.65"/>
      {/* Dimension line */}
      <line x1="20" y1="165" x2="260" y2="165" stroke="rgba(255,255,255,0.07)" strokeWidth="0.4" strokeDasharray="3 2"/>
      <line x1="20" y1="162" x2="20" y2="168" stroke="rgba(255,255,255,0.07)" strokeWidth="0.4"/>
      <line x1="260" y1="162" x2="260" y2="168" stroke="rgba(255,255,255,0.07)" strokeWidth="0.4"/>
      <text x="140" y="178" fontSize="8" fontFamily="monospace" fill={`rgba(255,255,255,0.18)`} textAnchor="middle">40 × 80 mm</text>
      <text x="140" y="193" fontSize="8" fontFamily="monospace" fill={`rgba(201,168,76,0.4)`} textAnchor="middle" letterSpacing="1">~1.23 Watts per cell</text>
    </svg>
  );
}

// ── SVG: Large cell (landscape, 144×69mm) ─────────────────────────
function LargeCellSVG() {
  const fingers = [30, 62, 94, 126, 158, 190, 222, 254, 286, 318];
  return (
    <svg viewBox="0 0 380 190" width="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lc-cell" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#181000"/><stop offset="100%" stopColor="#080500"/>
        </linearGradient>
        <linearGradient id="lc-tab" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a07808" stopOpacity="0.9"/>
          <stop offset="50%" stopColor="#e8c040"/>
          <stop offset="100%" stopColor="#906800" stopOpacity="0.8"/>
        </linearGradient>
      </defs>
      {/* Cell */}
      <rect x="10" y="28" width="330" height="104" fill="url(#lc-cell)"/>
      {/* Chamfered corner */}
      <polygon points="320,28 340,28 340,48" fill="#080500"/>
      <line x1="320" y1="28" x2="340" y2="48" stroke={GOLD} strokeWidth="0.7"/>
      {/* Contact fingers */}
      {fingers.map(x => <line key={x} x1={x} y1="28" x2={x} y2="132" stroke={GOLD} strokeWidth="0.28" opacity="0.52"/>)}
      {/* Busbars */}
      <rect x="10" y="28" width="330" height="4" fill={GOLD} opacity="0.5"/>
      <rect x="10" y="78" width="330" height="3" fill={GOLD} opacity="0.38"/>
      <rect x="10" y="128" width="330" height="4" fill={GOLD} opacity="0.5"/>
      {/* Glint */}
      <rect x="14" y="32" width="30" height="12" fill="white" opacity="0.06"/>
      {/* Outline */}
      <rect x="10" y="28" width="330" height="104" fill="none" stroke={GOLD} strokeWidth="0.7" opacity="0.6"/>
      {/* Bypass diode */}
      <circle cx="326" cy="122" r="7" fill="#1a1a1c" stroke={GOLD} strokeWidth="0.6" opacity="0.8"/>
      <text x="326" y="125" fontSize="6" fontFamily="monospace" fill={`rgba(201,168,76,0.6)`} textAnchor="middle">D+</text>
      {/* Tab */}
      <rect x="340" y="70" width="30" height="18" rx="2" fill="url(#lc-tab)" stroke="#e8c040" strokeWidth="0.5" opacity="0.65"/>
      {/* Dimension line */}
      <line x1="10" y1="150" x2="340" y2="150" stroke="rgba(255,255,255,0.07)" strokeWidth="0.4" strokeDasharray="3 2"/>
      <line x1="10" y1="147" x2="10" y2="153" stroke="rgba(255,255,255,0.07)" strokeWidth="0.4"/>
      <line x1="340" y1="147" x2="340" y2="153" stroke="rgba(255,255,255,0.07)" strokeWidth="0.4"/>
      <text x="175" y="163" fontSize="8" fontFamily="monospace" fill={`rgba(255,255,255,0.18)`} textAnchor="middle">144 × 69 mm</text>
      <text x="175" y="178" fontSize="8" fontFamily="monospace" fill={`rgba(201,168,76,0.4)`} textAnchor="middle" letterSpacing="1">~3.2 Watts per cell</text>
    </svg>
  );
}

// ── Cell tab data ─────────────────────────────────────────────────
const cells = [
  {
    tab:      { num: "01", name: "Small Cell", size: "40 × 80 mm" },
    label:    "01 — Small Cell",
    headline: "Triple Junction 40 × 80 mm",
    body:     "Compact coverglass interconnected cell for tighter panel geometries and CubeSat body-mounted applications. Individual test report issued for every cell.",
    badge:    "Coverglass Interconnected Cell",
    specs: [
      { label: "Dimensions",            value: "40 × 80 mm",                   highlight: true },
      { label: "Cell area",             value: "30.15 cm²" },
      { label: "Efficiency",            value: "30% (AM0, beginning of life)",  highlight: true },
      { label: "Open circuit voltage",  value: "2750 mV" },
      { label: "Short circuit current", value: "520 mA" },
      { label: "Maximum power",         value: "~1.23 Watts",                   highlight: true },
      { label: "Bypass diode",          value: "External Silicon" },
      { label: "Cover glass",           value: "Anti-reflection coated" },
      { label: "Lead time",             value: "6 – 12 weeks",                  highlight: true },
    ],
    svg: <SmallCellSVG />,
  },
  {
    tab:      { num: "02", name: "Large Cell", size: "144 × 69 mm" },
    label:    "02 — Large Cell",
    headline: "Triple Junction 144 × 69 mm",
    body:     "Larger format coverglass interconnected cell delivering higher power per unit. Suited to deployable arrays and larger panel surfaces. Individual test report issued for every cell.",
    badge:    "Coverglass Interconnected Cell",
    specs: [
      { label: "Dimensions",            value: "144 × 69 mm",                   highlight: true },
      { label: "Cell area",             value: "79.80 cm²" },
      { label: "Efficiency",            value: "30% (AM0, beginning of life)",   highlight: true },
      { label: "Open circuit voltage",  value: "2760 mV" },
      { label: "Short circuit current", value: "1375 mA" },
      { label: "Maximum power",         value: "~3.2 Watts",                    highlight: true },
      { label: "Bypass diode",          value: "External Silicon" },
      { label: "Cover glass",           value: "Anti-reflection coated" },
      { label: "Lead time",             value: "6 – 12 weeks",                  highlight: true },
    ],
    svg: <LargeCellSVG />,
  },
];

// ── Stat card ─────────────────────────────────────────────────────
function StatCard({ value, suffix, label, delay, small }: {
  value: string; suffix?: string; label: string; delay: number; small?: boolean;
}) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease, delay }}
      className="p-8 border-r border-[var(--border)] last:border-r-0"
    >
      <p className="font-[family-name:var(--font-cormorant)] font-light leading-none mb-3 text-[var(--white)]"
        style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: small ? "clamp(1.4rem, 2.5vw, 2.2rem)" : "clamp(2.5rem, 5vw, 4rem)",
        }}>
        {value}{suffix && <span style={{ color: GOLD }}>{suffix}</span>}
      </p>
      <p className="font-[family-name:var(--font-outfit)] text-xs uppercase tracking-[0.2em] text-[var(--grey)]"
        style={{ fontFamily: "var(--font-outfit)" }}>{label}</p>
    </motion.div>
  );
}

// ── Checklist item ────────────────────────────────────────────────
function CheckItem({ title, body, delay }: { title: string; body: string; delay: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5% 0px" });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease, delay }}
      className="flex items-start gap-5 py-5 border-b border-[var(--border)]"
    >
      <div className="shrink-0 mt-0.5 w-5 h-5 border flex items-center justify-center"
        style={{ borderColor: GOLD }}>
        <span style={{ color: GOLD, fontSize: 11, lineHeight: 1 }}>✓</span>
      </div>
      <div>
        <p className="font-[family-name:var(--font-outfit)] text-sm font-medium text-[var(--white)] mb-1"
          style={{ fontFamily: "var(--font-outfit)" }}>{title}</p>
        <p className="font-[family-name:var(--font-outfit)] text-xs text-[var(--grey)] leading-relaxed"
          style={{ fontFamily: "var(--font-outfit)" }}>{body}</p>
      </div>
    </motion.div>
  );
}

// ── Comparison table ──────────────────────────────────────────────
const compRows: { spec: string; small: string; large: string; highlight?: boolean }[] = [
  { spec: "Cell area",             small: "30.15 cm²",               large: "79.80 cm²" },
  { spec: "Efficiency",            small: "30% AM0 BOL",              large: "30% AM0 BOL",     highlight: true },
  { spec: "Open circuit voltage",  small: "2750 mV",                  large: "2760 mV" },
  { spec: "Short circuit current", small: "520 mA",                   large: "1375 mA" },
  { spec: "Maximum power",         small: "~1.23 Watts",              large: "~3.2 Watts",      highlight: true },
  { spec: "Bypass diode",          small: "External Silicon",          large: "External Silicon" },
  { spec: "Cover glass",           small: "Anti-reflection",           large: "Anti-reflection" },
  { spec: "Lead time",             small: "6 – 12 weeks",              large: "6 – 12 weeks",    highlight: true },
];

// ── Main export ───────────────────────────────────────────────────
export default function CellsPage() {
  const [activeTab, setActiveTab] = useState(0);

  const tiersRef    = useRef<HTMLElement>(null);
  const tiersInView = useInView(tiersRef, { once: true, margin: "-10% 0px" });

  const compRef    = useRef<HTMLElement>(null);
  const compInView = useInView(compRef, { once: true, margin: "-10% 0px" });

  const stringsRef    = useRef<HTMLElement>(null);
  const stringsInView = useInView(stringsRef, { once: true, margin: "-10% 0px" });

  return (
    <>
      {/* ── Breadcrumb ──────────────────────────────────────────── */}
      <div className="pt-24 pb-0 px-6 md:px-[max(48px,8vw)]">
        <p className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.3em]"
          style={{ fontFamily: "var(--font-outfit)" }}>
          <Link href="/products" className="text-[var(--grey)] hover:text-[var(--white)] transition-colors duration-200">
            Products
          </Link>
          <span className="mx-2" style={{ color: "var(--border)" }}>/</span>
          <span style={{ color: "var(--white)" }}>Gallium Arsenide Cells</span>
        </p>
      </div>

      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="min-h-screen grid grid-cols-1 md:grid-cols-2 items-center
                          px-6 md:px-[max(48px,8vw)] py-20 md:py-32 gap-0">
        {/* Left */}
        <motion.div variants={heroContainer} initial="hidden" animate="visible" className="pr-0 md:pr-16">
          <motion.p variants={heroItem}
            className="font-[family-name:var(--font-outfit)] text-xs uppercase tracking-[0.45em] mb-10"
            style={{ fontFamily: "var(--font-outfit)", color: GOLD }}>
            Gallium Arsenide Cells
          </motion.p>

          <h1 className="font-[family-name:var(--font-cormorant)] font-light leading-[1.05] mb-10"
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(2.8rem, 7vw, 6rem)" }}>
            {["Proven in Space.", "On Stock."].map(line => (
              <motion.span key={line} variants={heroItem} className="block text-[var(--white)]">{line}</motion.span>
            ))}
            <motion.span variants={heroItem} className="block" style={{ color: GOLD, whiteSpace: "nowrap" }}>
              6–12 Weeks delivery.
            </motion.span>
          </h1>

          <motion.p variants={heroItem}
            className="font-[family-name:var(--font-outfit)] text-base text-[var(--grey)] leading-relaxed mb-8"
            style={{ fontFamily: "var(--font-outfit)", maxWidth: 480 }}>
            Triple junction Gallium Arsenide coverglass interconnected cells, AM0-tested at our Berlin facility. Available in large quantities with an individual test report for every cell.
          </motion.p>

          {/* Distributor callout */}
          <motion.div variants={heroItem}
            className="mb-10 pl-4"
            style={{ borderLeft: `2px solid ${GOLD}` }}>
            <p className="font-[family-name:var(--font-outfit)] text-sm text-[var(--grey)] leading-relaxed"
              style={{ fontFamily: "var(--font-outfit)" }}>
              Soltrac is the exclusive European distributor of Gallium Arsenide solar cells from Everlight Space.
            </p>
          </motion.div>

          <motion.div variants={heroItem} className="flex flex-wrap gap-4">
            <Link href="/get-in-touch"
              className="inline-flex font-[family-name:var(--font-outfit)] text-sm uppercase tracking-[0.2em] px-10 py-4 rounded-full border border-[var(--white)]/60 text-[var(--white)] font-medium hover:border-[var(--white)] hover:bg-[var(--white)]/5 transition-all duration-300"
              style={{ fontFamily: "var(--font-outfit)" }}>
              Request Test Cell
            </Link>
            <a href={DATASHEET} target="_blank" rel="noopener noreferrer"
              className="inline-flex font-[family-name:var(--font-outfit)] text-sm uppercase tracking-[0.2em] px-10 py-4 rounded-full border border-[var(--border)] text-[var(--grey)] font-medium hover:border-[var(--white)]/40 hover:text-[var(--white)] transition-all duration-300"
              style={{ fontFamily: "var(--font-outfit)" }}>
              Download Datasheet
            </a>
          </motion.div>
        </motion.div>

        {/* Right — hero SVG */}
        <motion.div
          initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.2 }}
          className="hidden md:flex items-center justify-center">
          <div className="w-full max-w-md">
            <HeroCellSVG />
          </div>
        </motion.div>
      </section>

      {/* ── Stats bar ───────────────────────────────────────────── */}
      <section className="border-t border-b border-[var(--border)]" style={{ background: "var(--surface)" }}>
        <div className="grid grid-cols-2 md:grid-cols-4">
          <StatCard value="30"                       suffix="%" label="Efficiency — beginning of life, AM0"  delay={0}/>
          <StatCard value="6–12 wks"                            label="Lead time to Europe"                  delay={0.07}/>
          <StatCard value="2 sizes"                             label="40×80 mm & 144×69 mm"                 delay={0.14} small/>
          <StatCard value="Exclusive European distributor"      label="Everlight Space"                      delay={0.21} small/>
        </div>
      </section>

      {/* ── Cell selector ───────────────────────────────────────── */}
      <section id="cells" ref={tiersRef} className="py-20 md:py-28">
        <div className="px-6 md:px-[max(48px,8vw)]">
          <motion.p
            initial={{ opacity: 0, y: 22 }} animate={tiersInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease }}
            className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.45em] mb-10"
            style={{ fontFamily: "var(--font-outfit)", color: GOLD }}>
            Cell Specifications
          </motion.p>

          {/* Tab row */}
          <div className="grid grid-cols-2 border border-[var(--border)]">
            {cells.map((c, i) => (
              <button key={i} onClick={() => setActiveTab(i)}
                className="relative p-6 text-left transition-colors duration-200 border-r border-[var(--border)] last:border-r-0"
                style={{ background: activeTab === i ? "rgba(201,168,76,0.05)" : "transparent" }}>
                {activeTab === i && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px]"
                    style={{ background: `linear-gradient(to right, ${GOLD}, transparent)` }}/>
                )}
                <p className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.3em] mb-2"
                  style={{ fontFamily: "var(--font-outfit)", color: GOLD }}>{c.tab.num}</p>
                <p className="font-[family-name:var(--font-cormorant)] text-lg font-light text-[var(--white)] mb-1"
                  style={{ fontFamily: "var(--font-cormorant)" }}>{c.tab.name}</p>
                <p className="font-[family-name:var(--font-outfit)] text-xs text-[var(--grey)]"
                  style={{ fontFamily: "var(--font-outfit)" }}>{c.tab.size}</p>
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="relative border border-t-0 border-[var(--border)] overflow-hidden">
            {cells.map((c, i) => (
              <div key={i}
                className="grid grid-cols-1 md:grid-cols-2 transition-opacity duration-300"
                style={{
                  opacity:       activeTab === i ? 1 : 0,
                  pointerEvents: activeTab === i ? "auto" : "none",
                  position:      activeTab === i ? "relative" : "absolute",
                  top:           activeTab === i ? "auto" : 0,
                  left:          activeTab === i ? "auto" : 0,
                  right:         activeTab === i ? "auto" : 0,
                }}>
                {/* SVG */}
                <div className="flex flex-col items-center justify-center p-10 border-b md:border-b-0 md:border-r border-[var(--border)]"
                  style={{ background: "var(--surface)" }}>
                  <div className="w-full max-w-sm">{c.svg}</div>
                  <div className="mt-5 self-start">
                    <span className="inline-block font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.2em] px-3 py-1 border"
                      style={{ fontFamily: "var(--font-outfit)", borderColor: GOLD, color: GOLD }}>
                      {c.badge}
                    </span>
                  </div>
                </div>
                {/* Specs */}
                <div className="p-10">
                  <p className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.35em] mb-5"
                    style={{ fontFamily: "var(--font-outfit)", color: GOLD }}>{c.label}</p>
                  <h2 className="font-[family-name:var(--font-cormorant)] font-light text-[var(--white)] leading-tight mb-5"
                    style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(1.6rem, 3vw, 2.5rem)" }}>
                    {c.headline}
                  </h2>
                  <p className="font-[family-name:var(--font-outfit)] text-sm text-[var(--grey)] leading-relaxed mb-8"
                    style={{ fontFamily: "var(--font-outfit)", maxWidth: 420 }}>{c.body}</p>
                  <div className="mb-8">
                    {c.specs.map(s => <SpecRow key={s.label} {...s}/>)}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Link href="/get-in-touch"
                      className="inline-flex font-[family-name:var(--font-outfit)] text-sm uppercase tracking-[0.2em] px-8 py-3 rounded-full border border-[var(--white)]/60 text-[var(--white)] font-medium hover:border-[var(--white)] hover:bg-[var(--white)]/5 transition-all duration-300"
                      style={{ fontFamily: "var(--font-outfit)" }}>
                      Request Test Cell
                    </Link>
                    <a href={DATASHEET} target="_blank" rel="noopener noreferrer"
                      className="inline-flex font-[family-name:var(--font-outfit)] text-sm uppercase tracking-[0.2em] px-8 py-3 rounded-full border border-[var(--border)] text-[var(--grey)] font-medium hover:border-[var(--white)]/40 hover:text-[var(--white)] transition-all duration-300"
                      style={{ fontFamily: "var(--font-outfit)" }}>
                      Download Datasheet
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Comparison table ────────────────────────────────────── */}
      <section ref={compRef} className="py-20 md:py-28 border-t border-[var(--border)]" style={{ background: "var(--surface)" }}>
        <div className="px-6 md:px-[max(48px,8vw)]">
          <SectionLabel text="Side by Side"/>
          <motion.h2
            initial={{ opacity: 0, y: 22 }} animate={compInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease, delay: 0.08 }}
            className="font-[family-name:var(--font-cormorant)] font-light text-[var(--white)] leading-tight mb-12"
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(1.9rem, 4vw, 3.2rem)" }}>
            Two sizes. Same proven technology.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 22 }} animate={compInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease, delay: 0.16 }}
            className="border border-[var(--border)]">
            {/* Header */}
            <div className="grid grid-cols-[180px_1fr_1fr]">
              <div className="p-5" style={{ borderRight: "2px solid var(--border)" }}>
                <span className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.25em] text-[var(--grey)]"
                  style={{ fontFamily: "var(--font-outfit)" }}>Specification</span>
              </div>
              {["Small Cell|40 × 80 mm", "Large Cell|144 × 69 mm"].map(col => {
                const [name, size] = col.split("|");
                return (
                  <div key={name} className="p-5 border-l border-[var(--border)]">
                    <p className="font-[family-name:var(--font-cormorant)] text-lg font-light text-[var(--white)] mb-1"
                      style={{ fontFamily: "var(--font-cormorant)" }}>{name}</p>
                    <p className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.2em]"
                      style={{ fontFamily: "var(--font-outfit)", color: GOLD }}>{size}</p>
                  </div>
                );
              })}
            </div>
            {/* Rows */}
            {compRows.map(row => (
              <div key={row.spec} className="grid grid-cols-[180px_1fr_1fr] border-t border-[var(--border)]">
                <div className="p-4" style={{ borderRight: "2px solid var(--border)" }}>
                  <span className="font-[family-name:var(--font-outfit)] text-xs text-[var(--grey)] uppercase tracking-[0.15em]"
                    style={{ fontFamily: "var(--font-outfit)" }}>{row.spec}</span>
                </div>
                {[row.small, row.large].map((val, vi) => (
                  <div key={vi} className="p-4 border-l border-[var(--border)]">
                    <span className="font-[family-name:var(--font-outfit)] text-sm"
                      style={{ fontFamily: "var(--font-outfit)", color: row.highlight ? GOLD : "var(--white)" }}>
                      {val}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── What's included ─────────────────────────────────────── */}
      <section className="py-20 md:py-28 border-t border-[var(--border)]">
        <div className="px-6 md:px-[max(48px,8vw)]">
          <SectionLabel text="What You Receive"/>
          <SectionHeading text="Every cell ships with full documentation." />
          <div>
            <CheckItem delay={0}    title="Individual cell test report"
              body="Each cell ships with its own test report. Not a batch average — a report specific to that serial number."/>
            <CheckItem delay={0.12} title="Electrical AM0 performance measurement"
              body="Measured under AM0 conditions at our Berlin facility. Open circuit voltage, short circuit current, and maximum power output confirmed per cell."/>
            <CheckItem delay={0.24} title="Optical inspection, in-house Berlin"
              body="Visual quality inspection carried out at our facility before shipment. Defects are caught before they reach your integration line."/>
            <CheckItem delay={0.36} title="External Silicon bypass diode"
              body="Included and pre-attached. Protects against reverse bias conditions in the event of partial shading in orbit."/>
            <CheckItem delay={0.48} title="Anti-reflection coated cover glass"
              body="Maximises photon capture and protects the junction from the space radiation environment."/>
          </div>
        </div>
      </section>

      {/* ── Strings section ─────────────────────────────────────── */}
      <section ref={stringsRef} className="py-20 md:py-28 border-t border-[var(--border)]" style={{ background: "var(--surface)" }}>
        <div className="px-6 md:px-[max(48px,8vw)]">
          <motion.p
            initial={{ opacity: 0, y: 22 }} animate={stringsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease }}
            className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.45em] mb-10"
            style={{ fontFamily: "var(--font-outfit)", color: GOLD }}>
            Custom Strings
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">
            <motion.div
              initial={{ opacity: 0, x: -28 }} animate={stringsInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, ease, delay: 0.08 }}>
              <h2 className="font-[family-name:var(--font-cormorant)] font-light text-[var(--white)] leading-tight mb-6"
                style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(1.9rem, 4vw, 3.2rem)" }}>
                Cells pre-assembled into strings for direct panel integration.
              </h2>
              <p className="font-[family-name:var(--font-outfit)] text-sm text-[var(--grey)] leading-relaxed mb-8"
                style={{ fontFamily: "var(--font-outfit)" }}>
                If your integration process benefits from pre-assembled strings rather than individual cells, we can supply cells interconnected to your specification. String length, cell type, and electrical configuration are all defined to your requirements.
              </p>
              <Link href="/get-in-touch"
                className="inline-flex font-[family-name:var(--font-outfit)] text-sm uppercase tracking-[0.2em] px-10 py-4 rounded-full border border-[var(--white)]/60 text-[var(--white)] font-medium hover:border-[var(--white)] hover:bg-[var(--white)]/5 transition-all duration-300"
                style={{ fontFamily: "var(--font-outfit)" }}>
                Enquire About Strings
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 28 }} animate={stringsInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, ease, delay: 0.16 }}
              className="grid grid-cols-1 gap-0 border border-[var(--border)]">
              {[
                { label: "String length",     value: "Custom — defined per order" },
                { label: "Cell type",          value: "40 × 80 mm or 144 × 69 mm" },
                { label: "Configuration",      value: "Series, parallel, or series-parallel" },
                { label: "Interconnect",       value: "Welded, tabbed, or soldered to spec" },
                { label: "Test report",        value: "Issued per string at string level" },
                { label: "Lead time",          value: "Contact us for current availability" },
              ].map((row, i) => (
                <div key={i} className="flex items-start justify-between gap-4 px-6 py-4 border-b border-[var(--border)] last:border-b-0">
                  <span className="font-[family-name:var(--font-outfit)] text-xs text-[var(--grey)] uppercase tracking-[0.2em]"
                    style={{ fontFamily: "var(--font-outfit)" }}>{row.label}</span>
                  <span className="font-[family-name:var(--font-outfit)] text-sm text-right text-[var(--white)]"
                    style={{ fontFamily: "var(--font-outfit)" }}>{row.value}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA band ────────────────────────────────────────────── */}
      <section className="border-t border-[var(--border)]">
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 55% 90% at -5% 50%, rgba(201,168,76,0.08) 0%, transparent 65%)" }}/>
          <div className="relative px-6 md:px-[max(48px,8vw)] py-20 md:py-24 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
            <div className="max-w-xl">
              <h2 className="font-[family-name:var(--font-cormorant)] font-light text-[var(--white)] leading-tight mb-4"
                style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(1.9rem, 4vw, 3.2rem)" }}>
                Ready to source Gallium Arsenide cells?
              </h2>
              <p className="font-[family-name:var(--font-outfit)] text-sm text-[var(--grey)] leading-relaxed"
                style={{ fontFamily: "var(--font-outfit)" }}>
                Request a test cell, get a quote, or download the datasheet. We respond quickly.
              </p>
            </div>
            <div className="flex flex-col gap-4 shrink-0">
              <Link href="/get-in-touch"
                className="inline-flex font-[family-name:var(--font-outfit)] text-sm uppercase tracking-[0.2em] px-10 py-4 rounded-full border border-[var(--white)]/60 text-[var(--white)] font-medium hover:border-[var(--white)] hover:bg-[var(--white)]/5 transition-all duration-300"
                style={{ fontFamily: "var(--font-outfit)" }}>
                Request Test Cell
              </Link>
              <a href={DATASHEET} target="_blank" rel="noopener noreferrer"
                className="inline-flex font-[family-name:var(--font-outfit)] text-sm uppercase tracking-[0.2em] px-10 py-4 rounded-full border border-[var(--border)] text-[var(--grey)] font-medium hover:border-[var(--white)]/40 hover:text-[var(--white)] transition-all duration-300"
                style={{ fontFamily: "var(--font-outfit)" }}>
                Download Datasheet
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
