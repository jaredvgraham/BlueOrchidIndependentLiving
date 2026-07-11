"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site } from "../lib/site";
import { OrchidMark } from "./OrchidMark";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = !isHome || scrolled || open;
  const linkTone = solid ? "text-navy/80" : "text-white/90";
  const brandTone = solid ? "text-navy" : "text-white";

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`relative z-50 transition-all duration-500 ${
          solid
            ? "bg-[color-mix(in_srgb,var(--foam)_94%,transparent)] shadow-[0_1px_0_color-mix(in_srgb,var(--navy)_8%,transparent)] backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <Link
            href="/"
            className={`flex items-center gap-3 transition-colors ${brandTone}`}
            onClick={() => setOpen(false)}
          >
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full ${
                solid ? "bg-sky text-orchid" : "bg-white/15 text-white"
              }`}
            >
              <OrchidMark className="h-5 w-5 opacity-90" />
            </span>
            <span className="font-display text-lg leading-tight tracking-tight md:text-xl">
              {site.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm tracking-wide transition-opacity hover:opacity-70 ${linkTone} ${
                    active ? "opacity-100" : ""
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={site.phoneHref}
              className={`px-4 py-2 text-sm tracking-wide transition-colors ${
                solid
                  ? "bg-navy text-white hover:bg-navy-deep"
                  : "bg-white/95 text-navy hover:bg-white"
              }`}
            >
              Call Us
            </a>
          </nav>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className={`relative flex h-11 w-11 items-center justify-center md:hidden ${brandTone}`}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="relative block h-4 w-5">
              <span
                className={`absolute top-0 left-0 block h-0.5 w-5 origin-center bg-current transition-transform duration-300 ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute top-[7px] left-0 block h-0.5 w-5 bg-current transition-opacity duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 block h-0.5 w-5 origin-center bg-current transition-transform duration-300 ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`fixed inset-0 z-40 site-grain transition-[opacity,visibility] duration-300 md:hidden ${
          open
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col pt-24">
          <nav className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-6 pt-2">
            <p className="mb-6 text-xs tracking-[0.2em] text-orchid uppercase">
              Menu
            </p>
            <ul className="border-t border-sky/80">
              {navLinks.map((link, index) => {
                const active = pathname === link.href;
                return (
                  <li key={link.href} className="border-b border-sky/80">
                    <Link
                      href={link.href}
                      className="flex items-baseline justify-between gap-4 py-4"
                      onClick={() => setOpen(false)}
                    >
                      <span
                        className={`font-display text-[1.85rem] leading-none ${
                          active ? "text-orchid" : "text-navy"
                        }`}
                      >
                        {link.label}
                      </span>
                      <span className="font-display text-sm text-orchid/50">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="border-t border-sky/80 bg-white/70 px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] backdrop-blur-sm">
            <p className="text-sm leading-relaxed text-muted">
              Ask about rooms, meals, or scheduling a visit.
            </p>
            <div className="mt-4 grid gap-3">
              <Link
                href="/contact"
                className="bg-navy px-5 py-3.5 text-center text-sm tracking-wide text-white transition-colors hover:bg-navy-deep"
                onClick={() => setOpen(false)}
              >
                Send an inquiry
              </Link>
              <a
                href={site.phoneHref}
                className="border border-navy/15 bg-foam px-5 py-3.5 text-center text-sm tracking-wide text-navy transition-colors hover:border-orchid/40"
                onClick={() => setOpen(false)}
              >
                Call {site.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
