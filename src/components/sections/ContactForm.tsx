"use client";

import { MessageCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { pricingPlans, siteConfig } from "@/data/site";

interface ContactFormProps {
  defaultPlan?: string;
}

export function ContactForm({ defaultPlan = "" }: ContactFormProps) {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [plan, setPlan] = useState(defaultPlan || pricingPlans[2].title);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = [
      `Hello Social Upliftt!`,
      `Name: ${name}`,
      business ? `Business: ${business}` : null,
      `Interested Plan: ${plan}`,
      message ? `Details: ${message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="biz-card rounded-2xl p-6 sm:p-8">
      <h2 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
        Request a Business Consultation
      </h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        Fill in your business details below to start a direct consultation with
        our strategy team on WhatsApp.
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rahul Sharma"
            className="w-full rounded-xl border border-zinc-900/15 bg-white/70 px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-white/15 dark:bg-black/60 dark:text-white dark:focus:border-white"
          />
        </div>

        <div>
          <label
            htmlFor="contact-business"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300"
          >
            Company / Brand Name
          </label>
          <input
            id="contact-business"
            type="text"
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            placeholder="e.g. Urban Fitness Studio"
            className="w-full rounded-xl border border-zinc-900/15 bg-white/70 px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-white/15 dark:bg-black/60 dark:text-white dark:focus:border-white"
          />
        </div>

        <div>
          <label
            htmlFor="contact-plan"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300"
          >
            Select Package
          </label>
          <select
            id="contact-plan"
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            className="w-full rounded-xl border border-zinc-900/15 bg-white/70 px-4 py-3 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none dark:border-white/15 dark:bg-black/60 dark:text-white dark:focus:border-white"
          >
            {pricingPlans.map((p) => (
              <option key={p.id} value={p.title}>
                {p.title} ({p.offerPrice ?? p.price})
              </option>
            ))}
            <option value="Custom Enterprise Strategy">Custom Enterprise Strategy</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300"
          >
            Business Goals
          </label>
          <textarea
            id="contact-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your lead generation, Meta Ads, or content goals..."
            className="w-full rounded-xl border border-zinc-900/15 bg-white/70 px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-white/15 dark:bg-black/60 dark:text-white dark:focus:border-white"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition-colors hover:bg-emerald-500"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Submit &amp; Continue on WhatsApp</span>
        </button>

        {submitted && (
          <p className="flex items-center justify-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            WhatsApp opened with your consultation details.
          </p>
        )}
      </div>
    </form>
  );
}
