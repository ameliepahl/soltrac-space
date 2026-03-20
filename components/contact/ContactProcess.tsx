"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ease = [0.25, 0.46, 0.45, 0.94] as const;

const steps = [
  {
    label: "01 — Configuration",
    title: "Define your requirements",
    items: [
      "Send us your electrical requirements, maximum size, and desired array configuration",
      "Receive a quote tailored to your mission",
      "Agree on proposal contents",
    ],
  },
  {
    label: "02 — Iterate Together",
    title: "Finalise the interface",
    items: [
      "Receive the Soltrac interface CAD model",
      "Finalise the electrical interface",
      "Approve all interfaces before production begins",
    ],
  },
  {
    label: "03 — Manufacturing",
    title: "Built to schedule",
    items: [
      "Production within the agreed time frame",
      "Full solar array testing at our Berlin facility",
      "Individual test report issued before shipment",
    ],
  },
  {
    label: "04 — Easy Integration",
    title: "Ready for launch",
    items: [
      "Receive your solar array",
      "Integrate with your satellite bus",
      "Engineering support available throughout",
    ],
  },
];

function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease, delay: index * 0.08 }}
      className="group relative border border-[var(--border)] p-8 overflow-hidden
                 transition-colors duration-300 hover:bg-[rgba(200,144,16,0.03)]"
    >
      {/* Top gold gradient line — fades in on hover */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: "linear-gradient(to right, #c9a84c, transparent)",
        }}
      />

      {/* Step label */}
      <p
        className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.18em] mb-5 whitespace-nowrap"
        style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
      >
        {step.label}
      </p>

      {/* Title — fixed height so list items align across all cards */}
      <h3
        className="font-[family-name:var(--font-cormorant)] text-2xl font-light text-[var(--white)] mb-6 leading-snug"
        style={{ fontFamily: "var(--font-cormorant)", minHeight: "3.8rem", display: "flex", alignItems: "flex-start" }}
      >
        {step.title}
      </h3>

      {/* Items */}
      <div className="space-y-0">
        {step.items.map((item) => (
          <div
            key={item}
            className="flex items-start gap-4 py-[9px] border-b border-[var(--border)]"
          >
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
              {item}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function ContactProcess() {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-10% 0px" });

  return (
    <section id="contact-process" className="py-24 md:py-32 bg-[var(--surface)]">
      <div className="max-w-7xl mx-auto px-6 md:px-[max(48px,8vw)]">

        {/* Section header */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 22 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease }}
          className="mb-16"
        >
          <p
            className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.45em] mb-5"
            style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
          >
            How It Works
          </p>
          <h2
            className="font-[family-name:var(--font-cormorant)] font-light text-[var(--white)] leading-[1.05] mb-6"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
            }}
          >
            From enquiry to orbit.
          </h2>
          <p
            className="font-[family-name:var(--font-outfit)] text-base text-[var(--grey)] leading-relaxed"
            style={{ fontFamily: "var(--font-outfit)", maxWidth: 520 }}
          >
            A simple four-step process designed to move fast. We handle the complexity
            so your program stays on schedule.
          </p>
        </motion.div>

        {/* Four-step grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 border border-[var(--border)]">
          {steps.map((step, i) => (
            <div
              key={step.label}
              className={i < steps.length - 1 ? "border-b xl:border-b-0 xl:border-r border-[var(--border)]" : ""}
            >
              <StepCard step={step} index={i} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
