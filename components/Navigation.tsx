"use client";

import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

const navItems: { label: string; href: string }[] = [
  { label: "Products",   href: "/products" },
  { label: "Technology", href: "/technology" },
  { label: "Contact",    href: "/contact" },
  { label: "Careers",    href: "/careers" },
];

export default function Navigation() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-[var(--surface)]" : "bg-transparent"
      }`}
    >
      <div
        className="flex items-center justify-between px-6 md:px-12 py-5"
      >
        <Link
          href="/"
          className="font-[family-name:var(--font-cormorant)] text-xl md:text-2xl font-light tracking-wide text-[var(--white)] hover:opacity-80 transition-opacity"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          SOLTRAC
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="font-[family-name:var(--font-outfit)] text-sm uppercase tracking-[0.2em] text-[var(--grey)] hover:text-[var(--white)] transition-colors"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
