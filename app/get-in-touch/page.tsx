import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import GetInTouchPage from "@/components/GetInTouchPage";
import CTAFooter from "@/components/CTAFooter";

export const metadata: Metadata = {
  title: "Get in Touch — Soltrac",
  description:
    "Send us your mission requirements. We respond quickly and will guide you from first enquiry through to integration support.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <Navigation />
      <main>
        <GetInTouchPage />
      </main>
      <CTAFooter />
    </>
  );
}
