import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "../components/CtaBand";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { site } from "../lib/site";

export const metadata: Metadata = {
  title: "Daily Life",
  description: `Three meals daily, trips, and activities at ${site.legalName}. A look at the everyday rhythm of independent living in ${site.location}.`,
};

const dayRhythm = [
  {
    time: "Morning",
    title: "Breakfast and an easy start",
    body: "The day begins with a served breakfast and the freedom to settle into personal routines like reading, resting, calling family, or simply enjoying a quieter morning.",
  },
  {
    time: "Midday",
    title: "Lunch and connection",
    body: "A midday meal keeps energy steady. For many residents, shared mealtimes are also the day’s natural social anchor.",
  },
  {
    time: "Afternoon",
    title: "Rest, hobbies, or an outing",
    body: "Some afternoons are quiet. Others include trips or activities when offered, something to look forward to beyond the four walls of a room.",
  },
  {
    time: "Evening",
    title: "Dinner and winding down",
    body: "Dinner closes the day’s meal rhythm. Evenings are for rest, conversation, and the comfort of knowing tomorrow’s basics are already planned.",
  },
];

export default function DailyLifePage() {
  return (
    <main className="flex-1">
      <PageHero
        eyebrow="Daily life"
        title="Meals, rhythm, and reasons to leave the room"
        description="Independent living works best when the day has shape. At Blue Orchid, three meals are served daily, and trips and activities are offered so the week feels lived-in, not only scheduled."
      />

      <section className="bg-foam py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <Reveal>
              <p className="mb-4 text-sm tracking-[0.2em] text-orchid uppercase">
                Meals
              </p>
              <h2 className="font-display text-4xl leading-tight text-navy md:text-5xl">
                Three meals, served daily
              </h2>
              <div className="prose-editorial mt-6 text-lg leading-relaxed text-muted">
                <p>
                  Cooking for one can become exhausting. Shopping can become
                  risky. Skipping meals can become a habit nobody notices until
                  it matters.
                </p>
                <p>
                  That’s why meals are central here: breakfast, lunch, and
                  dinner, served daily. The point isn’t restaurant theater. It’s
                  reliability. Residents and families get the relief of knowing
                  nourishment isn’t left to chance.
                </p>
              </div>
            </Reveal>
            <Reveal delay={1}>
              <div className="atmosphere-panel flex h-full flex-col justify-between p-8 md:p-10">
                <div>
                  <h3 className="font-display text-2xl text-navy">
                    What families often tell us matters
                  </h3>
                  <ul className="mt-6 space-y-4 text-muted">
                    <li>A predictable meal schedule</li>
                    <li>Less pressure on aging parents to cook alone</li>
                    <li>Natural moments for conversation</li>
                    <li>One less daily logistics problem for adult children</li>
                  </ul>
                </div>
                <p className="mt-10 text-sm text-muted">
                  Specific menus and timings can be discussed when you inquire
                  or visit.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="mb-4 text-sm tracking-[0.2em] text-orchid uppercase">
              A sample rhythm
            </p>
            <h2 className="max-w-2xl font-display text-4xl leading-tight text-navy md:text-5xl">
              What a day can feel like
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              Every resident’s day is their own. This is a general picture of
              how meals and optional activities can shape the week, not a rigid
              institutional timetable.
            </p>
          </Reveal>

          <div className="mt-14 space-y-0">
            {dayRhythm.map((block, index) => (
              <Reveal
                key={block.time}
                delay={index < 3 ? ((index + 1) as 1 | 2 | 3) : undefined}
              >
                <article className="grid gap-4 border-t border-sky py-8 md:grid-cols-[140px_1fr] md:gap-10 md:py-10">
                  <p className="text-sm tracking-[0.18em] text-orchid uppercase">
                    {block.time}
                  </p>
                  <div>
                    <h3 className="font-display text-2xl text-navy md:text-3xl">
                      {block.title}
                    </h3>
                    <p className="mt-3 max-w-3xl leading-relaxed text-muted">
                      {block.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-foam py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:px-8">
          <Reveal>
            <figure className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/garden.jpg"
                alt="Outdoor greenery suggesting leisure and fresh air, illustrative"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/70 to-transparent px-5 py-4 text-xs tracking-wide text-white/80 uppercase">
                Illustrative imagery
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={1}>
            <p className="mb-4 text-sm tracking-[0.2em] text-orchid uppercase">
              Trips &amp; activities
            </p>
            <h2 className="font-display text-4xl leading-tight text-navy md:text-5xl">
              Something beyond the routine
            </h2>
            <div className="prose-editorial mt-6 text-lg leading-relaxed text-muted">
              <p>
                Loneliness is one of the quiet risks of aging at home alone.
                Trips and activities don’t solve everything, but they give the
                week texture: places to go, people to see, and a reason to get
                ready in the morning.
              </p>
              <p>
                Offerings can vary, so we don’t publish a fake calendar online.
                When you call, ask what’s coming up. When you visit, ask how
                residents usually spend afternoons and weekends.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="site-grain py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <Reveal>
            <p className="mb-4 text-sm tracking-[0.2em] text-orchid uppercase">
              Companionship
            </p>
            <h2 className="font-display text-4xl leading-tight text-navy md:text-5xl">
              Independence doesn’t have to mean isolation
            </h2>
            <div className="prose-editorial mt-6 text-lg leading-relaxed text-muted">
              <p>
                Blue Orchid is independent living, not constant supervision, and
                not a social club with a brochure full of promises. The aim is
                simpler: a place where someone can live with dignity, eat
                regularly, and still have people around.
              </p>
              <p>
                If that balance is what your family is looking for in{" "}
                {site.location}, we’d like to hear from you.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Ask what a week at Blue Orchid can look like" />
    </main>
  );
}
