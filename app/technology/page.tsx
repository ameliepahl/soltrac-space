import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import ChapterNav from "@/components/technology/ChapterNav";
import TechHero from "@/components/technology/TechHero";
import MechanicalSection from "@/components/technology/MechanicalSection";
import CellTechnologySection from "@/components/technology/CellTechnologySection";
import FlightHeritageSection from "@/components/technology/FlightHeritageSection";
import CTAFooter from "@/components/CTAFooter";

export const metadata: Metadata = {
  title: "Technology — Soltrac",
  description:
    "Vertically integrated solar array technology — mechanical components, cell technology, and flight heritage from the Curium One mission.",
};

const CHAPTERS = [
  { id: "tech-hero",       label: "Overview"   },
  { id: "tech-mechanical", label: "Mechanical"  },
  { id: "tech-cells",      label: "Cells"       },
  { id: "tech-heritage",   label: "Heritage"    },
];

export default function TechnologyPage() {
  return (
    <>
      <Navigation />
      <ChapterNav chapters={CHAPTERS} />
      <main>
        <TechHero />
        <MechanicalSection />
        <CellTechnologySection />
        <FlightHeritageSection />
        <CTAFooter />
      </main>
    </>
  );
}
