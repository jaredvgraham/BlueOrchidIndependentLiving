import { OrchidMark } from "./OrchidMark";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="site-grain relative overflow-hidden border-b border-sky/60 pt-28 pb-16 md:pt-36 md:pb-20">
      <div className="pointer-events-none absolute top-16 right-8 opacity-[0.06] md:right-20">
        <OrchidMark className="h-48 w-48 text-navy md:h-64 md:w-64" />
      </div>
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-5 flex items-center gap-3 text-orchid">
          <OrchidMark className="h-5 w-5" />
          <p className="text-sm tracking-[0.2em] uppercase">{eyebrow}</p>
        </div>
        <h1 className="max-w-3xl font-display text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.05] font-medium tracking-tight text-navy">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
          {description}
        </p>
      </div>
    </section>
  );
}
