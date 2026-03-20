"use client";

import { motion } from "framer-motion";

const ease = [0.25, 0.46, 0.45, 0.94] as const;
const reveal = { duration: 0.7, ease };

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

// ── SVG: Curium One 12U CubeSat ───────────────────────────────────
function CuriumOneSVG() {
  const panelCols = [20, 42, 64, 86, 108];
  const panelRows = [95, 115, 135, 155];

  return (
    <svg viewBox="0 0 380 290" width="100%" xmlns="http://www.w3.org/2000/svg">
      {/* Radial orange glow */}
      <defs>
        <radialGradient id="satGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(201,168,76,0.14)"/>
          <stop offset="100%" stopColor="rgba(201,168,76,0)"/>
        </radialGradient>
      </defs>
      <ellipse cx="190" cy="145" rx="140" ry="120" fill="url(#satGlow)"/>

      {/* ── Left Solar Panel ── */}
      <rect x="10" y="88" width="118" height="114"
        fill="rgba(201,168,76,0.13)" stroke="#c9a84c" strokeWidth="0.7"/>
      {panelCols.map(x =>
        <line key={x} x1={x} y1="88" x2={x} y2="202"
          stroke="#c9a84c" strokeWidth="0.35" opacity="0.45"/>
      )}
      {panelRows.map(y =>
        <line key={y} x1="10" y1={y} x2="128" y2={y}
          stroke="#c9a84c" strokeWidth="0.35" opacity="0.45"/>
      )}
      <rect x="15" y="94" width="20" height="11" fill="white" opacity="0.07"/>

      {/* Left hinge */}
      <rect x="128" y="118" width="16" height="32"
        fill="#1e1e20" stroke="#2a2a2e" strokeWidth="0.9" rx="1"/>
      <circle cx="136" cy="134" r="6"
        fill="#252527" stroke="#c9a84c" strokeWidth="0.5" opacity="0.85"/>

      {/* ── Satellite Body (12U — portrait) ── */}
      <rect x="144" y="28" width="92" height="224"
        fill="#1a1a1c" stroke="#2a2a2e" strokeWidth="1"/>

      {/* Internal panels */}
      <rect x="152" y="38" width="76" height="40"
        fill="#202022" stroke="#2a2a2e" strokeWidth="0.6"/>
      <text x="160" y="62" fontSize="7"
        fill="rgba(255,255,255,0.2)" fontFamily="monospace">OBC</text>

      <rect x="152" y="86" width="76" height="38"
        fill="#1e1e20" stroke="#2a2a2e" strokeWidth="0.6"/>
      <text x="160" y="109" fontSize="7"
        fill="rgba(255,255,255,0.2)" fontFamily="monospace">PWR BUS</text>

      <rect x="152" y="132" width="76" height="38"
        fill="#202022" stroke="#2a2a2e" strokeWidth="0.6"/>
      <text x="160" y="155" fontSize="7"
        fill="rgba(255,255,255,0.2)" fontFamily="monospace">PROP</text>

      <rect x="152" y="178" width="76" height="38"
        fill="#1e1e20" stroke="#2a2a2e" strokeWidth="0.6"/>
      <text x="160" y="201" fontSize="7"
        fill="rgba(255,255,255,0.2)" fontFamily="monospace">COMMS</text>

      {/* Side stripe detail */}
      <line x1="144" y1="70" x2="236" y2="70"
        stroke="#c9a84c" strokeWidth="0.5" opacity="0.3"/>
      <line x1="144" y1="220" x2="236" y2="220"
        stroke="#c9a84c" strokeWidth="0.5" opacity="0.3"/>

      {/* Antenna stub at bottom */}
      <line x1="190" y1="252" x2="190" y2="276"
        stroke="#2a2a2e" strokeWidth="1.4"/>
      <circle cx="190" cy="278" r="4"
        fill="#2a2a2e" stroke="#3a3a3a" strokeWidth="0.8"/>
      <text x="190" y="287" fontSize="7" textAnchor="middle"
        fill="rgba(255,255,255,0.15)" fontFamily="monospace">ANT</text>

      {/* Right hinge */}
      <rect x="236" y="118" width="16" height="32"
        fill="#1e1e20" stroke="#2a2a2e" strokeWidth="0.9" rx="1"/>
      <circle cx="244" cy="134" r="6"
        fill="#252527" stroke="#c9a84c" strokeWidth="0.5" opacity="0.85"/>

      {/* ── Right Solar Panel ── */}
      <rect x="252" y="88" width="118" height="114"
        fill="rgba(201,168,76,0.13)" stroke="#c9a84c" strokeWidth="0.7"/>
      {[272, 294, 316, 338, 360].map(x =>
        <line key={x} x1={x} y1="88" x2={x} y2="202"
          stroke="#c9a84c" strokeWidth="0.35" opacity="0.45"/>
      )}
      {panelRows.map(y =>
        <line key={y} x1="252" y1={y} x2="370" y2={y}
          stroke="#c9a84c" strokeWidth="0.35" opacity="0.45"/>
      )}
      <rect x="257" y="94" width="20" height="11" fill="white" opacity="0.07"/>
    </svg>
  );
}

// ── Mission data row ──────────────────────────────────────────────
function DataRow({
  label,
  value,
  tag,
  orange,
}: {
  label: string;
  value: string;
  tag?: string;
  orange?: boolean;
}) {
  return (
    <div className="flex items-start gap-4 py-4 border-b border-[var(--border)]">
      <p
        className="font-[family-name:var(--font-outfit)] text-[11px] uppercase
                   tracking-[0.22em] text-[var(--grey)] w-32 shrink-0 pt-[1px]"
        style={{ fontFamily: "var(--font-outfit)" }}
      >
        {label}
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <p
          className="font-[family-name:var(--font-outfit)] text-sm leading-relaxed"
          style={{
            fontFamily: "var(--font-outfit)",
            color: orange ? "#c9a84c" : "var(--white)",
          }}
        >
          {value}
        </p>
        {tag && <Badge label={tag} />}
      </div>
    </div>
  );
}

// ── Timeline step ─────────────────────────────────────────────────
function TimelineStep({
  phase,
  title,
  body,
  isLast,
}: {
  phase: string;
  title: string;
  body: string;
  isLast?: boolean;
}) {
  return (
    <div className="flex gap-6">
      {/* Dot + line */}
      <div className="flex flex-col items-center">
        <div
          className="shrink-0 w-[10px] h-[10px] rounded-full mt-[3px]"
          style={{ backgroundColor: "#c9a84c" }}
        />
        {!isLast && (
          <div
            className="flex-1 w-[1px] mt-2"
            style={{ backgroundColor: "var(--border)", minHeight: 48 }}
          />
        )}
      </div>
      {/* Content */}
      <div className="pb-10">
        <p
          className="font-[family-name:var(--font-outfit)] text-[10px] uppercase
                     tracking-[0.35em] mb-2"
          style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
        >
          {phase}
        </p>
        <p
          className="font-[family-name:var(--font-cormorant)] font-light
                     text-[var(--white)] mb-3"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
          }}
        >
          {title}
        </p>
        <p
          className="font-[family-name:var(--font-outfit)] text-sm
                     text-[var(--grey)] leading-relaxed"
          style={{ fontFamily: "var(--font-outfit)" }}
        >
          {body}
        </p>
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────
export default function FlightHeritageSection() {
  return (
    <section id="tech-heritage" className="bg-[var(--bg)] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-16">

        {/* Section label */}
        <motion.p
          className="font-[family-name:var(--font-outfit)] text-xs uppercase
                     tracking-[0.45em] mb-20"
          style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={reveal}
        >
          03 — Flight Heritage
        </motion.p>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">

          {/* LEFT — headline, body, link, table */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={reveal}
          >
            <h2
              className="font-[family-name:var(--font-cormorant)] font-light
                         text-[var(--white)] leading-tight mb-8"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(2rem, 4.5vw, 3.75rem)",
              }}
            >
              Arrays proven on{" "}
              <span style={{ color: "#c9a84c" }}>Curium One.</span>
            </h2>
            <p
              className="font-[family-name:var(--font-outfit)] text-base
                         text-[var(--grey)] leading-relaxed mb-5"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Our team designed and built most of the Curium One satellite
              subsystems — including the solar panels, power conditioning, and
              the onboard computer — and successfully tested them in orbit.
            </p>
            <p
              className="font-[family-name:var(--font-outfit)] text-base
                         text-[var(--grey)] leading-relaxed mb-10"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Curium One launched on the inaugural flight of Ariane 6. All
              critical telemetry was obtained and the mission was declared a
              success.
            </p>

            {/* External link */}
            <a
              href="https://www.esa.int/Enabling_Support/Space_Transportation/Ariane/Ariane_6_launches_Curium_One_space_for_all"
              target="_blank"
              rel="noopener noreferrer"
              className="font-[family-name:var(--font-outfit)] text-sm uppercase
                         tracking-[0.2em] underline-offset-4 hover:underline mb-12
                         inline-block"
              style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
            >
              Curium One — European Space Agency mission page →
            </a>

            {/* Mission data table */}
            <div className="border-t border-[var(--border)] mt-4">
              <DataRow label="Satellite"      value="Curium One — 12U CubeSat bus" />
              <DataRow label="Launch vehicle" value="Ariane 6 — inaugural flight" />
              <DataRow label="Launch date"    value="July 2024" tag="Confirmed" />
              <DataRow label="Solar panels"   value="Designed and built in-house" tag="Flight proven" />
              <DataRow label="Power bus"      value="28V architecture, custom power conditioning" />
              <DataRow label="Mission status" value="Success — all telemetry nominal" orange />
            </div>
          </motion.div>

          {/* RIGHT — Curium One illustration card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={reveal}
          >
            {/* Illustration card */}
            <div className="border border-[var(--border)]">
              {/* Top — SVG */}
              <div className="p-8 md:p-10 border-b border-[var(--border)]">
                <CuriumOneSVG />
                <p
                  className="font-[family-name:var(--font-outfit)] text-[10px]
                             uppercase tracking-[0.28em] text-center text-[var(--grey)]
                             mt-4"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >
                  Engineering model — Curium One
                </p>
              </div>

              {/* Bottom — 2×2 metadata grid */}
              <div className="grid grid-cols-2 divide-x divide-[var(--border)]">
                <div className="p-6 border-b border-[var(--border)]">
                  <p
                    className="font-[family-name:var(--font-outfit)] text-[10px]
                               uppercase tracking-[0.25em] text-[var(--grey)] mb-2"
                    style={{ fontFamily: "var(--font-outfit)" }}
                  >
                    Satellite class
                  </p>
                  <p
                    className="font-[family-name:var(--font-outfit)] text-sm
                               text-[var(--white)]"
                    style={{ fontFamily: "var(--font-outfit)" }}
                  >
                    12U CubeSat
                  </p>
                </div>
                <div className="p-6 border-b border-[var(--border)]">
                  <p
                    className="font-[family-name:var(--font-outfit)] text-[10px]
                               uppercase tracking-[0.25em] text-[var(--grey)] mb-2"
                    style={{ fontFamily: "var(--font-outfit)" }}
                  >
                    Power architecture
                  </p>
                  <p
                    className="font-[family-name:var(--font-outfit)] text-sm"
                    style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
                  >
                    28V bus
                  </p>
                </div>
                <div className="p-6">
                  <p
                    className="font-[family-name:var(--font-outfit)] text-[10px]
                               uppercase tracking-[0.25em] text-[var(--grey)] mb-2"
                    style={{ fontFamily: "var(--font-outfit)" }}
                  >
                    Subsystems built
                  </p>
                  <p
                    className="font-[family-name:var(--font-outfit)] text-sm
                               text-[var(--white)] leading-relaxed"
                    style={{ fontFamily: "var(--font-outfit)" }}
                  >
                    Solar panels, power, onboard computer
                  </p>
                </div>
                <div className="p-6">
                  <p
                    className="font-[family-name:var(--font-outfit)] text-[10px]
                               uppercase tracking-[0.25em] text-[var(--grey)] mb-2"
                    style={{ fontFamily: "var(--font-outfit)" }}
                  >
                    In-orbit result
                  </p>
                  <p
                    className="font-[family-name:var(--font-outfit)] text-sm
                               leading-relaxed"
                    style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
                  >
                    All telemetry nominal
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Mission Timeline — full width */}
        <motion.div
          className="border-t border-[var(--border)] pt-16"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ ...reveal, delay: 0.1 }}
        >
          <p
            className="font-[family-name:var(--font-outfit)] text-[10px] uppercase
                       tracking-[0.35em] text-[var(--grey)] mb-12"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            Mission timeline
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
            <TimelineStep
              phase="Phase 01"
              title="Satellite design and build"
              body="Solar panels, power conditioning, and onboard computer developed from scratch on a 28V architecture."
            />
            <TimelineStep
              phase="Phase 02"
              title="Illumination and charge testing"
              body="Full engineering model tested under illumination. Power generation, conditioning, and storage verified on the ground."
            />
            <TimelineStep
              phase="Phase 03"
              title="Launch — Ariane 6, July 2024"
              body="Curium One deployed successfully on the inaugural flight of Ariane 6. Deployment confirmed by the European Space Agency."
            />
            <TimelineStep
              phase="Phase 04"
              title="In-orbit verification"
              body="All critical telemetry obtained. Solar array performance and satellite bus verified in orbit. Mission declared a success."
              isLast
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
