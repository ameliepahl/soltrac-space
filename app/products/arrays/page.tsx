import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import CTAFooter from "@/components/CTAFooter";
import ArraysPage from "@/components/products/arrays/ArraysPage";

export const metadata: Metadata = {
  title: "Solar Arrays — Soltrac",
  description:
    "Flight-proven deployable and body-mounted solar arrays for CubeSat, mini, and small satellite missions. Gallium Arsenide or Silicon cells, 100 Watts to 2000 Watts power range, delivered in weeks.",
};

export default function Page() {
  return (
    <>
      <Navigation />
      <main>
        <ArraysPage />
      </main>
      <CTAFooter />
    </>
  );
}
