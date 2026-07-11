import Link from "next/link";
import { navLinks, site } from "../lib/site";
import { OrchidMark } from "./OrchidMark";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.2fr_1fr_1fr] md:px-8">
        <div>
          <div className="flex items-center gap-3">
            <OrchidMark className="h-7 w-7 text-orchid-soft" />
            <p className="font-display text-2xl">{site.name}</p>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/55">
            {site.legalName}
            <br />
            {site.location}
          </p>
          <p className="mt-6 max-w-sm text-xs leading-relaxed text-white/40">
            Photos on this site are representative of lifestyle and location.
            They are not photographs of the Blue Orchid residence. We welcome
            you to visit and see the home for yourself.
          </p>
        </div>

        <div>
          <p className="text-xs tracking-[0.18em] text-white/45 uppercase">
            Explore
          </p>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            {navLinks.map((link) => (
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

        <div>
          <p className="text-xs tracking-[0.18em] text-white/45 uppercase">
            Contact
          </p>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li>
              <a
                href={site.phoneHref}
                className="transition-colors hover:text-white"
              >
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={site.emailHref}
                className="break-all transition-colors hover:text-white"
              >
                {site.email}
              </a>
            </li>
            <li>{site.location}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-white/35 md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © {new Date().getFullYear()} {site.legalName}
          </p>
          <p>Independent living · Seniors &amp; veterans · {site.location}</p>
        </div>
      </div>
    </footer>
  );
}
