import { Quote, Star } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { testimonials } from "@/data/site";

export function Testimonials() {
  return (
    <section className="py-10 sm:py-14">
      <Container>
        <SectionTitle
          badge="Client Reviews"
          title="What Business Owners Say"
          subtitle="Feedback from brands growing their presence and inquiries with Social Upliftt."
        />

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal
              key={item.id}
              delayMs={index * 70}
              className={index === 2 ? "col-span-2 md:col-span-1" : ""}
            >
              <article className="biz-card flex h-full flex-col rounded-xl p-4 sm:rounded-2xl sm:p-5">
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-0.5 text-zinc-900 dark:text-white"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="h-4 w-4 text-zinc-400 dark:text-zinc-600" aria-hidden="true" />
                </div>

                <p className="mt-3.5 flex-1 text-xs leading-5 text-zinc-600 dark:text-zinc-300 sm:mt-4 sm:text-sm sm:leading-6">
                  &ldquo;{item.review}&rdquo;
                </p>

                <div className="mt-4 border-t border-zinc-900/10 pt-3 dark:border-white/10 sm:mt-5">
                  <p className="text-sm font-bold text-zinc-950 dark:text-white">
                    {item.name}
                  </p>
                  <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    {item.company}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
