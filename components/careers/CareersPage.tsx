"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

const ease = [0.25, 0.46, 0.45, 0.94] as const;
const GOLD = "#c9a84c";
const APPLY_HREF = "/careers/apply";

// ── Motion variants ───────────────────────────────────────────────
const heroContainer = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.08 } },
};
const heroItem = {
  hidden:  { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease } },
};

// ── Ghost pill button ──────────────────────────────────────────────
function GhostButton({ href, children, external }: {
  href: string; children: React.ReactNode; external?: boolean;
}) {
  const props = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a href={href} {...props}
      className="inline-flex font-[family-name:var(--font-outfit)] text-sm uppercase tracking-[0.2em]
                 px-10 py-4 rounded-full border border-[var(--white)]/60 text-[var(--white)] font-medium
                 hover:border-[var(--white)] hover:bg-[var(--white)]/5 transition-all duration-300"
      style={{ fontFamily: "var(--font-outfit)" }}>
      {children}
    </a>
  );
}

// ── Section label ─────────────────────────────────────────────────
function SectionLabel({ text }: { text: string }) {
  const ref    = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <motion.p ref={ref}
      initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease }}
      className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.45em] mb-8"
      style={{ fontFamily: "var(--font-outfit)", color: GOLD }}>
      {text}
    </motion.p>
  );
}

// ── Why Soltrac feature card ───────────────────────────────────────
function WhyCard({ num, title, body, delay, fromLeft }: {
  num: string; title: string; body: string; delay: number; fromLeft: boolean;
}) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, x: fromLeft ? -28 : 28 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease, delay }}
      className="group relative p-8 border-b border-r border-[var(--border)] overflow-hidden
                 transition-colors duration-300 hover:bg-[rgba(201,168,76,0.02)]">
      <div className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(to right, ${GOLD}, transparent)` }}/>
      <p className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.35em] mb-4"
        style={{ fontFamily: "var(--font-outfit)", color: GOLD }}>{num}</p>
      <p className="font-[family-name:var(--font-cormorant)] text-xl font-light text-[var(--white)] mb-3"
        style={{ fontFamily: "var(--font-cormorant)" }}>{title}</p>
      <p className="font-[family-name:var(--font-outfit)] text-sm text-[var(--grey)] leading-relaxed"
        style={{ fontFamily: "var(--font-outfit)" }}>{body}</p>
    </motion.div>
  );
}

const WHY_CARDS = [
  { num: "01", title: "Real flight heritage",
    body: "Our arrays have flown. Curium One — launched on the inaugural Ariane 6 flight in July 2024 — carried solar panels designed and built by our team. Your work goes to orbit." },
  { num: "02", title: "Small team, wide ownership",
    body: "We are a compact team based in Berlin. There is no large bureaucracy between you and the hardware. You will touch the product end to end — from design through to test and delivery." },
  { num: "03", title: "The market is moving fast",
    body: "Commercial LEO is growing rapidly. Legacy suppliers cannot move at the pace the market demands. We are building the infrastructure to fill that gap — and we are early." },
  { num: "04", title: "Berlin — Europe's space hub",
    body: "We are based at EINS Innovationsplattform, Ernst-Reuter-Platz, Berlin — at the centre of Europe's growing new space ecosystem. Close to customers, partners, and talent." },
  { num: "05", title: "Vertical integration",
    body: "We design, manufacture, and test in-house. Joints, hinges, hold-down mechanisms, panels — all built by our team. You will learn across the full stack of space hardware production." },
  { num: "06", title: "Competitive pricing changes the game",
    body: "Delivering space-grade arrays at up to 75% less than legacy suppliers is not a marketing claim — it is the result of engineering decisions. You will be part of making that possible." },
];

const AREA_ROWS = [
  { area: "Mechanical Engineering",     tag: "Hardware" },
  { area: "Electrical Engineering",     tag: "Hardware" },
  { area: "Space Systems Engineering",  tag: "Systems" },
  { area: "Production & Manufacturing", tag: "Operations" },
  { area: "Business Development",       tag: "Commercial" },
];

// ── Main export ───────────────────────────────────────────────────
export default function CareersPage() {

  // Section refs
  const openRef      = useRef<HTMLElement>(null);
  const openInView   = useInView(openRef,   { once: true, margin: "-10% 0px" });
  const whyRef       = useRef<HTMLElement>(null);
  const whyInView    = useInView(whyRef,    { once: true, margin: "-10% 0px" });
  const applyRef     = useRef<HTMLElement>(null);
  const applyInView  = useInView(applyRef,  { once: true, margin: "-10% 0px" });
  const locRef       = useRef<HTMLElement>(null);
  const locInView    = useInView(locRef,    { once: true, margin: "-10% 0px" });

  return (
    <>
      {/* ── HERO ────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden
                          px-6 md:px-[max(64px,calc((100vw-80rem)/2+4rem))] pb-20 md:pb-28">

        {/* Background grid */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(201,168,76,0.045) 1px, transparent 1px), " +
              "linear-gradient(90deg, rgba(201,168,76,0.045) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:       "radial-gradient(ellipse 80% 70% at 50% 40%, black 20%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, black 20%, transparent 75%)",
          }}/>

        {/* Top-center glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            width: "70vw", height: "55vh",
            background: `radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.13) 0%, transparent 65%)`,
          }}/>

        {/* Content */}
        <motion.div variants={heroContainer} initial="hidden" animate="visible" className="relative max-w-3xl">
          <motion.p variants={heroItem}
            className="font-[family-name:var(--font-outfit)] text-xs uppercase tracking-[0.45em] mb-8"
            style={{ fontFamily: "var(--font-outfit)", color: GOLD }}>
            Careers at Soltrac
          </motion.p>

          <h1 className="font-[family-name:var(--font-cormorant)] font-light leading-[1.02] mb-8"
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(3rem, 8vw, 7rem)" }}>
            {["Build the power", "systems of the"].map(line => (
              <motion.span key={line} variants={heroItem} className="block text-[var(--white)]">{line}</motion.span>
            ))}
            <motion.span variants={heroItem} className="block" style={{ color: GOLD }}>
              new space age.
            </motion.span>
          </h1>

          <motion.p variants={heroItem}
            className="font-[family-name:var(--font-outfit)] text-base text-[var(--grey)] leading-relaxed"
            style={{ fontFamily: "var(--font-outfit)", maxWidth: 520 }}>
            We are a small, focused team in Berlin building solar arrays for the next generation of commercial satellites. When we hire, we hire people who want to own problems — not fill roles.
          </motion.p>
        </motion.div>
      </section>

      {/* ── NO OPEN POSITIONS ───────────────────────────────────── */}
      <section ref={openRef}
        className="border-t border-b border-[var(--border)] relative overflow-hidden">
        {/* Left glow */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 45% 80% at -5% 50%, rgba(201,168,76,0.07) 0%, transparent 65%)" }}/>

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-0
                        px-6 md:px-[max(48px,8vw)] py-16 md:py-20">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -28 }} animate={openInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease }}
            className="pr-0 md:pr-16 md:border-r border-[var(--border)] pb-10 md:pb-0">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2 h-2 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }}/>
              <span className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.35em] text-[var(--grey)]"
                style={{ fontFamily: "var(--font-outfit)" }}>Open positions</span>
            </div>
            <h2 className="font-[family-name:var(--font-cormorant)] font-light text-[var(--white)] leading-tight mb-5"
              style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(1.9rem, 4vw, 3rem)" }}>
              No open positions<br/>at the moment.
            </h2>
            <p className="font-[family-name:var(--font-outfit)] text-sm text-[var(--grey)] leading-relaxed"
              style={{ fontFamily: "var(--font-outfit)", maxWidth: 420 }}>
              We are not actively hiring right now — but we are always interested in hearing from exceptional people. If you believe you belong here, send us a spontaneous application.
            </p>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 28 }} animate={openInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
            className="md:pl-16 flex flex-col justify-center gap-6">
            {/* Status pill */}
            <div className="inline-flex items-center gap-3 self-start px-4 py-2 border border-[var(--border)]">
              <span className="w-2 h-2 rounded-full" style={{ background: "rgba(255,255,255,0.18)" }}/>
              <span className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.3em] text-[var(--grey)]"
                style={{ fontFamily: "var(--font-outfit)" }}>
                0 open positions — Berlin
              </span>
            </div>
            <div>
              <GhostButton href={APPLY_HREF}>Send a Spontaneous Application</GhostButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── WHY SOLTRAC ─────────────────────────────────────────── */}
      <section ref={whyRef} className="py-20 md:py-28">
        <div className="px-6 md:px-[max(48px,8vw)]">
          <SectionLabel text="Why Soltrac"/>
          <motion.div
            initial={{ opacity: 0, y: 22 }} animate={whyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease }}
            className="mb-14">
            <h2 className="font-[family-name:var(--font-cormorant)] font-light text-[var(--white)] leading-tight"
              style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(2rem, 5vw, 4rem)" }}>
              A small team.<br/>
              A real product.<br/>
              <span style={{ color: GOLD }}>In orbit.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[var(--border)]">
            {WHY_CARDS.map((card, i) => (
              <WhyCard key={card.num} {...card}
                delay={[0, 0.06, 0.12, 0.06, 0.12, 0.18][i]}
                fromLeft={i % 3 === 0}/>
            ))}
          </div>
        </div>
      </section>

      {/* ── SPONTANEOUS APPLICATION ─────────────────────────────── */}
      <section ref={applyRef}
        className="py-20 md:py-28 border-t border-[var(--border)]"
        style={{ background: "var(--surface)" }}>
        <div className="px-6 md:px-[max(48px,8vw)] grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -28 }} animate={applyInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease }}>
            <SectionLabel text="Spontaneous Application"/>
            <h2 className="font-[family-name:var(--font-cormorant)] font-light leading-tight mb-6"
              style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(2rem, 4vw, 3.4rem)" }}>
              <span className="block text-[var(--white)]">Not seeing a role?</span>
              <span style={{ color: GOLD }}>Apply anyway.</span>
            </h2>
            <p className="font-[family-name:var(--font-outfit)] text-sm text-[var(--grey)] leading-relaxed mb-10"
              style={{ fontFamily: "var(--font-outfit)", maxWidth: 420 }}>
              We are always interested in hearing from people with deep expertise in the areas that matter to us. Tell us who you are, what you have built, and why Soltrac.
            </p>
            <GhostButton href={APPLY_HREF}>Send Application</GhostButton>
          </motion.div>

          {/* Right — area list */}
          <motion.div
            initial={{ opacity: 0, x: 28 }} animate={applyInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease, delay: 0.1 }}>
            <div className="border border-[var(--border)]">
              {AREA_ROWS.map((row, i) => (
                <div key={row.area}
                  className="group flex items-center justify-between px-6 py-4 border-b border-[var(--border)]
                             last:border-b-0 transition-colors duration-200 hover:bg-[rgba(201,168,76,0.03)]">
                  <span className="font-[family-name:var(--font-cormorant)] text-[15px] font-light text-[var(--white)]"
                    style={{ fontFamily: "var(--font-cormorant)" }}>{row.area}</span>
                  <span className="font-[family-name:var(--font-outfit)] text-[9px] uppercase tracking-[0.25em] px-2 py-1 border border-[var(--border)] text-[var(--grey)]"
                    style={{ fontFamily: "var(--font-outfit)" }}>{row.tag}</span>
                </div>
              ))}
            </div>
            <p className="font-[family-name:var(--font-outfit)] text-[11px] text-[var(--grey)] leading-relaxed mt-5"
              style={{ fontFamily: "var(--font-outfit)" }}>
              These are the areas where we typically hire. Not on the list? Apply regardless — we are open to being surprised.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── LOCATION STRIP ──────────────────────────────────────── */}
      <section ref={locRef}
        className="border-t border-b border-[var(--border)]">
        <div className="grid grid-cols-1 md:grid-cols-3">

          {/* Col 1 — Location */}
          <motion.div
            initial={{ opacity: 0, x: -28 }} animate={locInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease }}
            className="px-8 py-10 border-b md:border-b-0 md:border-r border-[var(--border)]">
            <p className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.35em] mb-4"
              style={{ fontFamily: "var(--font-outfit)", color: GOLD }}>Location</p>
            <p className="font-[family-name:var(--font-cormorant)] text-xl font-light text-[var(--white)] mb-3"
              style={{ fontFamily: "var(--font-cormorant)" }}>Berlin, Germany</p>
            <p className="font-[family-name:var(--font-outfit)] text-xs text-[var(--grey)] leading-loose"
              style={{ fontFamily: "var(--font-outfit)" }}>
              EINS Innovationsplattform<br/>
              Ernst-Reuter-Platz 1<br/>
              10587 Berlin
            </p>
          </motion.div>

          {/* Col 2 — Working language */}
          <motion.div
            initial={{ opacity: 0, y: 22 }} animate={locInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease, delay: 0.08 }}
            className="px-8 py-10 border-b md:border-b-0 md:border-r border-[var(--border)]">
            <p className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.35em] mb-4"
              style={{ fontFamily: "var(--font-outfit)", color: GOLD }}>Working Language</p>
            <p className="font-[family-name:var(--font-cormorant)] text-xl font-light text-[var(--white)] mb-3"
              style={{ fontFamily: "var(--font-cormorant)" }}>English</p>
            <p className="font-[family-name:var(--font-outfit)] text-xs text-[var(--grey)] leading-relaxed"
              style={{ fontFamily: "var(--font-outfit)" }}>
              Our working language is English. German is helpful but not required for most roles.
            </p>
          </motion.div>

          {/* Col 3 — Contact for applications */}
          <motion.div
            initial={{ opacity: 0, x: 28 }} animate={locInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease, delay: 0.16 }}
            className="px-8 py-10">
            <p className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.35em] mb-4"
              style={{ fontFamily: "var(--font-outfit)", color: GOLD }}>Contact for Applications</p>
            <p className="font-[family-name:var(--font-cormorant)] text-xl font-light text-[var(--white)] mb-3"
              style={{ fontFamily: "var(--font-cormorant)" }}>Johann Koetter</p>
            <p className="font-[family-name:var(--font-outfit)] text-xs text-[var(--grey)] leading-relaxed mb-6"
              style={{ fontFamily: "var(--font-outfit)" }}>
              Apply via our application form. No recruiters, no applicant tracking systems.
            </p>
            <GhostButton href={APPLY_HREF}>Apply Now</GhostButton>
          </motion.div>
        </div>
      </section>

      {/* ── CTA BAND ────────────────────────────────────────────── */}
      <section className="border-t border-[var(--border)]">
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 55% 90% at -5% 50%, rgba(201,168,76,0.08) 0%, transparent 65%)" }}/>
          <div className="relative px-6 md:px-[max(48px,8vw)] py-20 md:py-24
                          flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
            <div className="max-w-xl">
              <h2 className="font-[family-name:var(--font-cormorant)] font-light text-[var(--white)] leading-tight mb-4"
                style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(1.9rem, 4vw, 3.2rem)" }}>
                Follow us for updates.
              </h2>
              <p className="font-[family-name:var(--font-outfit)] text-sm text-[var(--grey)] leading-relaxed"
                style={{ fontFamily: "var(--font-outfit)" }}>
                When positions open, we announce them on LinkedIn first. Follow Soltrac to be notified as soon as we start hiring.
              </p>
            </div>
            <div className="flex flex-col gap-4 shrink-0">
              <a href="https://www.linkedin.com/company/soltrac/" target="_blank" rel="noopener noreferrer"
                className="inline-flex font-[family-name:var(--font-outfit)] text-sm uppercase tracking-[0.2em]
                           px-10 py-4 rounded-full border border-[var(--white)]/60 text-[var(--white)] font-medium
                           hover:border-[var(--white)] hover:bg-[var(--white)]/5 transition-all duration-300"
                style={{ fontFamily: "var(--font-outfit)" }}>
                Follow on LinkedIn
              </a>
              <GhostButton href={APPLY_HREF}>Send Application</GhostButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
