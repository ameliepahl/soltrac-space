"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ease = [0.25, 0.46, 0.45, 0.94] as const;

export default function ContactLocation() {
  const leftRef  = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const leftInView  = useInView(leftRef,  { once: true, margin: "-10% 0px" });
  const rightInView = useInView(rightRef, { once: true, margin: "-10% 0px" });

  return (
    <section id="contact-location" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-[max(48px,8vw)]">

        {/* Two-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border border-[var(--border)]">

          {/* ── LEFT — Facility address ── */}
          <motion.div
            ref={leftRef}
            initial={{ opacity: 0, x: -30 }}
            animate={leftInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease }}
            className="p-10 md:p-14 border-b md:border-b-0 md:border-r border-[var(--border)]"
          >
            <p
              className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.45em] mb-5"
              style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
            >
              Our Facility
            </p>
            <h2
              className="font-[family-name:var(--font-cormorant)] font-light text-[var(--white)] leading-[1.05] mb-8"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(2rem, 4vw, 3rem)",
              }}
            >
              Visit us in Berlin.
            </h2>

            {/* Address */}
            <div
              className="font-[family-name:var(--font-outfit)] text-sm text-[var(--grey)] leading-[2] mb-10"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              <p className="text-[var(--white)] font-medium mb-1">
                EINS — Innovationsplattform
              </p>
              <p>Ernst-Reuter-Platz 1</p>
              <p>10587 Berlin</p>
              <p>Germany</p>
            </div>

            {/* Map placeholder */}
            <div
              className="relative overflow-hidden"
              style={{
                height: 220,
                border: "1px solid var(--border)",
                background: "rgba(255,255,255,0.02)",
              }}
            >
              {/* Grid lines */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(201,168,76,0.06) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(201,168,76,0.06) 1px, transparent 1px)
                  `,
                  backgroundSize: "40px 40px",
                }}
              />

              {/* Location pin — center */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="relative flex items-center justify-center">
                  {/* Outer rings */}
                  <div
                    className="absolute rounded-full"
                    style={{
                      width: 48,
                      height: 48,
                      border: "1px solid rgba(201,168,76,0.2)",
                    }}
                  />
                  <div
                    className="absolute rounded-full"
                    style={{
                      width: 28,
                      height: 28,
                      border: "1px solid rgba(201,168,76,0.1)",
                    }}
                  />
                  {/* Dot */}
                  <div
                    className="rounded-full"
                    style={{ width: 12, height: 12, background: "#c9a84c" }}
                  />
                </div>
                <p
                  className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.3em]"
                  style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
                >
                  Ernst-Reuter-Platz · Berlin
                </p>
              </div>
            </div>
          </motion.div>

          {/* ── RIGHT — Direct contact ── */}
          <motion.div
            ref={rightRef}
            initial={{ opacity: 0, x: 30 }}
            animate={rightInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
            className="p-10 md:p-14"
          >
            <p
              className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.45em] mb-5"
              style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
            >
              Contact
            </p>
            <h2
              className="font-[family-name:var(--font-cormorant)] font-light text-[var(--white)] leading-[1.05] mb-12"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(2rem, 4vw, 3rem)",
              }}
            >
              Get in touch directly.
            </h2>

            {/* Contact rows */}
            <div className="space-y-0 mb-14">
              {[
                {
                  label: "General Enquiries",
                  value: "info@soltrac-space.com",
                  href: "mailto:info@soltrac-space.com",
                },
                {
                  label: "Sales & Orders",
                  value: "Andre.radloff@soltrac-space.com",
                  href: "mailto:Andre.radloff@soltrac-space.com",
                },
                {
                  label: "Follow Us",
                  value: "LinkedIn — Soltrac",
                  href: "https://www.linkedin.com/company/soltrac/",
                  external: true,
                },
              ].map(({ label, value, href, external }) => (
                <div
                  key={label}
                  className="py-5 border-b border-[var(--border)]"
                >
                  <p
                    className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.35em] mb-2 text-[var(--grey)]"
                    style={{ fontFamily: "var(--font-outfit)" }}
                  >
                    {label}
                  </p>
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="font-[family-name:var(--font-outfit)] text-[13px] text-[var(--grey)] tracking-[0.02em] hover:text-[#c9a84c] transition-colors duration-300"
                    style={{ fontFamily: "var(--font-outfit)" }}
                  >
                    {value}
                  </a>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="/get-in-touch"
              className="inline-flex font-[family-name:var(--font-outfit)] text-sm uppercase tracking-[0.2em] px-10 py-4 rounded-full border border-[var(--white)]/60 text-[var(--white)] font-medium hover:border-[var(--white)] hover:bg-[var(--white)]/5 transition-all duration-300"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Send a Message
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
