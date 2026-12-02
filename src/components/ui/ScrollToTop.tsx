"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className="biz-card fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full text-zinc-900 transition-all duration-200 hover:-translate-y-1 dark:text-zinc-100"
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
