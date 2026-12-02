import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";

import { ContactForm } from "@/components/sections/ContactForm";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { contactInfo, siteConfig, type ContactInfoItem } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Social Upliftt via phone, email, or WhatsApp for a free business social media consultation.",
  alternates: { canonical: "/contact" },
};

const contactIcons: Record<ContactInfoItem["iconName"], typeof Phone> = {
  phone: Phone,
  mail: Mail,
  mapPin: MapPin,
  clock: Clock,
};

interface ContactPageProps {
  searchParams: Promise<{ plan?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { plan } = await searchParams;
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappMessage,
  )}`;

  return (
    <>
      <PageHeader
        badge="Contact Us"
        title="Schedule Your Free Strategy Consultation"
        description="Have questions about our services or pricing? Send us an inquiry or connect directly with our team on WhatsApp."
        currentPage="Contact"
      />

      <section className="py-10 sm:py-14">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Direct Contact Info + Quick WhatsApp */}
            <div className="space-y-4 lg:col-span-5">
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-1">
                {contactInfo.map((item, idx) => {
                  const Icon = contactIcons[item.iconName];
                  const inner = (
                    <>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-900/10 bg-zinc-900/5 text-zinc-900 dark:border-white/15 dark:bg-white/10 dark:text-white sm:h-12 sm:w-12">
                        <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5" aria-hidden="true" />
                      </div>
                      <div className="w-full min-w-0">
                        <h2 className="text-xs font-bold text-zinc-950 dark:text-white sm:text-base">
                          {item.title}
                        </h2>
                        <p className="break-all text-xs text-zinc-600 dark:text-zinc-400 sm:break-words sm:text-sm">
                          {item.value}
                        </p>
                      </div>
                    </>
                  );

                  return (
                    <Reveal key={item.id} delayMs={idx * 45}>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="biz-card flex h-full flex-col items-start gap-2.5 rounded-xl p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 dark:hover:border-blue-500/40 sm:flex-row sm:items-center sm:gap-4 sm:p-5"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="biz-card flex h-full flex-col items-start gap-2.5 rounded-xl p-3.5 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
                          {inner}
                        </div>
                      )}
                    </Reveal>
                  );
                })}
              </div>

              <Reveal delayMs={200}>
                <div className="biz-card rounded-xl p-5">
                  <h2 className="text-sm font-bold text-zinc-950 dark:text-white">
                    What Happens in Your 15-Min Strategy Call
                  </h2>
                  <ul className="mt-3 space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span>Quick audit of your Instagram, Facebook &amp; ad funnel</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span>Competitor gap &amp; content opportunity breakdown</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span>Custom monthly growth plan tailored to your budget</span>
                    </li>
                  </ul>
                </div>
              </Reveal>

              <Reveal delayMs={240}>
                <div className="biz-card rounded-xl p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="font-bold text-slate-900 dark:text-white">
                        Direct WhatsApp Desk
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Fast response during business hours
                      </p>
                    </div>
                  </div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right: Consultation Form */}
            <div className="lg:col-span-7">
              <Reveal delayMs={80}>
                <ContactForm defaultPlan={plan} />
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
