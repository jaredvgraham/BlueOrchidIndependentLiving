import { faqs } from "../lib/site";
import { Reveal } from "./Reveal";

type FaqListProps = {
  limit?: number;
};

export function FaqList({ limit }: FaqListProps) {
  const items = typeof limit === "number" ? faqs.slice(0, limit) : faqs;

  return (
    <div className="divide-y divide-sky/80 border-y border-sky/80">
      {items.map((item, index) => (
        <Reveal key={item.question} delay={index < 3 ? ((index + 1) as 1 | 2 | 3) : undefined}>
          <details className="group py-6">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left">
              <span className="font-display text-2xl text-navy md:text-[1.65rem]">
                {item.question}
              </span>
              <span
                aria-hidden
                className="mt-2 text-orchid transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
              {item.answer}
            </p>
          </details>
        </Reveal>
      ))}
    </div>
  );
}
