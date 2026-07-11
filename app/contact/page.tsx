import type { Metadata } from "next";
import { ContactForm } from "../components/ContactForm";
import { FaqList } from "../components/FaqList";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { site } from "../lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.legalName} in ${site.location}. Call ${site.phone} or email ${site.email} to ask about availability, rooms, or a visit.`,
};

export default function ContactPage() {
  return (
    <main className="flex-1">
      <PageHero
        eyebrow="Contact"
        title="Call, email, or send an inquiry"
        description="Tell us who you’re asking for, what kind of room you’re considering, and any timing questions. We’ll help with availability and next steps."
      />

      <section className="bg-foam py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 md:grid-cols-[0.85fr_1.15fr] md:gap-20 md:px-8">
          <Reveal>
            <div className="space-y-10">
              <div>
                <p className="text-sm tracking-[0.18em] text-muted uppercase">
                  Phone
                </p>
                <a
                  href={site.phoneHref}
                  className="mt-2 block font-display text-3xl text-navy transition-colors hover:text-orchid md:text-4xl"
                >
                  {site.phone}
                </a>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  The fastest way to ask about openings or schedule a visit.
                </p>
              </div>

              <div>
                <p className="text-sm tracking-[0.18em] text-muted uppercase">
                  Email
                </p>
                <a
                  href={site.emailHref}
                  className="mt-2 block break-all text-lg text-navy transition-colors hover:text-orchid"
                >
                  {site.email}
                </a>
              </div>

              <div>
                <p className="text-sm tracking-[0.18em] text-muted uppercase">
                  Location
                </p>
                <p className="mt-2 text-lg text-navy">{site.location}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Prefer to see the home before deciding? Ask about a visit when
                  you reach out. Website photos are illustrative of lifestyle
                  and region, not a substitute for walking through the residence.
                </p>
              </div>

              <div className="border-t border-sky pt-8">
                <h2 className="font-display text-2xl text-navy">
                  What to expect when you call
                </h2>
                <ul className="mt-4 space-y-3 text-muted">
                  <li>We’ll ask who the living arrangement is for</li>
                  <li>We’ll talk through private vs. shared preferences</li>
                  <li>We’ll share what’s currently available</li>
                  <li>We’ll help you plan a visit if that feels right</li>
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="border border-sky bg-white p-6 md:p-10">
              <h2 className="font-display text-3xl text-navy">Inquiry form</h2>
              <p className="mt-3 text-muted">
                Send a message and we’ll deliver it to Blue Orchid by email.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="mb-4 text-sm tracking-[0.2em] text-orchid uppercase">
              Before you write
            </p>
            <h2 className="max-w-2xl font-display text-4xl leading-tight text-navy md:text-5xl">
              Helpful details to include
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              "Whether you’re asking for yourself, a parent, or another family member",
              "Private room, shared room, or still deciding",
              "Any timing, whether soon, later this year, or just exploring",
            ].map((item, index) => (
              <Reveal
                key={item}
                delay={(index + 1) as 1 | 2 | 3}
              >
                <article className="border-t border-sky pt-5">
                  <p className="font-display text-xl text-orchid">
                    0{index + 1}
                  </p>
                  <p className="mt-3 leading-relaxed text-muted">{item}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-foam py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="mb-4 text-sm tracking-[0.2em] text-orchid uppercase">
              FAQ
            </p>
            <h2 className="max-w-2xl font-display text-4xl leading-tight text-navy md:text-5xl">
              Quick answers while you decide
            </h2>
          </Reveal>
          <div className="mt-12">
            <FaqList />
          </div>
        </div>
      </section>
    </main>
  );
}
