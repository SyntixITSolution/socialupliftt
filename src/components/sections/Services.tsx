import {
  ArrowRight,
  Hash,
  Instagram,
  Laptop,
  Megaphone,
  PenTool,
  Sparkles,
  TrendingUp,
  Users,
  Video,
} from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { services, type ServiceItem } from "@/data/site";

const serviceIcons: Record<ServiceItem["iconName"], typeof Instagram> = {
  instagram: Instagram,
  pen: PenTool,
  video: Video,
  megaphone: Megaphone,
  laptop: Laptop,
  users: Users,
  trending: TrendingUp,
  hash: Hash,
  sparkles: Sparkles,
};

interface ServicesProps {
  limit?: number;
  showHeader?: boolean;
}

export function Services({ limit, showHeader = true }: ServicesProps) {
  const items = limit ? services.slice(0, limit) : services;

  return (
    <section id="services" className="py-10 sm:py-14">
      <Container>
        {showHeader && (
          <SectionTitle
            badge="Core Services"
            title="Solutions Built for Business Growth"
            subtitle="End-to-end social media management, creative production, and performance advertising tailored to your revenue goals."
          />
        )}

        <div
          className={`grid grid-cols-2 gap-3 sm:gap-5 ${
            limit ? "lg:grid-cols-4" : "lg:grid-cols-3"
          } ${showHeader ? "mt-8 sm:mt-10" : ""}`}
        >
          {items.map((service, index) => {
            const Icon = serviceIcons[service.iconName];
            return (
              <Reveal
                key={service.id}
                delayMs={index * 40}
                className={!limit && index === items.length - 1 && items.length % 2 === 1 ? "col-span-2 lg:col-span-1" : ""}
              >
                <article className="biz-card group relative flex h-full flex-col overflow-hidden rounded-xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-900/25 dark:hover:border-white/30 dark:hover:shadow-[0_16px_44px_rgba(255,255,255,0.06)] sm:rounded-2xl sm:p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-900/10 bg-zinc-900/5 text-zinc-900 transition-colors group-hover:bg-zinc-900 group-hover:text-white dark:border-white/15 dark:bg-white/10 dark:text-white dark:group-hover:bg-white dark:group-hover:text-black sm:h-10 sm:w-10">
                      <Icon className="h-4 w-4 sm:h-4.5 sm:w-4.5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-zinc-400 transition-colors group-hover:text-zinc-700 dark:text-zinc-600 dark:group-hover:text-zinc-300">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-sm font-bold leading-snug text-zinc-950 dark:text-white sm:mt-4 sm:text-base">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-5 text-zinc-600 dark:text-zinc-400 sm:text-[13px] sm:leading-5">
                    {service.description}
                  </p>
                  {!limit && (
                    <p className="mt-3 border-t border-zinc-900/10 pt-2.5 text-[11px] font-medium text-zinc-700 dark:border-white/10 dark:text-zinc-300 sm:mt-4 sm:pt-3 sm:text-xs">
                      {service.deliverable}
                    </p>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>

        {limit && (
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="biz-card inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-white/80 dark:text-white dark:hover:bg-white/10"
            >
              <span>Explore All 9 Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}
