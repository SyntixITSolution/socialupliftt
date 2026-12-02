import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/Container";

interface PageHeaderProps {
  badge: string;
  title: string;
  description: string;
  currentPage: string;
}

export function PageHeader({
  badge,
  title,
  description,
  currentPage,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-zinc-900/10 pb-8 pt-22 dark:border-white/10 dark:bg-black sm:pb-10 sm:pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-8 h-64 w-64 rounded-full bg-white/40 blur-[100px] dark:bg-white/10"
      />
      <Container className="relative">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 sm:text-sm"
        >
          <Link
            href="/"
            className="transition-colors hover:text-zinc-950 dark:hover:text-white"
          >
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-semibold text-zinc-950 dark:text-white">
            {currentPage}
          </span>
        </nav>

        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-zinc-900/10 bg-white/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-700 backdrop-blur-md dark:border-white/15 dark:bg-white/5 dark:text-zinc-300">
            {badge}
          </span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400 sm:text-base sm:leading-7">
            {description}
          </p>
        </div>
      </Container>
    </section>
  );
}
