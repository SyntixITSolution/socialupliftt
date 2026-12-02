import type { Metadata } from "next";

import { CaseResults } from "@/components/sections/CaseResults";
import { CTA } from "@/components/sections/CTA";
import { Hero } from "@/components/sections/Hero";
import { IndustriesStrip } from "@/components/sections/IndustriesStrip";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <IndustriesStrip />
      <Services limit={4} />
      <CaseResults />
      <Testimonials />
      <CTA />
    </>
  );
}
