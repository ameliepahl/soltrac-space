import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import CTAFooter from "@/components/CTAFooter";
import CellsPage from "@/components/products/cells/CellsPage";

export const metadata: Metadata = {
  title: "Gallium Arsenide Cells — Soltrac",
  description:
    "Triple junction Gallium Arsenide coverglass interconnected cells, AM0-tested in Berlin. Available in 40×80 mm and 144×69 mm. Individual test report for every cell. Exclusive European distributor for Everlight Space.",
};

export default function Page() {
  return (
    <>
      <Navigation />
      <main>
        <CellsPage />
      </main>
      <CTAFooter />
    </>
  );
}
