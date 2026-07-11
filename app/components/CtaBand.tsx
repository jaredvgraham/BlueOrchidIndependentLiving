import Link from "next/link";
import { site } from "../lib/site";
import { Reveal } from "./Reveal";

type CtaBandProps = {
  title?: string;
  description?: string;
};

export function CtaBand({
  title = "Ready to talk through the next step?",
  description = "Call or email with questions about rooms, meals, activities, or scheduling a visit. We’ll help you understand what’s available and whether Blue Orchid is the right fit.",
}: CtaBandProps) {
  return (
    <section className="bg-navy-deep py-20 text-white md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl leading-tight md:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/70">
              {description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={site.phoneHref}
                className="bg-white px-7 py-3.5 text-sm tracking-wide text-navy transition-colors hover:bg-sky"
              >
                Call {site.phone}
              </a>
              <Link
                href="/contact"
                className="border border-white/35 px-7 py-3.5 text-sm tracking-wide text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Send an inquiry
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
