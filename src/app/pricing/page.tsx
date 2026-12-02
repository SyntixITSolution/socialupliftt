import type { Metadata } from "next";

import { CTA } from "@/components/sections/CTA";
import { Pricing } from "@/components/sections/Pricing";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { pricingFaqs } from "@/data/site";

export const metadata: Metadata = {
  title: "Pricing Plans",
  description:
    "Transparent social media management packages in INR — starting with our One Month Trial at ₹9,999, Monthly, 6 Months, and 1 Year plans.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        badge="Packages & Pricing"
        title="Transparent Plans Built for Business ROI"
        description="Start with a low-risk One Month Trial or lock in long-term savings with our 6-Month and 1-Year growth retainers."
        currentPage="Pricing"
      />

      <Pricing showHeader={false} />

      <section className="bg-zinc-900/[0.03] py-10 dark:bg-black sm:py-14">
        <Container>
          <SectionTitle
            badge="FAQ"
            title="Frequently Asked Questions"
            subtitle="Everything business owners ask before getting started."
          />

          <div className="mx-auto mt-10 grid max-w-4xl gap-4">
            {pricingFaqs.map((faq, idx) => (
              <Reveal key={faq.question} delayMs={idx * 50}>
                <article className="biz-card rounded-2xl p-6">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base">
                    {faq.answer}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
