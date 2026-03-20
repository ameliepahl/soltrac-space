import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import ChapterNav from "@/components/technology/ChapterNav";
import ContactHero from "@/components/contact/ContactHero";
import ContactProcess from "@/components/contact/ContactProcess";
import CTAFooter from "@/components/CTAFooter";

export const metadata: Metadata = {
  title: "Contact — Soltrac",
  description:
    "Get in touch with Soltrac. Reach out to our sales team for quotes, engineering support, and mission enquiries.",
};

const CHAPTERS = [
  { id: "contact-hero",    label: "Contact" },
  { id: "contact-process", label: "Process" },
];

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <ChapterNav chapters={CHAPTERS} />
      <main>
        <ContactHero />
        <ContactProcess />
        <CTAFooter />
      </main>
    </>
  );
}
