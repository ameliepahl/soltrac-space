import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import CTAFooter from "@/components/CTAFooter";
import ApplyPage from "@/components/careers/ApplyPage";

export const metadata: Metadata = {
  title: "Apply — Soltrac Careers",
  description:
    "Send a spontaneous application to the Soltrac team in Berlin.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <Navigation />
      <main>
        <ApplyPage />
      </main>
      <CTAFooter />
    </>
  );
}
