interface SectionTitleProps {
  badge?: string;
  title: string;
  subtitle?: string;
  description?: string;
  align?: "center" | "left";
}

export function SectionTitle({
  badge,
  title,
  subtitle,
  description,
  align = "center",
}: SectionTitleProps) {
  const isCentered = align === "center";
  const text = description ?? subtitle;

  return (
    <div className={isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left"}>
      {badge && (
        <span className="mb-3 inline-flex items-center rounded-full border border-zinc-900/10 bg-white/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-700 backdrop-blur-md dark:border-white/15 dark:bg-white/5 dark:text-zinc-300">
          {badge}
        </span>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
        {title}
      </h2>
      {text && (
        <p className="mt-2.5 text-sm leading-6 text-zinc-600 dark:text-zinc-400 sm:text-base">
          {text}
        </p>
      )}
    </div>
  );
}
