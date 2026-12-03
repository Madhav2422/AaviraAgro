import CountUp from "@/components/sections/about/numbers/CountUp";
import Reveal from "@/components/ui/Reveal";
import { cattleFeedContent, kindColors, type Feed } from "./cattleFeedContent";

const { proteinLabel, proteinScale } = cattleFeedContent;

type FeedCardProps = {
  feed: Feed;
  index: number;
};

export default function FeedCard({ feed, index }: FeedCardProps) {
  const [low, high] = feed.protein;
  const delay = (milliseconds: number) => ({ animationDelay: `${(index % 4) * 110 + milliseconds}ms` });

  return (
    <li>
      <Reveal className="h-full">
        <article
          style={delay(0)}
          className="feed-card reveal-up group relative isolate flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-brand-ink/10 bg-[#fffaf0] p-6 transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_24px_40px_-24px_rgba(20,38,27,0.45)] xl:p-7"
        >
          {/* A soft gold light that follows the mouse over the card. FeedList moves it. */}
          <span aria-hidden="true" className="feed-spot pointer-events-none absolute inset-0 -z-10" />

          <div className="flex items-start justify-between gap-3">
            <span
              className={`rounded-full px-3 py-1 text-[11.5px] font-semibold tracking-[0.12em] uppercase ${kindColors[feed.kind]}`}
            >
              {feed.kind}
            </span>
            <span className="font-display text-[1.1rem] text-brand-ink/25 italic [font-feature-settings:'lnum']">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="mt-6 font-display text-[1.55rem] leading-tight text-brand-ink transition-colors duration-300 group-hover:text-brand-gold">
            {feed.name}
          </h3>
          <p className="mt-0.5 font-display text-[1.05rem] text-brand-gold-deep italic">{feed.localName}</p>
          <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">{feed.text}</p>

          <div className="mt-auto pt-6">
            <div className="flex items-baseline justify-between text-[13px]">
              <span className="font-semibold tracking-[0.12em] text-brand-muted uppercase">{proteinLabel}</span>
              <span className="font-display text-[1.35rem] leading-none text-brand-ink [font-feature-settings:'lnum']">
                <CountUp value={low} />–<CountUp value={high} />%
              </span>
            </div>
            {/* The solid part reaches the low end of the range, and the paler tip runs on to the high end. */}
            <div
              role="img"
              aria-label={`${low} to ${high} percent protein`}
              className="relative mt-2.5 h-2 overflow-hidden rounded-full bg-brand-ink/8"
            >
              <span
                style={{ width: `${(high / proteinScale) * 100}%`, ...delay(250) }}
                className="reveal-line-x absolute inset-y-0 left-0 origin-left rounded-full bg-brand-wheat"
              />
              <span
                style={{ width: `${(low / proteinScale) * 100}%`, ...delay(250) }}
                className="reveal-line-x absolute inset-y-0 left-0 origin-left rounded-full bg-brand-green"
              />
            </div>
          </div>
        </article>
      </Reveal>
    </li>
  );
}
