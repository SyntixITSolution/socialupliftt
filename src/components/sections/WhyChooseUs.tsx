import { Award, Headphones, TrendingUp, Users } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { whyChooseUs, type WhyChooseUsItem } from "@/data/site";

const pillarIcons: Record<WhyChooseUsItem["iconName"], typeof Award> = {
  award: Award,
  users: Users,
  headset: Headphones,
  trending: TrendingUp,
};

export function WhyChooseUs() {
  return (
    <section className="bg-zinc-900/3 py-10 dark:bg-black sm:py-14">
      <Container>
        <SectionTitle
          badge="Why Social Upliftt"
          title="Why Businesses Trust Us"
          subtitle="Built on consistency, creative excellence, and measurable ROI."
        />

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4">
          {whyChooseUs.map((item, index) => {
            const Icon = pillarIcons[item.iconName];
            return (
              <Reveal key={item.id} delayMs={index * 60}>
                <article className="biz-card flex h-full flex-col rounded-xl p-4 text-center transition-all duration-200 hover:-translate-y-1 sm:rounded-2xl sm:p-5">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-900/10 bg-zinc-900/5 text-zinc-900 dark:border-white/15 dark:bg-white/10 dark:text-white">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3.5 text-sm font-bold text-zinc-950 dark:text-white sm:mt-4 sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-zinc-600 dark:text-zinc-400 sm:text-[13px] sm:leading-5">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
