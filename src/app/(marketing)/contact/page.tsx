import type { Metadata } from "next";
import { ContactLetter } from "@/components/site/contact-letter";
import { PageHero } from "@/components/site/page-hero";

export const metadata: Metadata = {
  title: "Contact TaleTwo support",
  description: "Get in touch with the TaleTwo team.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact TaleTwo", url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We are happy to hear from you."
        description="Questions about your account, privacy or billing are always welcome. We reply as soon as we can."
      />
      <ContactLetter />
    </>
  );
}
