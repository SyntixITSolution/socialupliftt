import { Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { footerLinks, siteConfig } from "@/data/site";

const socialIcons = {
  Instagram,
  WhatsApp: MessageCircle,
} as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-900/10 bg-black text-zinc-400 dark:border-white/10">
      <Container className="py-10 sm:py-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-8">
          {/* Brand & Direct Contact */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/logo.png"
                alt={siteConfig.name}
                width={36}
                height={36}
                className="h-9 w-9 rounded-lg object-cover"
              />
              <span className="text-lg font-bold text-white sm:text-xl">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-xs leading-5 text-slate-400 sm:mt-4 sm:text-sm sm:leading-6">
              Full-service social media and digital marketing agency helping
              businesses generate leads, build authority, and scale online.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-2 text-xs text-slate-400 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
                <span>{siteConfig.phone}</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 truncate hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
                <span className="truncate">{siteConfig.email}</span>
              </a>
              <p className="flex items-center gap-2 sm:col-span-2 lg:col-span-1">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
                <span>
                  {siteConfig.location} · {siteConfig.hours}
                </span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white sm:mb-4 sm:text-sm">
              Company
            </h3>
            <ul className="space-y-2 text-xs text-slate-400 sm:space-y-2.5 sm:text-sm">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white sm:mb-4 sm:text-sm">
              Services
            </h3>
            <ul className="space-y-2 text-xs text-slate-400 sm:space-y-2.5 sm:text-sm">
              {footerLinks.services.map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="transition-colors hover:text-white"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div className="col-span-2 flex flex-col justify-between gap-4 border-t border-slate-800/80 pt-6 sm:flex-row sm:items-center lg:col-span-1 lg:flex-col lg:items-start lg:justify-start lg:border-t-0 lg:pt-0">
            <div>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-white sm:mb-3 sm:text-sm">
                Connect
              </h3>
              <p className="text-xs text-slate-400 sm:text-sm">
                Follow our latest client campaigns and agency updates.
              </p>
            </div>
            <div className="flex gap-3" aria-label="Social platforms">
              {footerLinks.socials.map((item) => {
                const Icon = socialIcons[item.name as keyof typeof socialIcons];
                const isExternal = item.url.startsWith("http");
                return isExternal ? (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    title={item.name}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
                  >
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    key={item.name}
                    href={item.url}
                    aria-label={item.name}
                    title={item.name}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
                  >
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-slate-800/80">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-xs text-slate-500 sm:flex-row sm:text-sm">
          <p>
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p>Social Media &amp; Digital Marketing Agency · India</p>
        </Container>
      </div>
    </footer>
  );
}
