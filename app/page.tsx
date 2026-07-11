import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "./components/CtaBand";
import { FaqList } from "./components/FaqList";
import { OrchidMark } from "./components/OrchidMark";
import { Reveal } from "./components/Reveal";
import { site } from "./lib/site";

const inclusions = [
  {
    title: "Shared and private rooms",
    body: "Choose the arrangement that fits the person and the budget. We’ll walk you through what’s available when you reach out.",
  },
  {
    title: "Three meals served daily",
    body: "Breakfast, lunch, and dinner anchor the day, so residents spend less energy on meal planning and more on living.",
  },
  {
    title: "Trips and activities",
    body: "Outings and activities are offered to keep the week from becoming only routine, with companionship, movement, and something to look forward to.",
  },
  {
    title: "A Palm Bay home base",
    body: "Life on Florida’s Space Coast: a quieter pace, warm weather, and a residential setting meant for everyday independent living.",
  },
];

const audiences = [
  {
    title: "Seniors seeking steadiness",
    body: "Older adults who want a supportive place to live without giving up dignity, privacy, or the freedom of independent living.",
  },
  {
    title: "Veterans and their families",
    body: "We specialize in elderly and veteran independent living, honoring service with a calm home and clear, respectful communication.",
  },
  {
    title: "Families exploring options",
    body: "Adult children and spouses looking for a practical next step: rooms, meals, activities, and a real conversation about fit.",
  },
];

const steps = [
  {
    step: "01",
    title: "Reach out",
    body: "Call or email with who you’re asking for, room preference if you have one, and any timing questions.",
  },
  {
    step: "02",
    title: "Learn what’s available",
    body: "We’ll share current openings, answer questions about daily life, and help you compare private vs. shared living.",
  },
  {
    step: "03",
    title: "Visit when you’re ready",
    body: "Seeing the home in person is the honest way to decide. Photos online can’t replace a walkthrough and a conversation.",
  },
  {
    step: "04",
    title: "Decide with clarity",
    body: "No pressure theater, just enough information to know whether Blue Orchid matches what your family needs.",
  },
];

export default function Home() {
  return (
    <main className="flex-1">
      <section className="relative min-h-[100svh] overflow-hidden">
        <Image
          src="/images/palms.jpg"
          alt="Palm trees and Florida coastal light, illustrative of Palm Bay’s climate and setting"
          fill
          priority
          className="animate-hero-image object-cover object-center"
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:justify-center md:px-8 md:pb-24 md:pt-24">
          <div className="max-w-2xl">
            <div className="animate-fade-up mb-6 flex items-center gap-3">
              <OrchidMark className="animate-soft-float h-8 w-8 text-white/90" />
              <span className="text-sm tracking-[0.22em] text-white/80 uppercase">
                {site.location}
              </span>
            </div>

            <h1 className="animate-fade-up font-display text-[clamp(2.75rem,8vw,5.5rem)] leading-[0.95] font-medium tracking-tight text-white">
              Blue Orchid
              <span className="mt-2 block text-[0.52em] font-normal tracking-normal text-white/90">
                Independent Living Facility
              </span>
            </h1>

            <div className="brand-underline mt-5 h-px w-28 bg-sand/80" />

            <p
              className="animate-fade-up mt-7 max-w-lg text-lg leading-relaxed text-white/85 md:text-xl"
              style={{ animationDelay: "0.15s" }}
            >
              A calm, residential place for elderly and veteran independent
              living, with meals included, rooms available, and a community that
              respects everyday freedom.
            </p>

            <div
              className="animate-fade-up mt-10 flex flex-wrap gap-4"
              style={{ animationDelay: "0.28s" }}
            >
              <a
                href={site.phoneHref}
                className="bg-white px-7 py-3.5 text-sm tracking-wide text-navy transition-colors hover:bg-sky"
              >
                Call {site.phone}
              </a>
              <Link
                href="/about"
                className="border border-white/40 px-7 py-3.5 text-sm tracking-wide text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Learn who we are
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="site-grain py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
            <Reveal>
              <p className="mb-4 text-sm tracking-[0.2em] text-orchid uppercase">
                Who we are
              </p>
              <h2 className="font-display text-4xl leading-tight text-navy md:text-5xl">
                Independent living, spoken plainly
              </h2>
            </Reveal>
            <Reveal delay={1}>
              <div className="prose-editorial text-lg leading-relaxed text-muted">
                <p>
                  Blue Orchid Independent Living Facility serves seniors and
                  veterans in {site.location}. The goal is straightforward: a
                  stable place to live with meals, companionship, and optional
                  activities, without turning daily life into an institution.
                </p>
                <p>
                  Families often arrive with hard questions. What level of
                  support is needed? Is a private room better than shared? Will
                  Mom or Dad still feel like themselves? We answer those
                  questions honestly, share what’s available, and invite you to
                  visit so you can judge the home with your own eyes.
                </p>
                <p>
                  <Link
                    href="/about"
                    className="text-orchid underline-offset-4 hover:underline"
                  >
                    Read more about our approach
                  </Link>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-foam py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="mb-4 text-sm tracking-[0.2em] text-orchid uppercase">
              What’s included
            </p>
            <h2 className="max-w-2xl font-display text-4xl leading-tight text-navy md:text-5xl">
              The essentials of daily life, taken care of
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              Independent living works best when the basics are reliable. Here’s
              what Blue Orchid is built around, with details you can dig into on our
              Living and Daily Life pages.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2">
            {inclusions.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index < 3 ? ((index + 1) as 1 | 2 | 3) : undefined}
              >
                <article className="border-t border-sky pt-6">
                  <h3 className="font-display text-2xl text-navy md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-12 flex flex-wrap gap-6 text-sm">
              <Link
                href="/living"
                className="text-orchid underline-offset-4 hover:underline"
              >
                Explore room options
              </Link>
              <Link
                href="/daily-life"
                className="text-orchid underline-offset-4 hover:underline"
              >
                See daily life
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-deep py-24 text-white md:py-32">
        <div className="pointer-events-none absolute -left-16 bottom-0 opacity-[0.07]">
          <OrchidMark className="h-80 w-80" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="mb-4 text-sm tracking-[0.2em] text-orchid-soft uppercase">
              Who it’s for
            </p>
            <h2 className="max-w-2xl font-display text-4xl leading-tight md:text-5xl">
              Built for seniors, veterans, and the families who love them
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {audiences.map((item, index) => (
              <Reveal
                key={item.title}
                delay={(index + 1) as 1 | 2 | 3}
              >
                <article>
                  <p className="text-sm tracking-[0.16em] text-orchid-soft uppercase">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 font-display text-2xl">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/65">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl items-end gap-10 px-5 md:grid-cols-[1fr_0.9fr] md:gap-16 md:px-8">
          <Reveal>
            <p className="mb-4 text-sm tracking-[0.2em] text-orchid uppercase">
              Place
            </p>
            <h2 className="font-display text-4xl leading-tight text-navy md:text-5xl">
              Palm Bay living, with room to breathe
            </h2>
            <div className="prose-editorial mt-6 max-w-xl text-lg leading-relaxed text-muted">
              <p>
                {site.location} sits on {site.region}, with sunshine, palms, and a
                steadier pace than the state’s busier corridors. Blue Orchid is
                a local independent living home for people who want that
                climate and that calm, without giving up structure and
                companionship.
              </p>
              <p>
                We don’t pretend a website can replace a visit. Use these pages
                to understand what we offer; then come see the residence and
                decide with confidence.
              </p>
            </div>
          </Reveal>
          <Reveal delay={1}>
            <figure className="relative aspect-[4/5] overflow-hidden md:aspect-[5/6]">
              <Image
                src="/images/florida.jpg"
                alt="Florida shoreline under open sky, illustrative of the region’s setting"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/70 to-transparent px-5 py-4 text-xs tracking-wide text-white/80 uppercase">
                Illustrative imagery · {site.region}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="bg-foam py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="mb-4 text-sm tracking-[0.2em] text-orchid uppercase">
              Getting started
            </p>
            <h2 className="max-w-2xl font-display text-4xl leading-tight text-navy md:text-5xl">
              A clear path from first call to visit
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((item, index) => (
              <Reveal
                key={item.step}
                delay={index < 3 ? ((index + 1) as 1 | 2 | 3) : undefined}
              >
                <article className="h-full border-t border-sky pt-6">
                  <p className="font-display text-3xl text-orchid/80">
                    {item.step}
                  </p>
                  <h3 className="mt-3 font-display text-2xl text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="site-grain py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="mb-4 text-sm tracking-[0.2em] text-orchid uppercase">
              Common questions
            </p>
            <h2 className="max-w-2xl font-display text-4xl leading-tight text-navy md:text-5xl">
              Answers families usually need first
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              Straight talk about rooms, meals, visits, and what independent
              living is, and isn’t.
            </p>
          </Reveal>
          <div className="mt-12">
            <FaqList limit={5} />
          </div>
          <Reveal>
            <p className="mt-8 text-sm text-muted">
              Still deciding?{" "}
              <Link
                href="/contact"
                className="text-orchid underline-offset-4 hover:underline"
              >
                Ask us anything
              </Link>{" "}
              or call{" "}
              <a
                href={site.phoneHref}
                className="text-orchid underline-offset-4 hover:underline"
              >
                {site.phone}
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
