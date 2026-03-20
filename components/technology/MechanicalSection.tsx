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

// ── SVG: Deployed three-panel solar array ─────────────────────────
function DeployableWingSVG() {
  const cellRows    = [72, 87, 102, 117];
  const p1ColsX     = [18, 36, 54, 72, 90];
  const p2ColsX     = [228, 248, 268, 288];
  const p3ColsX     = [318, 338, 358, 378];

  return (
    <svg viewBox="0 0 420 175" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      {/* Panel 1 */}
      <rect x="2" y="60" width="108" height="70"
        fill="rgba(201,168,76,0.13)" stroke="#c9a84c" strokeWidth="0.7"/>
      {p1ColsX.map(x =>
        <line key={x} x1={x} y1="60" x2={x} y2="130"
          stroke="#c9a84c" strokeWidth="0.35" opacity="0.45"/>
      )}
      {cellRows.map(y =>
        <line key={y} x1="2" y1={y} x2="110" y2={y}
          stroke="#c9a84c" strokeWidth="0.35" opacity="0.45"/>
      )}
      <rect x="7" y="65" width="16" height="9" fill="white" opacity="0.07"/>

      {/* Hinge 1 */}
      <rect x="110" y="88" width="14" height="24"
        fill="#1e1e20" stroke="#2a2a2e" strokeWidth="0.8" rx="1"/>
      <circle cx="117" cy="100" r="5"
        fill="#252527" stroke="#c9a84c" strokeWidth="0.5" opacity="0.8"/>

      {/* Satellite Body */}
      <rect x="124" y="22" width="84" height="131"
        fill="#1a1a1c" stroke="#2a2a2e" strokeWidth="0.9"/>
      <rect x="130" y="30" width="72" height="28"
        fill="#202022" stroke="#2a2a2e" strokeWidth="0.5"/>
      <text x="135" y="48" fontSize="7" fill="rgba(255,255,255,0.18)"
        fontFamily="monospace">OBC</text>
      <rect x="130" y="68" width="72" height="32"
        fill="#1e1e20" stroke="#2a2a2e" strokeWidth="0.5"/>
      <text x="135" y="88" fontSize="7" fill="rgba(255,255,255,0.18)"
        fontFamily="monospace">PWR</text>
      <rect x="130" y="110" width="72" height="28"
        fill="#202022" stroke="#2a2a2e" strokeWidth="0.5"/>
      <text x="135" y="128" fontSize="7" fill="rgba(255,255,255,0.18)"
        fontFamily="monospace">PROP</text>
      {/* Antenna stub */}
      <line x1="166" y1="153" x2="166" y2="170"
        stroke="#2a2a2e" strokeWidth="1.2"/>
      <circle cx="166" cy="171" r="3"
        fill="#2a2a2e" stroke="#3a3a3a" strokeWidth="0.6"/>

      {/* Hinge 2 */}
      <rect x="208" y="88" width="14" height="24"
        fill="#1e1e20" stroke="#2a2a2e" strokeWidth="0.8" rx="1"/>
      <circle cx="215" cy="100" r="5"
        fill="#252527" stroke="#c9a84c" strokeWidth="0.5" opacity="0.8"/>

      {/* Panel 2 */}
      <rect x="222" y="60" width="86" height="70"
        fill="rgba(201,168,76,0.13)" stroke="#c9a84c" strokeWidth="0.7"/>
      {p2ColsX.map(x =>
        <line key={x} x1={x} y1="60" x2={x} y2="130"
          stroke="#c9a84c" strokeWidth="0.35" opacity="0.45"/>
      )}
      {cellRows.map(y =>
        <line key={y} x1="222" y1={y} x2="308" y2={y}
          stroke="#c9a84c" strokeWidth="0.35" opacity="0.45"/>
      )}
      <rect x="227" y="65" width="14" height="9" fill="white" opacity="0.07"/>

      {/* Hinge 3 (between p2 and p3) */}
      <rect x="308" y="91" width="12" height="18"
        fill="#1e1e20" stroke="#2a2a2e" strokeWidth="0.8" rx="1"/>
      <circle cx="314" cy="100" r="4"
        fill="#252527" stroke="#c9a84c" strokeWidth="0.5" opacity="0.8"/>

      {/* Panel 3 */}
      <rect x="320" y="60" width="98" height="70"
        fill="rgba(201,168,76,0.13)" stroke="#c9a84c" strokeWidth="0.7"/>
      {p3ColsX.map(x =>
        <line key={x} x1={x} y1="60" x2={x} y2="130"
          stroke="#c9a84c" strokeWidth="0.35" opacity="0.45"/>
      )}
      {cellRows.map(y =>
        <line key={y} x1="320" y1={y} x2="418" y2={y}
          stroke="#c9a84c" strokeWidth="0.35" opacity="0.45"/>
      )}
      <rect x="325" y="65" width="14" height="9" fill="white" opacity="0.07"/>

      {/* Dimension annotation */}
      <line x1="2" y1="148" x2="418" y2="148"
        stroke="rgba(201,168,76,0.22)" strokeWidth="0.5" strokeDasharray="3,3"/>
      <text x="210" y="160" fontSize="8" textAnchor="middle"
        fill="rgba(201,168,76,0.35)" fontFamily="monospace">
        deployed configuration
      </text>
    </svg>
  );
}

// ── SVG: Locking Hinge ────────────────────────────────────────────
function LockingHingeSVG() {
  const notchAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      {/* Left arm */}
      <rect x="8" y="88" width="100" height="24"
        fill="#1e1e20" stroke="#2a2a2e" strokeWidth="0.8" rx="2"/>
      <rect x="4" y="84" width="16" height="32"
        fill="#222224" stroke="#2a2a2e" strokeWidth="0.8" rx="1"/>

      {/* Right arm */}
      <rect x="192" y="88" width="100" height="24"
        fill="#1e1e20" stroke="#2a2a2e" strokeWidth="0.8" rx="2"/>
      <rect x="280" y="84" width="16" height="32"
        fill="#222224" stroke="#2a2a2e" strokeWidth="0.8" rx="1"/>

      {/* Pivot housing */}
      <circle cx="150" cy="100" r="32"
        fill="#1a1a1c" stroke="#2a2a2e" strokeWidth="1"/>

      {/* Locking ring */}
      <circle cx="150" cy="100" r="25"
        fill="none" stroke="#c9a84c" strokeWidth="0.7" opacity="0.85"/>

      {/* Notches on locking ring */}
      {notchAngles.map(a => {
        const rad = (a * Math.PI) / 180;
        return (
          <line
            key={a}
            x1={150 + 20 * Math.cos(rad)} y1={100 + 20 * Math.sin(rad)}
            x2={150 + 25 * Math.cos(rad)} y2={100 + 25 * Math.sin(rad)}
            stroke="#c9a84c" strokeWidth="0.7" opacity="0.65"
          />
        );
      })}

      {/* Inner pivot */}
      <circle cx="150" cy="100" r="13"
        fill="#222224" stroke="#c9a84c" strokeWidth="0.5" opacity="0.9"/>
      <circle cx="150" cy="100" r="6"
        fill="#2a2a2e" stroke="#c9a84c" strokeWidth="0.8"/>

      {/* Arc annotation — configurable angle */}
      <path d="M 150 74 A 26 26 0 0 1 176 100"
        fill="none" stroke="rgba(201,168,76,0.55)" strokeWidth="0.8"
        strokeDasharray="3,2"/>
      <text x="170" y="72" fontSize="8"
        fill="rgba(201,168,76,0.55)" fontFamily="monospace">α</text>

      {/* Labels */}
      <text x="50" y="135" fontSize="8" textAnchor="middle"
        fill="rgba(255,255,255,0.18)" fontFamily="monospace">mount</text>
      <text x="150" y="155" fontSize="8" textAnchor="middle"
        fill="rgba(201,168,76,0.35)" fontFamily="monospace">locking angle — configurable</text>
      <text x="252" y="135" fontSize="8" textAnchor="middle"
        fill="rgba(255,255,255,0.18)" fontFamily="monospace">mount</text>
    </svg>
  );
}

// ── Main Component ────────────────────────────────────────────────
export default function MechanicalSection() {
  return (
    <section id="tech-mechanical" className="bg-[var(--bg)] py-24 md:py-32">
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
            01 — Mechanical
          </p>
          <h2
            className="font-[family-name:var(--font-cormorant)] font-light
                       text-[var(--white)] leading-tight mb-8"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2rem, 4.5vw, 3.75rem)",
            }}
          >
            Built entirely in-house.
          </h2>
          <p
            className="font-[family-name:var(--font-outfit)] text-base
                       text-[var(--grey)] leading-relaxed"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            All mechanical components — joints, hold-down and release mechanisms,
            and structural inserts — are fully manufactured at our Berlin facility.
            No outsourced components. No supply chain surprises.
          </p>
        </motion.div>

        {/* Vertical Integration Callout */}
        <motion.div
          className="flex items-start border-t border-b border-[var(--border)] mb-20"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ ...reveal, delay: 0.1 }}
        >
          <div className="py-10 pr-10 shrink-0 min-w-[180px]">
            <p
              className="font-[family-name:var(--font-outfit)] text-[10px] uppercase
                         tracking-[0.35em]"
              style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
            >
              Vertical Integration
            </p>
          </div>
          <div className="border-l border-[var(--border)] py-10 pl-10 flex-1">
            <p
              className="font-[family-name:var(--font-cormorant)] font-light
                         text-[var(--white)] italic leading-relaxed"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)",
              }}
            >
              &ldquo;From raw component to flight-ready assembly. Designing and
              building in-house gives us direct control over quality, lead times,
              and cost.&rdquo;
            </p>
          </div>
        </motion.div>

        {/* Two Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 border border-[var(--border)]">

          {/* Card 01.01 — Deployable Wing */}
          <motion.div
            className="border-b md:border-b-0 md:border-r border-[var(--border)]
                       p-8 md:p-12"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={reveal}
          >
            <p
              className="font-[family-name:var(--font-outfit)] text-[10px] uppercase
                         tracking-[0.35em] text-[var(--grey)] mb-8"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              01.01
            </p>
            <div className="w-full mb-10 opacity-90" style={{ height: "220px" }}>
              <DeployableWingSVG />
            </div>
            <h3
              className="font-[family-name:var(--font-cormorant)] font-light
                         text-[var(--white)] mb-4"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
              }}
            >
              Deployable Wing
            </h3>
            <p
              className="font-[family-name:var(--font-outfit)] text-sm
                         text-[var(--grey)] leading-relaxed mb-8"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Sandwich panel construction with an aluminium honeycomb core and
              aluminium facing layers. Maximises stiffness at minimum launch mass.
            </p>
            <div>
              <SpecRow text="Aluminium honeycomb core with aluminium facing layers" />
              <SpecRow text="Single, dual, or triple panel configurations available" />
              <SpecRow text="Optimised for launch mass and deployed stiffness" />
            </div>
          </motion.div>

          {/* Card 01.02 — Locking Hinge */}
          <motion.div
            className="p-8 md:p-12"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={reveal}
          >
            <p
              className="font-[family-name:var(--font-outfit)] text-[10px] uppercase
                         tracking-[0.35em] text-[var(--grey)] mb-8"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              01.02
            </p>
            <div className="w-full mb-10 opacity-90" style={{ height: "220px" }}>
              <LockingHingeSVG />
            </div>
            <h3
              className="font-[family-name:var(--font-cormorant)] font-light
                         text-[var(--white)] mb-4"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
              }}
            >
              Locking Hinge
            </h3>
            <p
              className="font-[family-name:var(--font-outfit)] text-sm
                         text-[var(--grey)] leading-relaxed mb-8"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              All hinges feature a positive locking mechanism that holds the
              deployed panel rigid in orbit.
            </p>
            <div>
              <SpecRow text="Multiple mounting configurations available" />
              <SpecRow text="Positive locking mechanism on all hinge variants" />
              <SpecRow text="Configurable locking angle per mission requirement" />
              <SpecRow text="High deployed stiffness" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
