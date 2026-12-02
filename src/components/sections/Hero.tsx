import { ArrowRight, BarChart3, CheckCircle2, ShieldCheck, Star } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { heroStats } from "@/data/site";

const kpiRows = [
  { label: "Average Client ROAS", value: "4.2×", badge: "Meta Ads" },
  { label: "Monthly Leads Generated", value: "1,250+", badge: "Verified" },
  { label: "Client Retention Rate", value: "94%", badge: "Long-Term" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-zinc-900/10 pb-10 pt-22 dark:border-white/10 dark:bg-black sm:pb-12 sm:pt-24 lg:pb-14 lg:pt-28"
    >
      {/* Subtle architectural dot matrix behind glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#00000014_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_30%,#000_55%,transparent_100%)] dark:bg-[radial-gradient(#ffffff16_1px,transparent_1px)]"
      />
      {/* Subtle monochrome silver ambient glow behind glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-96 w-96 rounded-full bg-white/50 blur-[120px] dark:bg-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-zinc-400/20 blur-[120px] dark:bg-zinc-500/10"
      />

      <Container className="relative grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-900/10 bg-white/65 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-800 backdrop-blur-md dark:border-white/15 dark:bg-white/5 dark:text-zinc-200">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            Trusted Digital Marketing Partner
          </div>

          <h1 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-zinc-950 dark:text-white sm:text-4xl lg:text-[2.65rem]">
            Drive Real Leads, Sales &amp;{" "}
            <span className="bg-gradient-to-r from-zinc-700 to-zinc-950 bg-clip-text text-transparent dark:from-white dark:to-zinc-400">
              Brand Authority
            </span>{" "}
            on Social Media
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-6 text-zinc-600 dark:text-zinc-400 sm:text-base sm:leading-7">
            We help businesses turn Instagram, Facebook, and YouTube into
            predictable revenue channels through strategic content, paid Meta
            Ads, and high-converting digital experiences.
          </p>

          {/* Dual CTA */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition-colors hover:bg-emerald-500"
            >
              <span>Book Free Strategy Call</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/pricing"
              className="biz-card inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-white/80 dark:text-zinc-100 dark:hover:bg-white/10"
            >
              View Business Packages
            </Link>
          </div>

          {/* 5-Star Trust Indicator */}
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400 sm:text-sm">
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5 text-zinc-900 dark:text-white" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <span className="font-semibold text-zinc-950 dark:text-white">
                5.0
              </span>
            </div>
            <span className="text-zinc-300 dark:text-zinc-700">|</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-zinc-700 dark:text-zinc-300" aria-hidden="true" />
              Trusted by <strong className="text-zinc-950 dark:text-white">100+ Businesses</strong> across India
            </span>
          </div>

          {/* Key Business Metrics */}
          <div className="mt-7 grid max-w-lg grid-cols-3 gap-4 border-t border-zinc-900/10 pt-6 dark:border-white/10">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <p className="text-xl font-extrabold text-zinc-950 dark:text-white sm:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Executive Agency Performance Summary Card */}
        <div className="lg:col-span-5">
          <div className="biz-surface relative overflow-hidden rounded-2xl p-5 sm:p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent dark:via-white/40"
            />
            <div className="flex items-center justify-between border-b border-zinc-900/10 pb-5 dark:border-white/10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Agency Performance
                </p>
                <h2 className="mt-1 text-lg font-bold text-zinc-950 dark:text-white sm:text-xl">
                  Client Growth &amp; ROI Snapshot
                </h2>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-900/10 bg-white/70 text-zinc-900 dark:border-white/15 dark:bg-white/10 dark:text-white">
                <BarChart3 className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {kpiRows.map((row) => (
                <div
                  key={row.label}
                  className="biz-card flex items-center justify-between rounded-xl p-4"
                >
                  <div>
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {row.label}
                    </p>
                    <p className="mt-1 text-2xl font-extrabold text-zinc-950 dark:text-white">
                      {row.value}
                    </p>
                  </div>
                  <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {row.badge}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-zinc-900/10 bg-zinc-900 p-4 text-white dark:border-white/15 dark:bg-white/5">
              <p className="text-xs font-medium text-zinc-300">
                Dedicated Account Management · Weekly Reporting · Meta Ads &amp; Reels
              </p>
              <Link
                href="/contact"
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-zinc-300"
              >
                <span>Request a Custom Growth Audit</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
