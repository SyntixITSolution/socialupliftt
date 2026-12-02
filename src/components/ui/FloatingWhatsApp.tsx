import { MessageCircle } from "lucide-react";

import { siteConfig } from "@/data/site";

export function FloatingWhatsApp() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappMessage,
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="biz-card fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full px-3.5 py-2.5 text-xs font-semibold text-zinc-900 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-500/40 dark:text-white"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xs">
        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
