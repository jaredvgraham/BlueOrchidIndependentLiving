import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "../components/CtaBand";
import { OrchidMark } from "../components/OrchidMark";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { site } from "../lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${site.legalName}: independent living for seniors and veterans in ${site.location}, with meals, rooms, and a respectful everyday rhythm.`,
};

export default function AboutPage() {
  return (
    <main className="flex-1">
      <PageHero
        eyebrow="About Blue Orchid"
        title="A home for independence, not an institution"
        description="Blue Orchid Independent Living Facility was created for seniors and veterans who want steadiness, dignity, and company, without losing the freedom of everyday life."
      />

      <section className="bg-foam py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-12 md:grid-cols-[1fr_0.85fr] md:gap-16">
            <Reveal>
              <div className="prose-editorial max-w-2xl text-lg leading-relaxed text-muted">
                <p>
                  Choosing independent living is rarely a casual decision. It
                  often follows months of worry, family conversations, and the
                  quiet realization that home alone isn’t as safe or as
                  sustainable as it used to be.
                </p>
                <p>
                  Blue Orchid exists for that moment. We specialize in elderly
                  and veteran independent living in {site.location}. Residents
                  keep their independence while meals, companionship, and
                  optional activities create a reliable daily rhythm.
                </p>
                <p>
                  We keep our promises plain: shared and private rooms when
                  available, three meals served daily, and trips and activities
                  offered. The rest is conversation: listening to what someone
                  needs, and being honest when another setting might serve them
                  better.
                </p>
              </div>
            </Reveal>
            <Reveal delay={1}>
              <figure className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="/images/garden.jpg"
                  alt="Garden path and greenery, illustrative mood imagery"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/70 to-transparent px-5 py-4 text-xs tracking-wide text-white/80 uppercase">
                  Illustrative imagery
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="mb-4 text-sm tracking-[0.2em] text-orchid uppercase">
              Our focus
            </p>
            <h2 className="max-w-2xl font-display text-4xl leading-tight text-navy md:text-5xl">
              Seniors and veterans, first
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <Reveal delay={1}>
              <article className="border-t border-sky pt-6">
                <h3 className="font-display text-3xl text-navy">
                  Elderly independent living
                </h3>
                <p className="mt-4 leading-relaxed text-muted">
                  Aging well often means needing a little more structure, not
                  less respect. Blue Orchid is for older adults who still want
                  privacy, choice, and a familiar sense of home, with meals and
                  community woven into the week.
                </p>
              </article>
            </Reveal>
            <Reveal delay={2}>
              <article className="border-t border-sky pt-6">
                <h3 className="font-display text-3xl text-navy">
                  Veteran independent living
                </h3>
                <p className="mt-4 leading-relaxed text-muted">
                  We specialize in serving veterans alongside elderly residents.
                  That means clear communication with families, a calm
                  residential environment, and appreciation for the lives and
                  service that brought someone to this chapter.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-foam py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="mb-4 text-sm tracking-[0.2em] text-orchid uppercase">
              Honest boundaries
            </p>
            <h2 className="max-w-2xl font-display text-4xl leading-tight text-navy md:text-5xl">
              What independent living means here
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <Reveal delay={1}>
              <div className="atmosphere-panel h-full p-8 md:p-10">
                <h3 className="font-display text-2xl text-navy">A good fit when</h3>
                <ul className="mt-5 space-y-3 text-muted">
                  <li>Someone wants a residential setting with meals included</li>
                  <li>Private or shared room living feels appropriate</li>
                  <li>Companionship and optional activities matter</li>
                  <li>Families want a local Palm Bay option they can visit</li>
                </ul>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="h-full border border-sky p-8 md:p-10">
                <h3 className="font-display text-2xl text-navy">
                  Not the same as
                </h3>
                <ul className="mt-5 space-y-3 text-muted">
                  <li>A hospital, rehab center, or skilled nursing facility</li>
                  <li>A setting built primarily around medical treatment</li>
                  <li>A promise we can’t keep without seeing the person</li>
                </ul>
                <p className="mt-6 text-sm leading-relaxed text-muted">
                  If medical needs are the main concern, say so when you call.
                  We’ll help you think through whether independent living is the
                  right level of care.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="site-grain py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
          <Reveal>
            <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-sky text-orchid">
              <OrchidMark className="h-6 w-6" />
            </span>
            <h2 className="mt-6 font-display text-3xl text-navy md:text-4xl">
              Palm Bay is more than a pin on a map
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Living on {site.region} means warm weather and a quieter tempo.
              Blue Orchid is rooted here: local enough to visit, personal enough
              that a phone call still reaches a real conversation.
            </p>
            <p className="mt-8 text-sm text-muted">
              Want the next details?{" "}
              <Link
                href="/living"
                className="text-orchid underline-offset-4 hover:underline"
              >
                See living options
              </Link>{" "}
              or{" "}
              <Link
                href="/contact"
                className="text-orchid underline-offset-4 hover:underline"
              >
                get in touch
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Let’s talk about whether Blue Orchid is the right fit" />
    </main>
  );
}
