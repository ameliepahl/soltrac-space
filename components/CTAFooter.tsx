"use client";

import Link from "next/link";

export default function CTAFooter() {
  return (
    <footer
      id="contact"
      style={{
        background: "var(--bg)",
        borderTop: "1px solid rgba(255,255,255,0.07)",
        overflow: "hidden",
      }}
    >
      {/* ── ZONE 1 — Headline ───────────────────────────────────── */}
      <div
        style={{
          paddingTop: 64,
          textAlign: "center",
          paddingLeft: "1.5rem",
          paddingRight: "1.5rem",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            fontWeight: 400,
            color: "#ffffff",
            letterSpacing: "normal",
            margin: 0,
            lineHeight: 1.1,
          }}
        >
          Ready to Power Your Mission?
        </h2>

        <p
          style={{
            fontFamily: "var(--font-outfit), sans-serif",
            fontSize: 14,
            color: "rgba(255,255,255,0.45)",
            marginTop: 14,
            marginBottom: 0,
          }}
        >
          Talk to our engineers about your next satellite programme.
        </p>

        <div style={{ marginTop: 28 }}>
          <Link
            href="/get-in-touch"
            style={{
              display: "inline-block",
              fontFamily: "var(--font-outfit), sans-serif",
              fontSize: 12,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#ffffff",
              border: "1px solid rgba(255,255,255,0.35)",
              borderRadius: 999,
              padding: "14px 36px",
              background: "transparent",
              textDecoration: "none",
              transition: "border-color 0.2s ease, background 0.2s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "#ffffff";
              (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.06)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.35)";
              (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
            }}
          >
            Get in Touch
          </Link>
        </div>
      </div>

      {/* ── ZONE 2 — Legal / links ─────────────────────────────── */}
      <div
        style={{
          marginTop: 56,
          paddingBottom: 0,
          textAlign: "center",
          paddingLeft: "1.5rem",
          paddingRight: "1.5rem",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            alignItems: "center",
          }}
        >
          {/* Copyright */}
          <p
            style={{
              fontFamily: "var(--font-outfit), sans-serif",
              fontSize: 11,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.28)",
              margin: 0,
            }}
          >
            © 2025 Soltrac. All rights reserved.
          </p>

          {/* Links */}
          <p
            style={{
              fontFamily: "var(--font-outfit), sans-serif",
              fontSize: 11,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.28)",
              margin: 0,
            }}
          >
            <Link
              href="/legal-notice"
              style={{
                color: "rgba(255,255,255,0.28)",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.7)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.28)")
              }
            >
              Legal Notice
            </Link>
            <span style={{ margin: "0 10px", opacity: 0.4 }}>|</span>
            <a
              href="https://www.linkedin.com/company/soltrac/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "rgba(255,255,255,0.28)",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.7)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.28)")
              }
            >
              LinkedIn
            </a>
          </p>

          {/* Location */}
          <p
            style={{
              fontFamily: "var(--font-outfit), sans-serif",
              fontSize: 11,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.28)",
              margin: 0,
            }}
          >
            Berlin, Germany · Ernst-Reuter-Platz 1
          </p>
        </div>
      </div>

      {/* ── ZONE 3 — Giant SOLTRAC wordmark ────────────────────── */}
      <div
        style={{
          overflow: "hidden",
          lineHeight: 0.85,
          paddingBottom: 0,
          marginBottom: 0,
        }}
      >
        <span
          style={{
            display: "block",
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontWeight: 400,
            fontSize: "clamp(120px, 22vw, 340px)",
            color: "rgba(255,255,255,0.18)",
            textAlign: "center",
            letterSpacing: "-0.02em",
            lineHeight: 1,
            transform: "translateY(22%)",
            whiteSpace: "nowrap",
            userSelect: "none",
          }}
        >
          SOLTRAC
        </span>
      </div>
    </footer>
  );
}
