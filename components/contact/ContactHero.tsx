"use client";

import Image from "next/image";
import { useRef, useEffect } from "react";
import { motion } from "framer-motion";

const ease = [0.25, 0.46, 0.45, 0.94] as const;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.08 } },
};
const item = {
  hidden:  { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

// ── Portrait image with edge blending ────────────────────────────
function Portrait() {
  return (
    <div className="relative w-full overflow-hidden" style={{ aspectRatio: "420 / 480" }}>
      <Image
        src="/andre-radloff.png"
        alt="André Radloff — Business Development &amp; Sales"
        fill
        className="object-cover object-center"
        style={{
          maskImage:
            "radial-gradient(ellipse 85% 80% at 50% 50%, black 35%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 80% at 50% 50%, black 35%, transparent 85%)",
        }}
      />
      {/* Subtle gold overlay tint to tie into design system */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 30% 20%, rgba(201,168,76,0.04) 0%, transparent 65%)",
        }}
      />
      {/* Corner brackets */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 420 480"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line x1="12" y1="12" x2="32" y2="12" stroke="#c9a84c" strokeWidth="0.8" opacity="0.4"/>
        <line x1="12" y1="12" x2="12" y2="32" stroke="#c9a84c" strokeWidth="0.8" opacity="0.4"/>
        <line x1="408" y1="12" x2="388" y2="12" stroke="#c9a84c" strokeWidth="0.8" opacity="0.4"/>
        <line x1="408" y1="12" x2="408" y2="32" stroke="#c9a84c" strokeWidth="0.8" opacity="0.4"/>
        <line x1="12" y1="468" x2="32" y2="468" stroke="#c9a84c" strokeWidth="0.8" opacity="0.4"/>
        <line x1="12" y1="468" x2="12" y2="448" stroke="#c9a84c" strokeWidth="0.8" opacity="0.4"/>
        <line x1="408" y1="468" x2="388" y2="468" stroke="#c9a84c" strokeWidth="0.8" opacity="0.4"/>
        <line x1="408" y1="468" x2="408" y2="448" stroke="#c9a84c" strokeWidth="0.8" opacity="0.4"/>
      </svg>
    </div>
  );
}

export default function ContactHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // ── Animated star field (same as landing page) ──────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    let t = 0;

    type Star = { x: number; y: number; r: number; a: number; sp: number; off: number };
    let stars: Star[] = [];

    const populate = () => {
      stars = Array.from({ length: 220 }, () => ({
        x:   Math.random() * canvas.width,
        y:   Math.random() * canvas.height,
        r:   Math.random() * 1.3 + 0.3,
        a:   Math.random() * 0.55 + 0.20,
        sp:  Math.random() * 0.012 + 0.004,
        off: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      populate();
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t++;
      for (const s of stars) {
        const alpha = s.a * (0.70 + 0.30 * Math.sin(t * s.sp + s.off));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245,245,240,${alpha.toFixed(3)})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section id="contact-hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated star field */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ opacity: 0.75 }}
      />
      {/* Radial glow — top center */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 0%, rgba(201,168,76,0.09) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-[max(48px,8vw)] py-32 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-center">

        {/* ── LEFT — headline + CTAs ── */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          style={{ x: 0 }}
        >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease, delay: 0 }}
          >
            {/* Label */}
            <motion.p
              variants={item}
              className="font-[family-name:var(--font-outfit)] text-xs uppercase tracking-[0.45em] mb-10"
              style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
            >
              Sales Contact
            </motion.p>

            {/* Headline */}
            <h1
              className="font-[family-name:var(--font-cormorant)] font-light leading-[1.05] mb-10"
              style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(3rem, 8vw, 6.5rem)" }}
            >
              <motion.span variants={item} className="block text-[var(--white)]">
                Get in
              </motion.span>
              <motion.span variants={item} className="block" style={{ color: "#c9a84c" }}>
                Touch.
              </motion.span>
            </h1>

            {/* Subline */}
            <motion.p
              variants={item}
              className="font-[family-name:var(--font-outfit)] text-base md:text-lg text-[var(--grey)] leading-relaxed tracking-[0.03em] mb-12"
              style={{ fontFamily: "var(--font-outfit)", maxWidth: 440 }}
            >
              Feel free to reach out anytime. We respond quickly and will guide you
              from first enquiry through to integration support.
            </motion.p>

            {/* CTA */}
            <motion.div variants={item}>
              <a
                href="/get-in-touch"
                className="inline-flex font-[family-name:var(--font-outfit)] text-sm uppercase tracking-[0.2em] px-10 py-4 rounded-full border border-[var(--white)]/60 text-[var(--white)] font-medium hover:border-[var(--white)] hover:bg-[var(--white)]/5 transition-all duration-300"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                Get in Touch
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ── RIGHT — Portrait card ── */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.2 }}
          className="group"
        >
          <div
            className="border transition-all duration-500 cursor-default relative overflow-hidden"
            style={{
              borderColor: "var(--border)",
              background: "rgba(255,255,255,0.01)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(200,144,16,0.3)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
            }}
          >
            {/* Radial gold glow on hover */}
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background:
                  "radial-gradient(ellipse 70% 60% at 50% 30%, rgba(201,168,76,0.06) 0%, transparent 70%)",
              }}
            />

            {/* Portrait image */}
            <div className="relative">
              <Portrait />
            </div>

            {/* Metadata zone */}
            <div
              className="px-7 py-6"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              <p
                className="font-[family-name:var(--font-outfit)] text-[10px] uppercase tracking-[0.35em] mb-3"
                style={{ fontFamily: "var(--font-outfit)", color: "#c9a84c" }}
              >
                Business Development &amp; Sales
              </p>
              <p
                className="font-[family-name:var(--font-cormorant)] text-[22px] font-semibold text-[var(--white)]"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                André Radloff
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
