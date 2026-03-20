import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import ChapterNav from "@/components/technology/ChapterNav";
import ProductScrollSection from "@/components/products/ProductScrollSection";
import CTAFooter from "@/components/CTAFooter";

export const metadata: Metadata = {
  title: "Products — Soltrac",
  description:
    "Solar arrays and Gallium Arsenide cells for LEO satellites. Two product lines, one supplier, weeks to delivery.",
};

const CHAPTERS = [
  { id: "product-hero",   label: "Overview" },
  { id: "product-arrays", label: "Arrays"   },
  { id: "product-cells",  label: "Cells"    },
];

export default function ProductsPage() {
  return (
    <>
      <Navigation />
      <ChapterNav chapters={CHAPTERS} />
      <main>
        <ProductScrollSection />
        <CTAFooter />
      </main>
    </>
  );
}
