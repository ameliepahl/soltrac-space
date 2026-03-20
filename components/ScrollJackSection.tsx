"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import Image from "next/image";

// Start progress of each scene (scenes 0–4 live in first 600/900 = 0.667 of scroll)
const SCENE_STARTS = [0.000, 0.133, 0.267, 0.400, 0.533, 0.667];

export default function ScrollJackSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef    = useRef<HTMLCanvasElement>(null);
  const [currentScene,   setCurrentScene]   = useState(0);
  const [displayPercent, setDisplayPercent] = useState(30);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if      (p < 0.133) setCurrentScene(0);
    else if (p < 0.267) setCurrentScene(1);
    else if (p < 0.400) setCurrentScene(2);
    else if (p < 0.533) setCurrentScene(3);
    else if (p < 0.667) setCurrentScene(4);
    else                setCurrentScene(5);
  });

  // ── Satellite (central) — active in first 2/3 of scroll ────────────
  const earthScale   = useTransform(scrollYProgress, [0, 0.667], [1.4, 0.32]);
  const earthDY      = useTransform(scrollYProgress, [0, 0.667], [0, -260]);
  const earthDX      = useTransform(scrollYProgress, [0, 0.667], [0, -90]);
  const earthOpacity = useTransform(scrollYProgress, [0.413, 0.573], [1, 0]);

  // ── Star field ──────────────────────────────────────────────────────
  const starOpacity = useTransform(scrollYProgress, [0.100, 0.233], [0, 0.9]);

  // ── Solar array panel (right) — fades in then out before countdown ──
  const mockupOpacity = useTransform(
    scrollYProgress,
    [0.240, 0.333, 0.600, 0.650],
    [0, 1, 1, 0]
  );
  // Entrance lift, then same continuous upward + leftward drift as the earth
  const mockupDY = useTransform(scrollYProgress, [0.240, 0.333, 0.650], [40, 0, -160]);
  const mockupDX = useTransform(scrollYProgress, [0.333, 0.650], [0, -50]);

  // ── Left readability gradient — fades out as countdown begins ───────
  const gradOpacity = useTransform(scrollYProgress, [0.627, 0.667], [1, 0]);

  // ── Scene opacities + lift-in Y ─────────────────────────────────────
  // Scene 0 (0.000 – 0.133)
  const s0o = useTransform(scrollYProgress, [0.000, 0.093, 0.133], [1, 1, 0]);

  // Scene 1 (0.133 – 0.267)
  const s1o = useTransform(scrollYProgress, [0.133, 0.173, 0.227, 0.267], [0, 1, 1, 0]);
  const s1y = useTransform(scrollYProgress, [0.133, 0.173], [24, 0]);

  // Scene 2 (0.267 – 0.400)
  const s2o = useTransform(scrollYProgress, [0.267, 0.307, 0.360, 0.400], [0, 1, 1, 0]);
  const s2y = useTransform(scrollYProgress, [0.267, 0.307], [24, 0]);

  // Scene 3 (0.400 – 0.533)
  const s3o = useTransform(scrollYProgress, [0.400, 0.440, 0.493, 0.533], [0, 1, 1, 0]);
  const s3y = useTransform(scrollYProgress, [0.400, 0.440], [24, 0]);

  // Scene 4 (0.533 – 0.667) — now fades out as countdown begins
  const s4o = useTransform(scrollYProgress, [0.533, 0.573, 0.627, 0.667], [0, 1, 1, 0]);
  const s4y = useTransform(scrollYProgress, [0.533, 0.573], [24, 0]);

  // ── Scene 5 — Countdown (0.667 – 1.000) ────────────────────────────
  // Countdown block fades in, then fades out as Reclaim appears
  const countTextOpacity = useTransform(
    scrollYProgress,
    [0.667, 0.706, 0.820, 0.858],
    [0, 1, 1, 0]
  );
  const countTextY = useTransform(scrollYProgress, [0.667, 0.706], [24, 0]);

  // Number counts 30 → 9
  const counterRaw = useTransform(scrollYProgress, [0.706, 0.810], [30, 9]);
  useMotionValueEvent(counterRaw, "change", (v) => {
    setDisplayPercent(Math.round(v));
  });
  const isUnder10 = displayPercent <= 10;

  // Reclaim 20% — fades in as countdown fades out
  const reclaimOpacity = useTransform(scrollYProgress, [0.850, 0.888], [0, 1]);
  const reclaimY       = useTransform(scrollYProgress, [0.850, 0.888], [24, 0]);

  // ── Starfield canvas (RAF) ──────────────────────────────────────────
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
      stars = Array.from({ length: 240 }, () => ({
        x:   Math.random() * canvas.width,
        y:   Math.random() * canvas.height,
        r:   Math.random() * 1.3 + 0.3,
        a:   Math.random() * 0.60 + 0.25,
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

  // ── Jump to scene ───────────────────────────────────────────────────
  const jumpToScene = useCallback((i: number) => {
    if (!containerRef.current) return;
    const top    = containerRef.current.offsetTop;
    const height = containerRef.current.scrollHeight;
    window.scrollTo({ top: top + height * (SCENE_STARTS[i] + 0.01), behavior: "smooth" });
  }, []);

  // ───────────────────────────────────────────────────────────────────
  return (
    <div ref={containerRef} style={{ height: "900vh" }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden bg-[var(--bg)]">

        {/* 1 ── Starfield canvas */}
        <motion.canvas
          ref={canvasRef}
          className="absolute inset-0 z-[0] pointer-events-none"
          style={{ opacity: starOpacity, willChange: "opacity" }}
        />

        {/* Atmosphere glow at bottom (visible during countdown) */}
        <div className="absolute bottom-0 left-0 right-0 h-[35%] z-[1] pointer-events-none bg-gradient-to-t from-[#0d1b2e] via-[#0d2b5e]/25 to-transparent rounded-t-[50%]" />

        {/* 2 ── Satellite (central) */}
        <div
          className="absolute z-[2] pointer-events-none"
          style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
        >
          <motion.div
            style={{
              x: earthDX,
              y: earthDY,
              scale: earthScale,
              opacity: earthOpacity,
              willChange: "transform, opacity",
            }}
          >
            <div
              style={{
                width: "60vw",
                maxWidth: "720px",
                aspectRatio: "4 / 3",
                position: "relative",
                maskImage:
                  "radial-gradient(ellipse 78% 72% at 50% 50%, black 15%, rgba(0,0,0,0.55) 42%, transparent 68%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 78% 72% at 50% 50%, black 15%, rgba(0,0,0,0.55) 42%, transparent 68%)",
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=1200&q=80"
                alt=""
                fill
                className="object-cover"
                sizes="60vw"
                priority
              />
            </div>
          </motion.div>
        </div>

        {/* 3 ── Solar array panel (right mockup) */}
        <div
          className="absolute z-[3] pointer-events-none hidden md:block"
          style={{ right: "6vw", top: "50%", transform: "translateY(-50%)" }}
        >
          <motion.div
            style={{ opacity: mockupOpacity, y: mockupDY, x: mockupDX, willChange: "transform, opacity" }}
          >
            <div
              style={{
                width: "34vw",
                maxWidth: "500px",
                aspectRatio: "4 / 3",
                position: "relative",
                maskImage:
                  "radial-gradient(ellipse 80% 76% at 50% 50%, black 12%, rgba(0,0,0,0.5) 38%, transparent 65%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 80% 76% at 50% 50%, black 12%, rgba(0,0,0,0.5) 38%, transparent 65%)",
              }}
            >
              <Image
                src="/satellite-solar-array.png"
                alt="ISS solar arrays in low Earth orbit"
                fill
                className="object-cover object-center"
                sizes="34vw"
              />
            </div>
          </motion.div>
        </div>

        {/* 4 ── Left-to-right readability gradient (fades out at countdown) */}
        <motion.div
          className="absolute inset-0 z-[4] pointer-events-none"
          style={{
            opacity: gradOpacity,
            background:
              "linear-gradient(to right, #0c0c0e 32%, rgba(12,12,14,0.82) 52%, transparent 72%)",
          }}
        />

        {/* ── SCENE 0 — Hero ───────────────────────────────────────── */}
        <motion.div
          className="absolute inset-0 z-[5] flex flex-col justify-center"
          style={{ opacity: s0o, willChange: "opacity" }}
        >
          <div className="pl-[6vw] md:pl-[10vw] pr-6 md:pr-[46vw]">
            <h1
              className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] font-light text-[var(--white)] leading-tight mb-6"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Space-Grade Solar Arrays, Built for the New Space Economy.
            </h1>
            <p
              className="font-[family-name:var(--font-outfit)] text-base md:text-lg text-[var(--grey)] mb-10 max-w-lg"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Silicon and Gallium Arsenide solar arrays for LEO satellites —
              reliable, flight-ready, and priced for commercial mission budgets.
            </p>
            <a
              href="/get-in-touch"
              className="inline-flex font-[family-name:var(--font-outfit)] text-sm uppercase tracking-[0.2em] px-10 py-4 rounded-full border border-[var(--white)]/60 text-[var(--white)] font-medium hover:border-[var(--white)] hover:bg-[var(--white)]/5 transition-all duration-300"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Start Your Power Budget
            </a>
          </div>
        </motion.div>

        {/* ── SCENE 1 — Challenge ──────────────────────────────────── */}
        <motion.div
          className="absolute inset-0 z-[5] flex flex-col justify-center pointer-events-none"
          style={{ opacity: s1o, y: s1y, willChange: "transform, opacity" }}
        >
          <div className="pl-[6vw] md:pl-[10vw] pr-6 md:pr-[44vw]">
            <p
              className="font-[family-name:var(--font-outfit)] text-xs uppercase tracking-[0.35em] font-bold text-[var(--gold)] mb-6"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Challenge
            </p>
            <p
              className="font-[family-name:var(--font-cormorant)] text-3xl md:text-5xl lg:text-[3.5rem] font-light text-[var(--white)] leading-snug"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Entering the new space economy is held back by solar power
              solutions built for government budgets and decade-long programs.
            </p>
          </div>
        </motion.div>

        {/* ── SCENE 2 — Solution ───────────────────────────────────── */}
        <motion.div
          className="absolute inset-0 z-[5] flex flex-col justify-center pointer-events-none"
          style={{ opacity: s2o, y: s2y, willChange: "transform, opacity" }}
        >
          <div className="pl-[6vw] md:pl-[10vw] pr-6 md:pr-[44vw]">
            <p
              className="font-[family-name:var(--font-outfit)] text-xs uppercase tracking-[0.35em] font-bold text-[var(--grey)] mb-6"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Solution
            </p>
            <p
              className="font-[family-name:var(--font-cormorant)] text-3xl md:text-5xl lg:text-[3.5rem] font-light text-[var(--white)] leading-snug"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Making space-grade solar power accessible to every commercial
              satellite mission.
            </p>
          </div>
        </motion.div>

        {/* ── SCENE 3 — Perk: Lead time ────────────────────────────── */}
        <motion.div
          className="absolute inset-0 z-[5] flex flex-col justify-center pointer-events-none"
          style={{ opacity: s3o, y: s3y, willChange: "transform, opacity" }}
        >
          <div className="pl-[6vw] md:pl-[10vw] pr-6 md:pr-[42vw]">
            <p
              className="font-[family-name:var(--font-outfit)] text-sm text-[var(--grey)] mb-6"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Keeping your mission on schedule
            </p>
            <p
              className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal text-[var(--white)] leading-tight"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Reduce your lead time
              <br />
              to weeks, not months
            </p>
          </div>
        </motion.div>

        {/* ── SCENE 4 — Perk: Cost ─────────────────────────────────── */}
        <motion.div
          className="absolute inset-0 z-[5] flex flex-col justify-center pointer-events-none"
          style={{ opacity: s4o, y: s4y, willChange: "transform, opacity" }}
        >
          <div className="pl-[6vw] md:pl-[10vw] pr-6 md:pr-[42vw]">
            <p
              className="font-[family-name:var(--font-outfit)] text-sm text-[var(--grey)] mb-6 max-w-[30ch]"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Reducing your mission costs without compromising on space-grade
              reliability
            </p>
            <p
              className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal text-[var(--white)] leading-tight"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Up to 75% less than
              <br />
              incumbent suppliers
            </p>
          </div>
        </motion.div>

        {/* ── SCENE 5 — Countdown ──────────────────────────────────── */}
        <motion.div
          className="absolute inset-0 z-[5] flex flex-col items-center justify-center px-6 text-center pointer-events-none"
          style={{ opacity: countTextOpacity, y: countTextY, willChange: "transform, opacity" }}
        >
          {/* Top line: full-sentence crossfade avoids width-gap */}
          <div className="relative mb-2 md:mb-4">
            {/* Invisible spacer holds height of the longer line */}
            <p
              className="invisible pointer-events-none font-[family-name:var(--font-cormorant)] text-lg md:text-2xl font-light tracking-wide"
              aria-hidden="true"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Solar arrays traditionally consume
            </p>
            <motion.p
              className="absolute inset-0 flex items-center justify-center font-[family-name:var(--font-cormorant)] text-lg md:text-2xl font-light text-[var(--grey)] tracking-wide"
              animate={{ opacity: isUnder10 ? 0 : 1 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Solar arrays traditionally consume
            </motion.p>
            <motion.p
              className="absolute inset-0 flex items-center justify-center font-[family-name:var(--font-cormorant)] text-lg md:text-2xl font-light text-[var(--grey)] tracking-wide"
              animate={{ opacity: isUnder10 ? 1 : 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              initial={{ opacity: 0 }}
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Solar arrays now consume
            </motion.p>
          </div>

          {/* Giant number */}
          <div className="my-2 md:my-4">
            <span
              className="font-[family-name:var(--font-cormorant)] font-light text-[var(--white)] tabular-nums leading-none"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(5rem, 18vw, 18rem)",
                willChange: "contents",
              }}
            >
              {isUnder10 ? "under 10" : displayPercent}%
            </span>
          </div>

          <p
            className="font-[family-name:var(--font-cormorant)] text-lg md:text-2xl font-light text-[var(--grey)] mt-2 md:mt-4 tracking-wide"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            of your mission budget.
          </p>
        </motion.div>

        {/* ── Reclaim 20% — replaces countdown text ────────────────── */}
        <motion.div
          className="absolute inset-0 z-[5] flex flex-col items-center justify-center gap-8 px-6 text-center pointer-events-none"
          style={{ opacity: reclaimOpacity, y: reclaimY, willChange: "transform, opacity" }}
        >
          <p
            className="font-[family-name:var(--font-cormorant)] text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-light text-[var(--grey)] tracking-wide"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Reclaim{" "}
            <span className="text-[var(--white)]">20%</span>
            {" "}of your mission budget.
          </p>
          <p
            className="font-[family-name:var(--font-cormorant)] text-2xl md:text-3xl lg:text-4xl font-light text-[var(--gold)] italic"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            &ldquo;Efficiency in Orbit. Low Cost on Earth.&rdquo;
          </p>
        </motion.div>

        {/* ── Navigation dots (6 scenes) ────────────────────────────── */}
        <div className="absolute right-6 md:right-8 top-1/2 -translate-y-1/2 z-[30] flex flex-col gap-[18px]">
          {Array.from({ length: 6 }, (_, i) => (
            <button
              key={i}
              onClick={() => jumpToScene(i)}
              aria-label={`Jump to scene ${i + 1}`}
              className="flex items-center justify-center w-6 h-6"
            >
              <span
                className="block rounded-full transition-all duration-300"
                style={{
                  width:           currentScene === i ? 10 : 6,
                  height:          currentScene === i ? 10 : 6,
                  backgroundColor: currentScene === i ? "var(--white)" : "var(--grey)",
                  opacity:         currentScene === i ? 1 : 0.45,
                }}
              />
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
