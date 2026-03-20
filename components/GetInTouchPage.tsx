"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

const ease = [0.25, 0.46, 0.45, 0.94] as const;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.06 } },
};
const item = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease } },
};

// ── Shared input style ────────────────────────────────────────────
const inputClass =
  "w-full bg-transparent border-b border-[var(--border)] text-[var(--white)] " +
  "font-[family-name:var(--font-outfit)] text-sm py-3 outline-none " +
  "placeholder:text-[var(--grey)] focus:border-[rgba(201,168,76,0.6)] " +
  "transition-colors duration-200";

const selectClass =
  "w-full bg-[var(--surface)] border-b border-[var(--border)] text-[var(--grey)] " +
  "font-[family-name:var(--font-outfit)] text-sm py-3 outline-none " +
  "focus:border-[rgba(201,168,76,0.6)] transition-colors duration-200 " +
  "appearance-none cursor-pointer";

const sectionLabelClass =
  "font-[family-name:var(--font-outfit)] text-[10px] uppercase " +
  "tracking-[0.35em] mb-5 block";

// ── Portrait card (mirrored from ContactHero) ─────────────────────
function PortraitCard() {
  return (
    <div
      className="border transition-all duration-500 group"
      style={{ borderColor: "var(--border)", background: "rgba(255,255,255,0.01)" }}
    >
      {/* Portrait image */}
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: "420 / 340" }}>
        <Image
          src="/andre-radloff.png"
          alt="André Radloff — Business Development & Sales"
          fill
          className="object-cover object-center"
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 80% at 50% 50%, black 35%, transparent 85%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 80% at 50% 50%, black 35%, transparent 85%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 30%, rgba(201,168,76,0.06) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Metadata */}
      <div className="px-7 py-5" style={{ borderTop: "1px solid var(--border)" }}>
        <p
          className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.35em] mb-2"
          style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
        >
          Business Development &amp; Sales
        </p>
        <p
          className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--white)]"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          André Radloff
        </p>
      </div>
    </div>
  );
}

const ENQUIRY_TYPES = [
  { id: "request-quote",     label: "Request a Quote" },
  { id: "request-test-cell", label: "Request a Test Cell" },
  { id: "general-enquiry",   label: "General Enquiry" },
] as const;

// ── Contact form ──────────────────────────────────────────────────
const INTERESTS = [
  "Deployable solar arrays — 100W to 2000W",
  "Body-mounted CubeSat arrays",
  "Gallium Arsenide cells and strings",
  "Silicon cells and modules",
  "Other",
];

function ContactForm() {
  const [enquiryType, setEnquiryType] = useState<"request-quote" | "request-test-cell" | "general-enquiry">("request-quote");
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [otherText, setOtherText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const otherInputRef = useRef<HTMLInputElement>(null);

  const otherChecked = !!checked["Other"];

  useEffect(() => {
    if (otherChecked) {
      const t = setTimeout(() => otherInputRef.current?.focus(), 280);
      return () => clearTimeout(t);
    } else {
      setOtherText("");
    }
  }, [otherChecked]);

  const toggle = (label: string) =>
    setChecked((prev) => ({ ...prev, [label]: !prev[label] }));

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const interests = INTERESTS.filter((i) => checked[i])
      .map((i) => (i === "Other" && otherText ? `Other: ${otherText}` : i))
      .join(", ");
    const enquiryLabel =
      enquiryType === "request-quote"     ? "Request a Quote"     :
      enquiryType === "request-test-cell" ? "Request a Test Cell" :
                                            "General Enquiry";
    const body = [
      `Enquiry type: ${enquiryLabel}`,
      `Name: ${fd.get("firstName")} ${fd.get("lastName")}`,
      `Company: ${fd.get("company")}`,
      `Email: ${fd.get("email")}`,
      `Satellite class: ${fd.get("satelliteClass")}`,
      `Required power: ${fd.get("requiredPower")}`,
      `Interests: ${interests}`,
      `Message: ${fd.get("message")}`,
    ].join("\n");
    window.location.href = `mailto:Andre.radloff@soltrac-space.com?subject=Soltrac%20Enquiry&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-4 py-16">
        <p
          className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.35em]"
          style={{ color: "#c9a84c" }}
        >
          Message sent
        </p>
        <p
          className="font-[family-name:var(--font-cormorant)] text-3xl font-light text-[var(--white)]"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          Thank you. We&rsquo;ll be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">

      {/* Personal details */}
      <div className="grid grid-cols-2 gap-x-12 gap-y-6">
        <input name="firstName" required placeholder="First name"  className={inputClass} style={{ fontFamily: "var(--font-outfit)" }} />
        <input name="lastName"  required placeholder="Last name"   className={inputClass} style={{ fontFamily: "var(--font-outfit)" }} />
        <input name="company"   placeholder="Company"              className={inputClass} style={{ fontFamily: "var(--font-outfit)" }} />
        <input name="email" type="email" required placeholder="Email address" className={inputClass} style={{ fontFamily: "var(--font-outfit)" }} />
      </div>

      {/* Enquiry type */}
      <div>
        <span className={sectionLabelClass} style={{ color: "#c9a84c", fontFamily: "var(--font-outfit)" }}>
          Enquiry Type
        </span>
        <div className="grid grid-cols-3 gap-0 border border-[var(--border)]">
          {ENQUIRY_TYPES.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setEnquiryType(id)}
              className="relative px-6 py-3 text-left border-r border-[var(--border)] last:border-r-0 transition-colors duration-200"
              style={{ background: enquiryType === id ? "rgba(201,168,76,0.06)" : "transparent" }}
            >
              {enquiryType === id && (
                <div
                  className="absolute bottom-0 left-0 right-0 h-[2px]"
                  style={{ background: "linear-gradient(to right, #c9a84c, transparent)" }}
                />
              )}
              <span
                className="font-[family-name:var(--font-outfit)] text-sm transition-colors duration-200"
                style={{
                  fontFamily: "var(--font-outfit)",
                  color: enquiryType === id ? "#c9a84c" : "var(--grey)",
                }}
              >
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: "var(--border)" }} />

      {/* Mission requirements */}
      <div>
        <span className={sectionLabelClass} style={{ color: "#c9a84c", fontFamily: "var(--font-outfit)" }}>
          Mission Requirements
        </span>
        <div className="grid grid-cols-2 gap-x-12 gap-y-6">
          <div className="relative">
            <select name="satelliteClass" required className={selectClass} style={{ fontFamily: "var(--font-outfit)" }}>
              <option value="" disabled selected>Satellite class</option>
              <option>CubeSat — 1U to 6U</option>
              <option>CubeSat — 12U</option>
              <option>Mini satellite</option>
              <option>Small satellite</option>
              <option>Custom</option>
            </select>
            <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[var(--grey)]">↓</span>
          </div>
          <div className="relative">
            <select name="requiredPower" required className={selectClass} style={{ fontFamily: "var(--font-outfit)" }}>
              <option value="" disabled selected>Required power</option>
              <option>Under 100 Watts</option>
              <option>100 – 250 Watts</option>
              <option>250 – 500 Watts</option>
              <option>500 – 1000 Watts</option>
              <option>1000 – 2000 Watts</option>
              <option>Not yet defined</option>
            </select>
            <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[var(--grey)]">↓</span>
          </div>
        </div>
      </div>

      {/* Interests */}
      <div>
        <span className={sectionLabelClass} style={{ color: "#c9a84c", fontFamily: "var(--font-outfit)" }}>
          What Are You Interested In?
        </span>
        <div className="flex flex-col gap-4">
          {INTERESTS.map((label) => (
            <label
              key={label}
              className="flex items-start gap-3 cursor-pointer group/cb"
            >
              {/* Custom checkbox */}
              <span
                className="shrink-0 mt-0.5 w-4 h-4 border flex items-center justify-center transition-colors duration-200"
                style={{
                  borderColor: checked[label] ? "#c9a84c" : "var(--border)",
                  background:  checked[label] ? "rgba(201,168,76,0.12)" : "transparent",
                }}
                onClick={() => toggle(label)}
              >
                {checked[label] && (
                  <span style={{ width: 8, height: 8, background: "#c9a84c", display: "block" }} />
                )}
              </span>
              <span
                className="font-[family-name:var(--font-outfit)] text-sm text-[var(--grey)] group-hover/cb:text-[var(--white)] transition-colors duration-200 leading-relaxed"
                style={{ fontFamily: "var(--font-outfit)" }}
                onClick={() => toggle(label)}
              >
                {label}
              </span>
              {/* Inline "Other" text input */}
              {label === "Other" && (
                <div
                  className="overflow-hidden transition-all duration-[250ms] ease-out"
                  style={{
                    maxHeight: otherChecked ? "48px" : "0px",
                    opacity:   otherChecked ? 1 : 0,
                    flex: 1,
                  }}
                >
                  <input
                    ref={otherInputRef}
                    type="text"
                    value={otherText}
                    onChange={(e) => setOtherText(e.target.value)}
                    placeholder="Please specify…"
                    className={inputClass + " mt-0"}
                    style={{ fontFamily: "var(--font-outfit)" }}
                  />
                </div>
              )}
            </label>
          ))}
        </div>
      </div>

      {/* Message */}
      <textarea
        name="message"
        rows={4}
        placeholder="Describe your mission, timeline, or any specific requirements…"
        className={
          "w-full bg-transparent border-b border-[var(--border)] text-[var(--white)] " +
          "font-[family-name:var(--font-outfit)] text-sm py-3 outline-none resize-none " +
          "placeholder:text-[var(--grey)] focus:border-[rgba(201,168,76,0.6)] transition-colors duration-200"
        }
        style={{ fontFamily: "var(--font-outfit)" }}
      />

      {/* Submit */}
      <div>
        <button
          type="submit"
          className="inline-flex font-[family-name:var(--font-outfit)] text-sm uppercase
                     tracking-[0.2em] px-10 py-4 rounded-full border border-[var(--white)]/60
                     text-[var(--white)] font-medium hover:border-[var(--white)]
                     hover:bg-[var(--white)]/5 transition-all duration-300"
          style={{ fontFamily: "var(--font-outfit)" }}
        >
          Send Message
        </button>
      </div>

    </form>
  );
}

// ── Main export ───────────────────────────────────────────────────
export default function GetInTouchPage() {
  return (
    <section className="min-h-screen flex items-center">
      <div className="w-full max-w-[1600px] mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">

          {/* ── LEFT — hero + portrait card ── */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="flex flex-col justify-center px-8 md:px-[max(48px,6vw)]
                       pt-32 pb-16 md:py-32
                       border-b md:border-b-0 md:border-r border-[var(--border)]"
          >
            {/* Intro */}
            <motion.h1
              variants={item}
              className="font-[family-name:var(--font-cormorant)] font-light leading-[1.08] mb-10"
              style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(2.2rem, 4vw, 3.5rem)" }}
            >
              <span className="block text-[var(--white)]">Fill out this form</span>
              <span className="block text-[var(--white)]">to get in touch</span>
              <span className="block" style={{ color: "#c9a84c" }}>with André.</span>
            </motion.h1>

            {/* Portrait card */}
            <motion.div variants={item} className="max-w-sm">
              <PortraitCard />
            </motion.div>
          </motion.div>

          {/* ── RIGHT — form ── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, ease, delay: 0.15 }}
            className="relative flex flex-col justify-center px-8 md:px-[max(48px,6vw)]
                       pt-16 pb-24 md:py-32"
          >
            {/* Soft background that fades into site bg at edges */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "rgba(255,255,255,0.028)",
                maskImage:
                  "radial-gradient(ellipse 88% 78% at 52% 50%, black 30%, rgba(0,0,0,0.6) 58%, transparent 82%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 88% 78% at 52% 50%, black 30%, rgba(0,0,0,0.6) 58%, transparent 82%)",
              }}
            />
            <div className="relative">
              <ContactForm />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
