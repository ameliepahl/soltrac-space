import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import CTAFooter from "@/components/CTAFooter";
import CareersPage from "@/components/careers/CareersPage";

export const metadata: Metadata = {
  title: "Careers — Soltrac",
  description:
    "Join a small, focused team in Berlin building solar arrays for the next generation of commercial satellites. View open positions or send a spontaneous application.",
};

export default function Page() {
  return (
    <>
      <Navigation />
      <main>
        <CareersPage />
      </main>
      <CTAFooter />
    </>
  );
}
