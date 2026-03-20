"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const products = [
  {
    title: "Solar Arrays",
    description:
      "Scalable from 100 watts to 2000 watts. Plug and play integration.",
    image:
      "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800&q=80",
    href: "#products",
  },
  {
    title: "Gallium Arsenide Cells and Strings",
    description:
      "Space-proven Everlight cells. Fast delivery. In-house tested.",
    image:
      "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=800&q=80",
    href: "#products",
  },
];

export default function ProductsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section
      ref={ref}
      id="products"
      className="py-24 md:py-32 bg-[var(--bg)]"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {products.map((product, i) => (
            <motion.article
              key={product.title}
              className="group bg-[var(--surface)] border border-[var(--border)] overflow-hidden transition-colors duration-300 hover:border-[var(--gold)]"
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
              transition={{
                duration: 0.9,
                delay: i * 0.2,
                ease: "easeOut",
              }}
              whileHover={{ scale: 1.01 }}
            >
              <div className="relative h-48 md:h-56 bg-[var(--border)]">
                <Image
                  src={product.image}
                  alt=""
                  fill
                  className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-8">
                <h3
                  className="font-[family-name:var(--font-cormorant)] text-2xl md:text-3xl font-light text-[var(--white)] mb-4"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {product.title}
                </h3>
                <p
                  className="font-[family-name:var(--font-outfit)] text-[var(--grey)] mb-6"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >
                  {product.description}
                </p>
                <a
                  href={product.href}
                  className="font-[family-name:var(--font-outfit)] text-sm uppercase tracking-[0.2em] text-[var(--white)] hover:text-[var(--gold)] transition-colors inline-flex items-center gap-2"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >
                  Learn More →
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
