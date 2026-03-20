"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const ease = [0.25, 0.46, 0.45, 0.94] as const;
const GOLD  = "#c9a84c";

const container = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.06 } },
};
const item = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease } },
};

// ── Shared input style ─────────────────────────────────────────────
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

// ── Contact card ──────────────────────────────────────────────────
function ContactCard() {
  return (
    <div className="border transition-all duration-500 group"
      style={{ borderColor: "var(--border)", background: "rgba(255,255,255,0.01)" }}>
      {/* Portrait photo — same crop/mask treatment as André's card */}
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: "420 / 340" }}>
        <Image
          src="/johann-koetter.png"
          alt="Johann Koetter — Co-founder & Managing Director"
          fill
          className="object-cover object-top"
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
      <div className="px-7 py-5" style={{ borderTop: "1px solid var(--border)" }}>
        <p className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.35em] mb-2"
          style={{ fontFamily: "var(--font-outfit)", color: GOLD }}>
          Co-founder &amp; Managing Director
        </p>
        <p className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--white)]"
          style={{ fontFamily: "var(--font-cormorant)" }}>
          Johann Koetter
        </p>
      </div>
    </div>
  );
}

// ── Application form ──────────────────────────────────────────────
const POSITIONS = [
  "Mechanical Engineering",
  "Electrical Engineering",
  "Space Systems Engineering",
  "Production & Manufacturing",
  "Business Development",
  "Other",
];

function ApplicationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [cvFile, setCvFile] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const body = [
      `First name: ${fd.get("firstName")}`,
      `Last name: ${fd.get("lastName")}`,
      `Interested in: ${fd.get("position")}`,
      `LinkedIn: ${fd.get("linkedin")}`,
      `CV attached: ${cvFile ? cvFile.name : "See attached"}`,
      ``,
      `Why I want to join Soltrac:`,
      fd.get("motivation"),
    ].join("\n");
    window.location.href =
      `mailto:johann.koetter@soltrac-space.com` +
      `?subject=${encodeURIComponent("Application — " + (fd.get("firstName") + " " + fd.get("lastName")))}` +
      `&body=${encodeURIComponent(body as string)}`;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-4 py-16">
        <p className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.35em]"
          style={{ color: GOLD }}>Application sent</p>
        <p className="font-[family-name:var(--font-cormorant)] text-3xl font-light text-[var(--white)]"
          style={{ fontFamily: "var(--font-cormorant)" }}>
          Thank you. We&rsquo;ll review your application shortly.
        </p>
        <p className="font-[family-name:var(--font-outfit)] text-sm text-[var(--grey)]"
          style={{ fontFamily: "var(--font-outfit)" }}>
          Please attach your CV to the email that opened in your mail client.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">

      {/* Name */}
      <div className="grid grid-cols-2 gap-x-12 gap-y-6">
        <input name="firstName" required placeholder="First name"
          className={inputClass} style={{ fontFamily: "var(--font-outfit)" }}/>
        <input name="lastName"  required placeholder="Last name"
          className={inputClass} style={{ fontFamily: "var(--font-outfit)" }}/>
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: "var(--border)" }}/>

      {/* Position */}
      <div>
        <span className={sectionLabelClass} style={{ color: GOLD, fontFamily: "var(--font-outfit)" }}>
          Interested In
        </span>
        <div className="relative">
          <select name="position" required className={selectClass}
            style={{ fontFamily: "var(--font-outfit)" }}>
            <option value="" disabled>Select an area</option>
            {POSITIONS.map(p => <option key={p}>{p}</option>)}
          </select>
          <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[var(--grey)]">↓</span>
        </div>
      </div>

      {/* CV upload */}
      <div>
        <span className={sectionLabelClass} style={{ color: GOLD, fontFamily: "var(--font-outfit)" }}>
          CV / Résumé
        </span>
        <label className="flex items-center gap-4 cursor-pointer group">
          <span
            className="font-[family-name:var(--font-outfit)] text-sm uppercase tracking-[0.2em] px-6 py-2
                       border border-[var(--border)] text-[var(--grey)] group-hover:border-[rgba(201,168,76,0.5)]
                       group-hover:text-[var(--white)] transition-all duration-200"
            style={{ fontFamily: "var(--font-outfit)" }}>
            {cvFile ? "Change file" : "Choose file"}
          </span>
          <span className="font-[family-name:var(--font-outfit)] text-sm text-[var(--grey)]"
            style={{ fontFamily: "var(--font-outfit)" }}>
            {cvFile ? cvFile.name : "No file chosen — PDF or Word"}
          </span>
          <input type="file" name="cv" accept=".pdf,.doc,.docx"
            className="sr-only"
            onChange={e => setCvFile(e.target.files?.[0] ?? null)}/>
        </label>
        <p className="font-[family-name:var(--font-outfit)] text-[10px] text-[var(--grey)] mt-3 opacity-60"
          style={{ fontFamily: "var(--font-outfit)" }}>
          Your CV will be attached when you send the email that opens on submit.
        </p>
      </div>

      {/* LinkedIn */}
      <div>
        <span className={sectionLabelClass} style={{ color: GOLD, fontFamily: "var(--font-outfit)" }}>
          LinkedIn Profile URL
        </span>
        <input name="linkedin" type="url" placeholder="https://linkedin.com/in/your-profile"
          className={inputClass} style={{ fontFamily: "var(--font-outfit)" }}/>
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: "var(--border)" }}/>

      {/* Motivation */}
      <div>
        <span className={sectionLabelClass} style={{ color: GOLD, fontFamily: "var(--font-outfit)" }}>
          Why are you applying to join our team?
        </span>
        <textarea name="motivation" required rows={5}
          placeholder="Tell us who you are, what you have built, and why Soltrac."
          className={
            "w-full bg-transparent border-b border-[var(--border)] text-[var(--white)] " +
            "font-[family-name:var(--font-outfit)] text-sm py-3 outline-none resize-none " +
            "placeholder:text-[var(--grey)] focus:border-[rgba(201,168,76,0.6)] transition-colors duration-200"
          }
          style={{ fontFamily: "var(--font-outfit)" }}/>
      </div>

      {/* Submit */}
      <div>
        <button type="submit"
          className="inline-flex font-[family-name:var(--font-outfit)] text-sm uppercase
                     tracking-[0.2em] px-10 py-4 rounded-full border border-[var(--white)]/60
                     text-[var(--white)] font-medium hover:border-[var(--white)]
                     hover:bg-[var(--white)]/5 transition-all duration-300"
          style={{ fontFamily: "var(--font-outfit)" }}>
          Send Application
        </button>
      </div>

    </form>
  );
}

// ── Main export ───────────────────────────────────────────────────
export default function ApplyPage() {
  return (
    <section className="min-h-screen flex items-center">
      <div className="w-full max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">

          {/* ── LEFT — hero + contact card ── */}
          <motion.div
            variants={container} initial="hidden" animate="visible"
            className="flex flex-col justify-center px-8 md:px-[max(48px,6vw)]
                       pt-32 pb-16 md:py-32
                       border-b md:border-b-0 md:border-r border-[var(--border)]">

            <motion.h1 variants={item}
              className="font-[family-name:var(--font-cormorant)] font-light leading-[1.08] mb-10"
              style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(2.2rem, 4vw, 3.5rem)" }}>
              <span className="block text-[var(--white)]">Fill out this form</span>
              <span className="block text-[var(--white)]">to apply and get in touch</span>
              <span className="block" style={{ color: GOLD }}>with Johann.</span>
            </motion.h1>

            <motion.div variants={item} className="max-w-sm">
              <ContactCard />
            </motion.div>
          </motion.div>

          {/* ── RIGHT — form ── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, ease, delay: 0.15 }}
            className="relative flex flex-col justify-center px-8 md:px-[max(48px,6vw)]
                       pt-16 pb-24 md:py-32">
            {/* Soft background */}
            <div className="absolute inset-0 pointer-events-none"
              style={{
                background: "rgba(255,255,255,0.028)",
                maskImage:
                  "radial-gradient(ellipse 88% 78% at 52% 50%, black 30%, rgba(0,0,0,0.6) 58%, transparent 82%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 88% 78% at 52% 50%, black 30%, rgba(0,0,0,0.6) 58%, transparent 82%)",
              }}/>
            <div className="relative">
              <ApplicationForm />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
