"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navLinks, siteConfig } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 12;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [closeMenu, menuOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4 sm:px-6">
      <div
        className={`pointer-events-auto flex w-full items-center justify-between gap-4 rounded-2xl border px-3.5 py-2 backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 md:w-fit md:justify-center md:gap-6 md:px-5 lg:gap-8 ${
          scrolled
            ? "border-zinc-900/12 bg-white/70 shadow-xl shadow-black/10 dark:border-white/15 dark:bg-zinc-950/75 dark:shadow-black/80"
            : "border-zinc-900/10 bg-white/50 shadow-lg shadow-black/5 dark:border-white/12 dark:bg-zinc-950/55 dark:shadow-black/60"
        }`}
      >
        {/* Brand */}
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="flex shrink-0 items-center gap-2 text-base font-bold tracking-tight text-zinc-950 transition-opacity hover:opacity-80 dark:text-white sm:text-lg"
        >
          <Image
            src="/logo.png"
            alt={`${siteConfig.name} logo`}
            width={30}
            height={30}
            priority
            className="h-7 w-7 rounded-lg object-cover shadow-xs"
          />
          <span>{siteConfig.name}</span>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.id}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap rounded-xl px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-zinc-900/10 font-semibold text-zinc-950 dark:bg-white/15 dark:text-white"
                    : "text-zinc-600 hover:bg-zinc-900/5 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
                }`}
              >
                {link.title}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden md:block">
            <ThemeToggle />
          </div>
          <Link
            href="/contact"
            className="hidden whitespace-nowrap rounded-xl bg-emerald-600 px-3.5 py-1.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-500 md:inline-flex"
          >
            Book Consultation
          </Link>

          {/* Mobile Menu Trigger (Right) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-900/10 bg-white/60 text-zinc-800 transition hover:bg-zinc-900/5 dark:border-white/12 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10 md:hidden"
          >
            {menuOpen ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="pointer-events-auto md:hidden">
          <div
            onClick={closeMenu}
            className="fixed inset-0 z-40"
            aria-hidden="true"
          />
          <div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            className="fixed right-3 top-20 z-50 w-52 rounded-2xl border border-zinc-900/10 bg-white/75 p-2 shadow-xl backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-zinc-950/85 dark:shadow-black/80 sm:top-[5.25rem]"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                      isActive
                        ? "bg-zinc-900/10 text-zinc-950 dark:bg-white/15 dark:text-white"
                        : "text-zinc-700 hover:bg-zinc-900/5 dark:text-zinc-300 dark:hover:bg-white/10"
                    }`}
                  >
                    <span>{link.title}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-zinc-900 dark:bg-white" aria-hidden="true" />
                    )}
                  </Link>
                );
              })}
              <div className="my-0.5 h-px bg-zinc-900/10 dark:bg-white/10" />
              <ThemeToggle showLabel />
              <Link
                href="/contact"
                onClick={closeMenu}
                className="mt-1 inline-flex items-center justify-center rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500"
              >
                Book Consultation
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
