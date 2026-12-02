import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function CTA() {
  return (
    <section className="py-8 sm:py-10">
      <Container>
        <Reveal>
          <div className="biz-surface relative overflow-hidden rounded-2xl p-6 sm:p-8 lg:px-10 lg:py-9">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <span className="inline-flex rounded-full border border-zinc-900/10 bg-zinc-900/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-700 dark:border-white/15 dark:bg-white/10 dark:text-zinc-300">
                  Free Strategy Session
                </span>
                <h2 className="mt-3 text-xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-2xl lg:text-[1.75rem]">
                  Ready to Scale Your Business Online?
                </h2>
                <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  Book a free consultation to review your social presence, ad
                  strategy, and monthly growth targets.
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition-colors hover:bg-emerald-500"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/pricing"
                  className="biz-card inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-white/80 dark:text-white dark:hover:bg-white/10"
                >
                  View Pricing
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
