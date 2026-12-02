import { ArrowUpRight, Play } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { caseResults } from "@/data/site";

const campaignTags = ["Instagram Reels", "Meta Ads Funnel", "Local Viral Reel"];

export function CaseResults() {
  return (
    <section className="relative bg-zinc-900/[0.03] py-10 dark:bg-black sm:py-14">
      <Container>
        <SectionTitle
          badge="Proven Impact"
          title="Measurable Business Results"
          subtitle="How we help Indian businesses turn social attention into leads, bookings, and revenue."
        />

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 md:grid-cols-3">
          {caseResults.map((item, idx) => (
            <Reveal
              key={item.client}
              delayMs={idx * 60}
              className={idx === 2 ? "col-span-2 md:col-span-1" : ""}
            >
              <article className="biz-card group flex h-full flex-col rounded-xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-900/25 dark:hover:border-white/25 dark:hover:shadow-[0_16px_44px_rgba(255,255,255,0.06)] sm:rounded-2xl sm:p-5">
                <div className="flex items-start justify-between gap-1">
                  <span className="rounded-md border border-zinc-900/10 bg-zinc-900/5 px-2 py-0.5 text-[10px] font-semibold text-zinc-700 dark:border-white/15 dark:bg-white/10 dark:text-zinc-300 sm:px-2.5 sm:py-1 sm:text-xs">
                    {item.industry}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-emerald-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                </div>

                {/* Visual Campaign Mini-Preview Bar */}
                <div className="mt-3 flex items-center justify-between rounded-lg border border-zinc-900/10 bg-zinc-900/[0.03] px-2.5 py-2 dark:border-white/10 dark:bg-white/[0.04]">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-700 dark:text-zinc-300">
                    <Play className="h-3 w-3 fill-current text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    {campaignTags[idx]}
                  </span>
                  <div className="flex items-end gap-0.5" aria-hidden="true">
                    <span className="h-2 w-1 rounded-full bg-emerald-500/40" />
                    <span className="h-3 w-1 rounded-full bg-emerald-500/70" />
                    <span className="h-4 w-1 rounded-full bg-emerald-500" />
                  </div>
                </div>

                <p className="mt-3.5 text-xl font-extrabold text-emerald-600 dark:text-emerald-400 sm:mt-4 sm:text-2xl">
                  {item.metric}
                </p>
                <p className="mt-1 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                  {item.outcome}
                </p>

                <h3 className="mt-3 text-sm font-bold text-zinc-950 dark:text-white sm:text-base">
                  {item.client}
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-5 text-zinc-600 dark:text-zinc-400 sm:text-[13px] sm:leading-5">
                  {item.summary}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
