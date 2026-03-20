"use client";

import { useEffect, useState } from "react";

type Chapter = { id: string; label: string };

interface Props {
  chapters: Chapter[];
}

export default function ChapterNav({ chapters }: Props) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.45;
      let idx = 0;
      for (let i = 0; i < chapters.length; i++) {
        const el = document.getElementById(chapters[i].id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          idx = i;
        }
      }
      setActive(idx);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [chapters]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="fixed right-6 md:right-8 top-1/2 -translate-y-1/2 z-40
                 hidden md:flex flex-col gap-[22px] items-end"
    >
      {chapters.map((ch, i) => (
        <button
          key={ch.id}
          onClick={() => scrollTo(ch.id)}
          aria-label={`Jump to ${ch.label}`}
          className="flex items-center gap-3 group"
        >
          <span
            className="font-[family-name:var(--font-outfit)] text-[10px] uppercase
                       tracking-[0.28em] transition-all duration-300 whitespace-nowrap
                       text-right"
            style={{
              fontFamily: "var(--font-outfit)",
              color:   active === i ? "var(--white)" : "var(--grey)",
              opacity: active === i ? 0.9 : 0.4,
            }}
          >
            {ch.label}
          </span>
          <span
            className="shrink-0 block rounded-full transition-all duration-300"
            style={{
              width:           active === i ? 10 : 6,
              height:          active === i ? 10 : 6,
              backgroundColor: active === i ? "var(--white)" : "var(--grey)",
              opacity:         active === i ? 1 : 0.45,
            }}
          />
        </button>
      ))}
    </div>
  );
}
