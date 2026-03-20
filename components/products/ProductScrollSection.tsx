"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

const ease = [0.25, 0.46, 0.45, 0.94] as const;

// ── Spec row ──────────────────────────────────────────────────────
function SpecRow({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-4 py-[10px] border-b border-[var(--border)]">
      <span
        className="shrink-0 font-[family-name:var(--font-outfit)] text-sm"
        style={{ fontFamily: "var(--font-outfit)", color: "var(--gold)" }}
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

// ── SVG: GaAs Cell ────────────────────────────────────────────────
// Placed in the Cells & Strings scene
function GaAsTechSVG() {
  const fingerXs = Array.from({ length: 17 }, (_, i) => 196 + i * 14);

  return (
    <svg
      viewBox="0 0 680 420"
      width="100%"
      xmlns="http://www.w3.org/2000/svg"
      overflow="visible"
    >
      <defs>
        <linearGradient id="gc-body" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%"   stopColor="#1a1200" />
          <stop offset="100%" stopColor="#0d0900" />
        </linearGradient>
        <linearGradient id="gc-top-sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#c8980a" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#c8980a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="gc-edge-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="#d4a012" stopOpacity="0" />
          <stop offset="50%"  stopColor="#d4a012" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#d4a012" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="gc-tab" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="#a07808" stopOpacity="0.85" />
          <stop offset="50%"  stopColor="#e8c040" />
          <stop offset="100%" stopColor="#906800" stopOpacity="0.75" />
        </linearGradient>
      </defs>

      {/* Cell body */}
      <rect x="180" y="40" width="260" height="320" fill="url(#gc-body)" />

      {/* Chamfered corner */}
      <polygon points="420,40 440,40 440,60" fill="#0d0900" />
      <line x1="420" y1="40" x2="440" y2="60"
        stroke="#c89010" strokeWidth="0.45" />

      {/* Vertical contact fingers — thinner */}
      {fingerXs.map(x => (
        <line key={x} x1={x} y1="40" x2={x} y2="360"
          stroke="#c89010" strokeWidth="0.22" opacity="0.55" />
      ))}

      {/* Busbars — slimmer */}
      <rect x="180" y="38"  width="260" height="3"   fill="#c89010" opacity="0.50" />
      <rect x="180" y="155" width="260" height="1.5" fill="#c89010" opacity="0.35" />
      <rect x="180" y="247" width="260" height="1.5" fill="#c89010" opacity="0.35" />
      <rect x="180" y="357" width="260" height="3"   fill="#c89010" opacity="0.50" />

      {/* Junction labels */}
      {([
        { y: 97,  label: "Junction 1" },
        { y: 200, label: "Junction 2" },
        { y: 303, label: "Junction 3" },
      ] as const).map(({ y, label }) => (
        <g key={label}>
          <line x1="178" y1={y} x2="148" y2={y}
            stroke="rgba(200,152,10,0.30)" strokeWidth="0.4" strokeDasharray="3 2" />
          <text x="143" y={y + 3} fontSize="9" fontFamily="monospace"
            fill="rgba(200,152,10,0.50)" textAnchor="end">
            {label}
          </text>
        </g>
      ))}

      {/* Top sheen */}
      <rect x="180" y="40" width="260" height="80" fill="url(#gc-top-sheen)" />
      {/* Edge sheen */}
      <rect x="380" y="40" width="60" height="320" fill="url(#gc-edge-sheen)" />

      {/* Cell outline — finer */}
      <rect x="180" y="40" width="260" height="320" rx="2"
        fill="none" stroke="#c89010" strokeWidth="0.45" opacity="0.60" />

      {/* Indicator dot */}
      <circle cx="310" cy="200" r="3.5" fill="#f0b800" opacity="0.75" />

      {/* Interconnect tabs */}
      {[100, 190, 290].map(ty => (
        <g key={ty}>
          <rect x="440" y={ty} width="34" height="20" rx="2"
            fill="url(#gc-tab)" stroke="#e8c040" strokeWidth="0.3" opacity="0.60" />
          <rect x="446" y={ty + 3}  width="22" height="3.5" rx="1"
            fill="#1a1400" opacity="0.55" />
          <rect x="446" y={ty + 8}  width="22" height="3.5" rx="1"
            fill="#1a1400" opacity="0.55" />
          <rect x="446" y={ty + 13} width="22" height="3.5" rx="1"
            fill="#1a1400" opacity="0.55" />
        </g>
      ))}

      {/* Tab leader + label */}
      <line x1="474" y1="201" x2="518" y2="201"
        stroke="rgba(200,152,10,0.30)" strokeWidth="0.4" strokeDasharray="3 2" />
      <text x="522" y="198" fontSize="9" fontFamily="monospace"
        fill="rgba(200,152,10,0.45)">Interconnect</text>
      <text x="522" y="210" fontSize="9" fontFamily="monospace"
        fill="rgba(200,152,10,0.45)">tabs</text>

      {/* Dimension line */}
      <line x1="180" y1="374" x2="440" y2="374"
        stroke="rgba(255,255,255,0.07)" strokeWidth="0.4" strokeDasharray="3 2" />
      <line x1="180" y1="371" x2="180" y2="377"
        stroke="rgba(255,255,255,0.07)" strokeWidth="0.4" />
      <line x1="440" y1="371" x2="440" y2="377"
        stroke="rgba(255,255,255,0.07)" strokeWidth="0.4" />
      <text x="310" y="388" fontSize="9" fontFamily="monospace"
        fill="rgba(255,255,255,0.16)" textAnchor="middle">40 × 80 mm</text>

      {/* Floor reflection */}
      <ellipse cx="310" cy="365" rx="130" ry="8" fill="#c89010" opacity="0.05" />

      {/* Bottom annotation */}
      <text x="340" y="408" fontSize="9" fontFamily="monospace"
        fill="rgba(200,152,10,0.40)" textAnchor="middle" letterSpacing="1">
        Triple junction · 30% efficiency · AR coated cover glass
      </text>
    </svg>
  );
}

// ── SVG: Deployable Array Panel ───────────────────────────────────
// Placed in the Solar Arrays scene
function SolarArrayTechSVG() {
  const colsX = [261, 359, 457, 555];
  const rowsY = [39,  137, 235, 333];
  const mW    = 80;
  const mH    = 80;
  const fOff  = [1, 2, 3, 4, 5, 6].map(k => k * mW / 7);

  return (
    <svg
      viewBox="0 0 680 520"
      width="100%"
      xmlns="http://www.w3.org/2000/svg"
      overflow="visible"
    >
      <defs>
        <linearGradient id="sa-cell-mod" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%"   stopColor="#181000" />
          <stop offset="100%" stopColor="#080500" />
        </linearGradient>
        <linearGradient id="sa-frame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#c89010" />
          <stop offset="100%" stopColor="#7a5a04" />
        </linearGradient>
        <linearGradient id="sa-frame-inner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#f0d060" />
          <stop offset="100%" stopColor="#c89010" />
        </linearGradient>
        <linearGradient id="sa-stand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#252525" />
          <stop offset="100%" stopColor="#181818" />
        </linearGradient>
        <linearGradient id="sa-arm" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="#252525" />
          <stop offset="100%" stopColor="#181818" />
        </linearGradient>
      </defs>

      {/* ── Mounting stand — finer strokes ── */}
      <rect x="240" y="460" width="200" height="18"
        fill="#181818" stroke="#252525" strokeWidth="0.5" />
      {[264, 296, 328, 360, 392, 416].map(cx => (
        <circle key={cx} cx={cx} cy="469" r="3.5"
          fill="#101010" stroke="#252525" strokeWidth="0.4" />
      ))}
      <rect x="318" y="422" width="44" height="32" rx="3"
        fill="url(#sa-stand)" stroke="#252525" strokeWidth="0.5" />
      <ellipse cx="340" cy="452" rx="26" ry="6"
        fill="#1a1a1a" stroke="#2a2a2a" strokeWidth="0.5" />

      {/* ── Bracket arm — finer ── */}
      <rect x="190" y="130" width="11" height="300"
        fill="url(#sa-arm)" stroke="#333" strokeWidth="0.4" />
      <rect x="190" y="416" width="150" height="9"
        fill="url(#sa-arm)" stroke="#333" strokeWidth="0.35" />
      <rect x="202" y="119" width="52" height="14"
        fill="#222222" stroke="#333" strokeWidth="0.4" />
      <circle cx="218" cy="126" r="3.5" fill="#1a1a1a" stroke="#333" strokeWidth="0.35" />
      <circle cx="238" cy="126" r="3.5" fill="#1a1a1a" stroke="#333" strokeWidth="0.35" />

      {/* ── Cable bundle — finer ── */}
      <path d="M 195 180 C 193 240 193 310 195 380"
        fill="none" stroke="#c89010" strokeWidth="0.9"
        opacity="0.35" strokeDasharray="4 3" />
      <path d="M 192 185 C 190 245 190 315 192 378"
        fill="none" stroke="#e8d040" strokeWidth="0.6"
        opacity="0.22" strokeDasharray="4 3" />
      <path d="M 189 190 C 187 250 187 320 189 375"
        fill="none" stroke="#a08020" strokeWidth="0.6"
        opacity="0.18" strokeDasharray="4 3" />

      {/* ── Outer structural frame — thinner ── */}
      <rect x="252" y="30" width="392" height="392" rx="3"
        fill="none" stroke="url(#sa-frame)" strokeWidth="6" />
      {/* Inner highlight */}
      <rect x="255" y="33" width="386" height="386" rx="2"
        fill="none" stroke="url(#sa-frame-inner)" strokeWidth="1" opacity="0.45" />

      {/* ── Panel dividers — thinner ── */}
      {[350, 448, 546].map(x => (
        <rect key={x} x={x} y="30" width="5" height="392"
          fill="url(#sa-frame)" />
      ))}
      {[128, 226, 324].map(y => (
        <rect key={y} x="252" y={y} width="392" height="5"
          fill="url(#sa-frame)" />
      ))}

      {/* ── Cell modules ── */}
      {rowsY.map(ry =>
        colsX.map(cx => (
          <g key={`${cx}-${ry}`}>
            <rect x={cx} y={ry} width={mW} height={mH} rx="1.5"
              fill="url(#sa-cell-mod)" />
            {/* Vertical fingers — thinner */}
            {fOff.map((off, fi) => (
              <line key={fi}
                x1={cx + off} y1={ry}
                x2={cx + off} y2={ry + mH}
                stroke="#c89010" strokeWidth="0.22" opacity="0.48" />
            ))}
            {/* Horizontal busbars at 1/3 and 2/3 */}
            <line x1={cx} y1={ry + mH / 3}       x2={cx + mW} y2={ry + mH / 3}
              stroke="#c89010" strokeWidth="0.22" opacity="0.42" />
            <line x1={cx} y1={ry + (2 * mH) / 3} x2={cx + mW} y2={ry + (2 * mH) / 3}
              stroke="#c89010" strokeWidth="0.22" opacity="0.42" />
            {/* Wiring tab */}
            <rect x={cx + mW - 14} y={ry + mH - 5} width="14" height="5" rx="1"
              fill="#c89010" opacity="0.55" />
          </g>
        ))
      )}

      {/* ── Connector strip — thinner ── */}
      <rect x="638" y="30" width="5" height="392" rx="1.5"
        fill="#c89010" opacity="0.24" />
      {[60, 150, 248, 346].map(y => (
        <rect key={y} x="639" y={y} width="3.5" height="12" rx="1"
          fill="#e8c040" opacity="0.65" />
      ))}

      {/* ── Callout labels ── */}
      <line x1="252" y1="79" x2="210" y2="79"
        stroke="rgba(200,152,10,0.28)" strokeWidth="0.4" strokeDasharray="3 2" />
      <text x="206" y="78" fontSize="9" fontFamily="monospace"
        fill="rgba(200,152,10,0.45)" textAnchor="end">Cell module</text>
      <text x="206" y="90" fontSize="9" fontFamily="monospace"
        fill="rgba(200,152,10,0.40)" textAnchor="end">(GaAs)</text>

      <line x1="378" y1="30" x2="378" y2="14"
        stroke="rgba(200,152,10,0.28)" strokeWidth="0.4" strokeDasharray="3 2" />
      <text x="378" y="11" fontSize="9" fontFamily="monospace"
        fill="rgba(200,152,10,0.45)" textAnchor="middle">Structural frame</text>

      <line x1="646" y1="226" x2="662" y2="226"
        stroke="rgba(200,152,10,0.28)" strokeWidth="0.4" strokeDasharray="3 2" />
      <text x="665" y="223" fontSize="9" fontFamily="monospace"
        fill="rgba(200,152,10,0.45)">Power</text>
      <text x="665" y="235" fontSize="9" fontFamily="monospace"
        fill="rgba(200,152,10,0.45)">output</text>

      {/* ── Bottom annotation ── */}
      <text x="450" y="498" fontSize="9" fontFamily="monospace"
        fill="rgba(200,152,10,0.40)" textAnchor="middle" letterSpacing="1">
        4×4 module array · aluminium honeycomb panel · 100W to 2000W
      </text>
    </svg>
  );
}

// ── Product card section (reused for both products) ───────────────
function ProductSection({
  id,
  label,
  headline,
  subline,
  specs,
  linkHref,
  linkLabel,
  illustration,
  flip = false,
}: {
  id: string;
  label: string;
  headline: string;
  subline: string;
  specs: string[];
  linkHref: string;
  linkLabel: string;
  illustration: React.ReactNode;
  flip?: boolean;
}) {
  const ref      = useRef<HTMLElement>(null);
  const inView   = useInView(ref, { once: true, margin: "-12% 0px" });

  const textAnim = {
    initial:   { opacity: 0, x: flip ? 30 : -30 },
    animate:   inView ? { opacity: 1, x: 0 } : {},
    transition: { duration: 0.7, ease },
  };
  const svgAnim = {
    initial:   { opacity: 0, x: flip ? -30 : 30 },
    animate:   inView ? { opacity: 1, x: 0 } : {},
    transition: { duration: 0.7, ease, delay: 0.1 },
  };

  return (
    <section
      ref={ref}
      id={id}
      className="py-24 md:py-32 border-t border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-[max(48px,8vw)]">
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-center ${flip ? "md:[direction:rtl]" : ""}`}>

          {/* Text column */}
          <motion.div
            {...textAnim}
            style={flip ? { direction: "ltr" } : undefined}
          >
            <p
              className="font-[family-name:var(--font-outfit)] text-[10px] uppercase
                         tracking-[0.35em] text-[var(--grey)] mb-8"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              {label}
            </p>
            <h2
              className="font-[family-name:var(--font-cormorant)] font-light
                         text-[var(--white)] leading-tight mb-5"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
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
            <div className="flex flex-col mb-12">
              {specs.map((s) => <SpecRow key={s} text={s} />)}
            </div>
            <Link
              href={linkHref}
              className="inline-flex items-center gap-2
                         font-[family-name:var(--font-outfit)] text-sm uppercase
                         tracking-[0.2em] text-[var(--white)] hover:gap-3 transition-all duration-300"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              {linkLabel}
            </Link>
          </motion.div>

          {/* SVG illustration column */}
          <motion.div
            {...svgAnim}
            style={flip ? { direction: "ltr" } : undefined}
            className="group"
          >
            {illustration}
          </motion.div>

        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
const heroContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};
const heroItem = {
  hidden:   { opacity: 0, y: 18 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

export default function ProductScrollSection() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section
        id="product-hero"
        className="relative min-h-screen flex flex-col justify-end overflow-hidden
                   pb-20 pl-6 md:pl-[max(48px,8vw)]"
      >
        {/* Gold radial glow */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 65% 50% at 50% 0%, rgba(201,168,76,0.12) 0%, transparent 70%)",
          }}
        />
        {/* Faint grid */}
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

        <motion.div
          className="relative z-10 max-w-3xl"
          variants={heroContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={heroItem}
            className="font-[family-name:var(--font-outfit)] text-xs uppercase
                       tracking-[0.45em] mb-10"
            style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
          >
            Product Portfolio
          </motion.p>
          <h1
            className="font-[family-name:var(--font-cormorant)] font-light
                       text-[var(--white)] leading-[1.05] mb-10"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2.8rem, 7.5vw, 6.5rem)",
            }}
          >
            {["Solar Arrays.", "Gallium Arsenide Cells."].map((line) => (
              <motion.span
                key={line}
                variants={heroItem}
                className="block"
                style={line === "Gallium Arsenide Cells." ? { whiteSpace: "nowrap" } : undefined}
              >
                {line}
              </motion.span>
            ))}
            <motion.span variants={heroItem} className="block" style={{ color: "#c9a84c" }}>
              Built for LEO.
            </motion.span>
            <motion.span variants={heroItem} className="block" style={{ color: "#c9a84c" }}>
              In Berlin.
            </motion.span>
          </h1>
          <motion.p
            variants={heroItem}
            className="font-[family-name:var(--font-outfit)] text-base md:text-lg
                       text-[var(--grey)] tracking-[0.05em]"
            style={{ fontFamily: "var(--font-outfit)", maxWidth: 520 }}
          >
            Two product lines. One supplier. Weeks to delivery.
          </motion.p>
        </motion.div>
      </section>

      {/* ── Solar Arrays ─────────────────────────────────────────── */}
      <ProductSection
        id="product-arrays"
        label="01 — Solar Arrays"
        headline="Deployable & Body-Mounted Arrays"
        subline="For satellite integrators building micro, mini, and small satellites for LEO missions."
        specs={[
          "100 Watts to 2000 Watts power range",
          "Gallium Arsenide or Silicon cell options",
          "Available for all CubeSat sizes",
          "Plug and play integration",
        ]}
        linkHref="/products/arrays"
        linkLabel="View Arrays →"
        illustration={<SolarArrayTechSVG />}
      />

      {/* ── Cells & Strings ──────────────────────────────────────── */}
      <ProductSection
        id="product-cells"
        label="02 — Cells & Strings"
        headline="Triple Junction Gallium Arsenide Cells"
        subline="For satellite manufacturers and engineers who source cells and strings directly for integration."
        specs={[
          "30% efficiency, beginning of life, AM0",
          "Coverglass interconnected cells in two sizes",
          "Custom string configurations available",
          "Individual test report per cell",
        ]}
        linkHref="/products/cells"
        linkLabel="View Cells & Strings →"
        illustration={<GaAsTechSVG />}
        flip
      />
    </>
  );
}
