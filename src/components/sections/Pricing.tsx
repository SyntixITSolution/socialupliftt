import { Check } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { pricingPlans } from "@/data/site";

interface PricingProps {
  showHeader?: boolean;
}

export function Pricing({ showHeader = true }: PricingProps) {
  return (
    <section id="pricing" className="py-10 sm:py-14">
      <Container>
        {showHeader && (
          <SectionTitle
            badge="Transparent Pricing"
            title="Business Growth Packages"
            subtitle="Choose the plan that best fits your business goals."
          />
        )}

        <div className={`grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4 ${showHeader ? "mt-8 sm:mt-10" : ""}`}>
          {pricingPlans.map((plan, index) => (
            <Reveal key={plan.id} delayMs={index * 60}>
              <article
                className={`relative flex h-full flex-col rounded-xl p-4 transition-all duration-300 hover:-translate-y-1 sm:rounded-2xl sm:p-5 ${
                  plan.popular
                    ? "border border-zinc-900 bg-zinc-900 text-white shadow-2xl dark:border-white/40 dark:bg-gradient-to-b dark:from-white/15 dark:via-zinc-950/90 dark:to-black/95 dark:shadow-[0_20px_50px_rgba(255,255,255,0.08)] dark:backdrop-blur-2xl"
                    : "biz-card text-zinc-950 hover:border-zinc-900/25 dark:text-white dark:hover:border-white/25"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-3 rounded-full bg-zinc-950 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white shadow-sm dark:bg-white dark:text-black sm:left-5 sm:px-3">
                    Most Popular
                  </span>
                )}

                <h3 className="text-base font-bold sm:text-lg">{plan.title}</h3>

                <div className="mt-3 min-h-14">
                  {plan.offer && (
                    <p
                      className={`text-[11px] font-medium leading-tight ${
                        plan.popular
                          ? "text-zinc-300"
                          : "text-zinc-600 dark:text-zinc-400"
                      }`}
                    >
                      {plan.offer}
                    </p>
                  )}

                  <div className="mt-1 flex flex-wrap items-baseline gap-1.5 sm:gap-2">
                    {plan.offerPrice ? (
                      <>
                        <span className="text-xs text-zinc-400 line-through sm:text-sm">
                          {plan.price}
                        </span>
                        <p className="text-xl font-extrabold sm:text-2xl lg:text-3xl">
                          {plan.offerPrice}
                        </p>
                      </>
                    ) : (
                      <p className="text-xl font-extrabold sm:text-2xl lg:text-3xl">
                        {plan.price}
                      </p>
                    )}
                  </div>
                </div>

                <div
                  className={`my-3.5 h-px sm:my-5 ${
                    plan.popular
                      ? "bg-white/15"
                      : "bg-zinc-900/10 dark:bg-white/10"
                  }`}
                />

                <ul className="space-y-2 text-xs sm:space-y-3 sm:text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-1.5 sm:gap-2.5">
                      <Check
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4 ${
                          plan.popular
                            ? "text-white"
                            : "text-zinc-800 dark:text-zinc-200"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5 sm:pt-8">
                  <Link
                    href={`/contact?plan=${encodeURIComponent(plan.title)}`}
                    className={`inline-flex w-full items-center justify-center rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors sm:px-5 sm:py-3 sm:text-sm ${
                      plan.popular
                        ? "bg-emerald-500 text-white shadow-sm hover:bg-emerald-400"
                        : "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                    }`}
                  >
                    Choose Plan
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
