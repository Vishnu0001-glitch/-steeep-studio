import { Hero } from "@/components/studio/Hero";
import { Body } from "@/components/studio/Body";
import {
  Founder,
  CaseStudies,
  Testimonials,
} from "@/components/studio/Credentials";
import { mailReady } from "@/lib/mail";
import { owner, pricing } from "@/config/studio";
import { siteUrl, description } from "@/config/site";
import "./studio.css";

export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  const business = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Steeep Studio",
    url: siteUrl.href,
    description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
    areaServed: "India",
    email: owner.email || undefined,
    telephone: owner.whatsapp ? "+" + owner.whatsapp : undefined,
    sameAs: [owner.instagram, owner.linkedin].filter(Boolean),
    makesOffer: pricing.map((p) => ({
      "@type": "Offer",
      name: p.name + " website",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: p.amount,
        priceCurrency: "INR",
      },
    })),
  };
  return (
    <main className="studio">
      <script type="application/ld+json">
        {JSON.stringify(business).replace(/</g, "\\u003c")}
      </script>
      <Hero />
      <Body
        canSend={mailReady()}
        year={new Date().getFullYear()}
        founder={<Founder />}
      >
        <CaseStudies />
        <Testimonials />
      </Body>
    </main>
  );
}
