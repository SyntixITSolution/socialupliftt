import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { aboutFeatures, siteConfig } from "@/data/site";

export function About() {
  return (
    <section id="about" className="py-10 sm:py-14">
      <Container>
        <Reveal>
          <div className="biz-card grid items-center gap-10 rounded-2xl p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-12">
            {/* Brand Visual */}
            <div className="relative mx-auto flex w-full max-w-sm justify-center lg:col-span-5">
              <div className="biz-surface relative w-full rounded-2xl p-5 sm:p-7">
                <Image
                  src="/logo.png"
                  alt={`${siteConfig.name} brand mark`}
                  width={420}
                  height={420}
                  className="h-auto w-full rounded-xl object-cover"
                />
                <div className="absolute -bottom-4 right-3 rounded-xl border border-white/15 bg-zinc-900 px-5 py-3 text-white shadow-lg dark:bg-white dark:text-black sm:-right-5">
                  <p className="text-2xl font-bold leading-none">4+</p>
                  <p className="mt-1 text-xs font-medium text-zinc-300 dark:text-zinc-700">
                    Years Experience
                  </p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-7">
              <SectionTitle
                align="left"
                badge="Who We Are"
                title="Helping Businesses Grow Through Social Media"
                description="At Social Upliftt, we help businesses build a strong online presence through creative content, branding, audience engagement and performance-driven social media strategies."
              />

              <ul className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-3">
                {aboutFeatures.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 rounded-lg border border-zinc-900/10 bg-white/50 px-3 py-2.5 text-xs font-medium text-zinc-800 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 sm:gap-3 sm:px-4 sm:py-3 sm:text-sm"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-zinc-900 dark:text-white sm:h-4.5 sm:w-4.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
