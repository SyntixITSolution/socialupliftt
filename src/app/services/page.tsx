import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

import { CTA } from "@/components/sections/CTA";
import { Services } from "@/components/sections/Services";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { processSteps } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Social Upliftt's 9 business services: Social Media Management, Content Creation, Video Editing, Meta Ads, Website Designing, Influencer Marketing, and more.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        badge="Our Capabilities"
        title="Full-Service Social Media & Growth Solutions"
        description="From daily Instagram & YouTube management to Meta Ads, reel editing, influencer collaborations, and modern business websites."
        currentPage="Services"
      />

      <Services showHeader={false} />

      <section className="bg-zinc-900/[0.03] py-10 dark:bg-black sm:py-14">
        <Container>
          <SectionTitle
            badge="Execution Framework"
            title="Our 4-Step Business Growth Process"
            subtitle="A structured, transparent workflow focused on measurable leads, reach, and conversions."
          />

          {/* Desktop Step Progress Track */}
          <div className="mt-8 hidden items-center justify-between px-8 lg:flex" aria-hidden="true">
            {processSteps.map((item, idx) => (
              <div key={item.step} className="flex flex-1 items-center last:flex-none">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-900/15 bg-white/80 text-xs font-extrabold text-zinc-950 shadow-sm backdrop-blur-md dark:border-white/20 dark:bg-zinc-900 dark:text-white">
                  {item.step}
                </div>
                {idx < processSteps.length - 1 && (
                  <div className="mx-3 flex flex-1 items-center">
                    <div className="h-px flex-1 bg-zinc-900/20 dark:bg-white/20" />
                    <ArrowRight className="mx-1 h-4 w-4 shrink-0 text-zinc-500 dark:text-zinc-400" />
                    <div className="h-px flex-1 bg-zinc-900/20 dark:bg-white/20" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:mt-6 lg:grid-cols-4">
            {processSteps.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 60} className="relative">
                <article className="biz-card flex h-full flex-col rounded-xl p-4 sm:rounded-2xl sm:p-6">
                  <div className="flex items-center justify-between lg:hidden">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-900/10 bg-zinc-900/5 text-[11px] font-extrabold text-zinc-950 dark:border-white/15 dark:bg-white/10 dark:text-white">
                      {item.step}
                    </span>
                    {idx < processSteps.length - 1 ? (
                      <ArrowRight
                        className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-zinc-900 dark:text-white"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-zinc-950 dark:text-white sm:text-lg lg:mt-1">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-zinc-600 dark:text-zinc-400 sm:mt-2 sm:text-sm sm:leading-6">
                    {item.description}
                  </p>
                  <ul className="mt-3 space-y-1.5 border-t border-zinc-900/10 pt-3 dark:border-white/10 sm:mt-4 sm:space-y-2 sm:pt-4">
                    {item.checkpoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-1.5 text-[11px] font-medium text-zinc-700 dark:text-zinc-300 sm:gap-2 sm:text-xs"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-900 dark:text-white"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>

                {idx < processSteps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-4 top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-900/15 bg-white/90 text-zinc-800 shadow-sm backdrop-blur-md dark:border-white/20 dark:bg-zinc-900 dark:text-zinc-200 lg:flex"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
