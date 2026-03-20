import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "Legal Notice — Soltrac",
  description: "Legal notice and company information for Soltrac GmbH, Berlin.",
  robots: { index: false, follow: false },
};

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="py-8 border-b border-[var(--border)]">
      <p
        className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.35em] mb-4"
        style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
      >
        {label}
      </p>
      <div
        className="font-[family-name:var(--font-outfit)] text-sm text-[var(--grey)] leading-[1.9] space-y-1"
        style={{ fontFamily: "var(--font-outfit)" }}
      >
        {children}
      </div>
    </div>
  );
}

export default function LegalNoticePage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-36 pb-24">
        <div className="max-w-2xl mx-auto px-6 md:px-8">

          {/* Page header */}
          <p
            className="font-[family-name:var(--font-outfit)] text-xs uppercase tracking-[0.45em] mb-8"
            style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
          >
            Legal
          </p>
          <h1
            className="font-[family-name:var(--font-cormorant)] font-light text-[var(--white)] leading-tight mb-16"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
            }}
          >
            Legal Notice
          </h1>

          {/* Facility */}
          <Section label="To Visit Our Facility">
            <p className="text-[var(--white)] font-medium">EINS — Innovationsplattform</p>
            <p>Ernst-Reuter-Platz 1</p>
            <p>10587 Berlin, Germany</p>
          </Section>

          {/* Registered address */}
          <Section label="Registered Address">
            <p className="text-[var(--white)] font-medium">Soltrac GmbH</p>
            <p>Berlin</p>
            <p>c/o Johann Kötter, Wulffstraße 6</p>
            <p>12165 Berlin, Germany</p>
          </Section>

          {/* Contact */}
          <Section label="Contact">
            <p>
              <span className="text-[var(--white)]">Phone</span>
              &ensp;+49 176 301 90 390, +49 155 614 55 178
            </p>
            <p>
              <span className="text-[var(--white)]">Email</span>
              &ensp;
              <a
                href="mailto:info@soltrac-space.com"
                className="hover:text-[var(--white)] transition-colors duration-200"
              >
                info@soltrac-space.com
              </a>
            </p>
            <p>
              <span className="text-[var(--white)]">Website</span>
              &ensp;www.soltrac-space.com
            </p>
          </Section>

          {/* Managing directors */}
          <Section label="Managing Directors Authorised to Represent the Company">
            <p>Paul Kötter, Johann Kötter</p>
          </Section>

          {/* Commercial register */}
          <Section label="Commercial Register Number">
            <p>HRB 271471 B</p>
          </Section>

          {/* VAT */}
          <Section label="VAT Identification Number">
            <p>DE452925698</p>
          </Section>

          {/* Register court */}
          <Section label="Register Court">
            <p>Local Court of Charlottenburg</p>
            <p>Amtsgerichtsplatz 1</p>
            <p>14057 Berlin, Germany</p>
          </Section>

          {/* Back link */}
          <div className="pt-12">
            <Link
              href="/"
              className="font-[family-name:var(--font-outfit)] text-xs uppercase tracking-[0.25em] text-[var(--grey)] hover:text-[var(--white)] transition-colors duration-200"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              ← Back to Soltrac
            </Link>
          </div>

        </div>
      </main>
    </>
  );
}
