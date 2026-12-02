import { Building2 } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { industriesServed } from "@/data/site";

export function IndustriesStrip() {
  return (
    <section className="border-b border-zinc-900/10 bg-zinc-900/[0.03] py-5 dark:border-white/10 dark:bg-black sm:py-6">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 lg:flex-row">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
            <Building2 className="h-4 w-4 text-zinc-800 dark:text-zinc-200" aria-hidden="true" />
            <span>Industries We Scale</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {industriesServed.map((industry) => (
              <span
                key={industry}
                className="biz-card rounded-lg px-3.5 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 sm:text-sm"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
