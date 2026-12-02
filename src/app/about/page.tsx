import type { Metadata } from "next";

import { About } from "@/components/sections/About";
import { CTA } from "@/components/sections/CTA";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Social Upliftt — 4+ years of experience helping 100+ brands grow through creative content, branding, and performance-driven social media.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        badge="About Social Upliftt"
        title="Creative Strategy Meets Measurable Growth"
        description="With 4+ years of hands-on experience and 100+ happy clients, we partner with ambitious brands to turn social channels into predictable growth engines."
        currentPage="About"
      />
      <About />
      <WhyChooseUs />
      <CTA />
    </>
  );
}
