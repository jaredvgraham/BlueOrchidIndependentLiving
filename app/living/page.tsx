import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "../components/CtaBand";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { site } from "../lib/site";

export const metadata: Metadata = {
  title: "Living Options",
  description: `Shared and private rooms at ${site.legalName} in ${site.location}. Learn what’s typically included and what to ask on a visit.`,
};

const roomTypes = [
  {
    title: "Private rooms",
    summary: "A quieter space of your own",
    points: [
      "Best when privacy and personal quiet matter most",
      "Still part of shared meals and community life",
      "A strong option for residents who like their own rhythm",
      "Ask about current openings, since availability changes",
    ],
  },
  {
    title: "Shared rooms",
    summary: "Companionship built into the living arrangement",
    points: [
      "Often a more approachable option for families budgeting carefully",
      "Useful when company in the room feels reassuring, not intrusive",
      "Still includes the same daily meal rhythm and community offerings",
      "We’ll help you understand fit before anyone commits",
    ],
  },
];

const visitQuestions = [
  "What’s currently available for private vs. shared rooms?",
  "What does a typical weekday look like, from breakfast through evening?",
  "How are trips and activities planned, and how often?",
  "What should a resident bring on move-in day?",
  "How do families stay in touch and visit?",
  "Is independent living the right level for the person’s current needs?",
];

export default function LivingPage() {
  return (
    <main className="flex-1">
      <PageHero
        eyebrow="Living options"
        title="Shared and private rooms, chosen with care"
        description="Room choice is personal. Some people want quiet and a door that closes; others prefer company close by. Blue Orchid offers both shared and private rooms when available."
      />

      <section className="bg-foam py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <div className="prose-editorial max-w-3xl text-lg leading-relaxed text-muted">
              <p>
                We don’t stage luxury hotel photos and call them “our rooms.”
                What matters is whether the arrangement fits the person: sleep,
                storage, privacy, and how they’ll spend mornings and evenings.
              </p>
              <p>
                When you reach out, tell us whether you’re leaning private or
                shared. We’ll share what’s open and help you compare without
                pressure.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {roomTypes.map((room, index) => (
              <Reveal
                key={room.title}
                delay={(index + 1) as 1 | 2}
              >
                <article className="h-full border border-sky bg-white p-8 md:p-10">
                  <p className="text-sm tracking-[0.18em] text-orchid uppercase">
                    Option 0{index + 1}
                  </p>
                  <h2 className="mt-3 font-display text-3xl text-navy md:text-4xl">
                    {room.title}
                  </h2>
                  <p className="mt-3 text-lg text-muted">{room.summary}</p>
                  <ul className="mt-8 space-y-3 border-t border-sky pt-6 text-muted">
                    {room.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orchid" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-deep py-20 text-white md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="mb-4 text-sm tracking-[0.2em] text-orchid-soft uppercase">
              Typically part of life here
            </p>
            <h2 className="max-w-2xl font-display text-4xl leading-tight md:text-5xl">
              More than a bed and a key
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Meals",
                body: "Three meals served daily, structure that frees residents from constant cooking and grocery planning.",
              },
              {
                title: "Community",
                body: "Shared spaces and shared time matter. Independent living still benefits from friendly faces and conversation.",
              },
              {
                title: "Activities",
                body: "Trips and activities are offered so the calendar has more than meals alone. Ask what’s planned when you inquire.",
              },
            ].map((item, index) => (
              <Reveal
                key={item.title}
                delay={(index + 1) as 1 | 2 | 3}
              >
                <article className="border-t border-white/15 pt-6">
                  <h3 className="font-display text-2xl">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/65">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="mt-12 text-sm text-white/55">
              Want the day-to-day picture?{" "}
              <Link
                href="/daily-life"
                className="text-orchid-soft underline-offset-4 hover:underline"
              >
                Read about daily life
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <Reveal>
              <p className="mb-4 text-sm tracking-[0.2em] text-orchid uppercase">
                On a visit
              </p>
              <h2 className="font-display text-4xl leading-tight text-navy md:text-5xl">
                Questions worth asking in person
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                A website can explain the offer. A visit shows the feel. Bring
                these questions, or simply call first and we’ll help you prepare.
              </p>
            </Reveal>
            <Reveal delay={1}>
              <ol className="space-y-4">
                {visitQuestions.map((question, index) => (
                  <li
                    key={question}
                    className="flex gap-4 border-t border-sky pt-4 first:border-t-0 first:pt-0"
                  >
                    <span className="font-display text-xl text-orchid">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-lg text-navy">{question}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title="Ask about current room availability"
        description={`Call ${site.phone} or send an inquiry. We’ll tell you what’s open, answer room questions, and help you schedule a visit when you’re ready.`}
      />
    </main>
  );
}
