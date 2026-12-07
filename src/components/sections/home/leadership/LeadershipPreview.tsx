import Link from "next/link";
import LeaderPhoto, { leaderNumeral } from "@/components/sections/leadership/LeaderPhoto";
import { leaders } from "@/components/sections/leadership/leadersContent";
import ArrowIcon from "@/components/ui/ArrowIcon";
import Reveal from "@/components/ui/Reveal";
import { leadershipPreviewContent } from "./leadershipPreviewContent";

const { eyebrow, heading, text, button } = leadershipPreviewContent;

export default function LeadershipPreview() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 pb-20 sm:px-8 xl:px-6 xl:pb-28">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="reveal-up flex items-center justify-center gap-4 text-[13px] font-semibold tracking-[0.24em] text-brand-gold-deep uppercase">
          <span aria-hidden="true" className="h-px w-10 bg-brand-gold/60" />
          {eyebrow}
          <span aria-hidden="true" className="h-px w-10 bg-brand-gold/60" />
        </p>
        <h2
          style={{ animationDelay: "90ms" }}
          className="reveal-up mt-5 font-display text-[clamp(2.8rem,9vw,4.75rem)] leading-[1.02] tracking-[-0.02em] text-brand-ink"
        >
          {heading.start}
          <br />
          <em className="text-brand-gold">{heading.accent}</em>
        </h2>
        <p
          style={{ animationDelay: "200ms" }}
          className="reveal-up mx-auto mt-5 max-w-lg text-[17px] leading-relaxed text-brand-muted xl:text-lg"
        >
          {text}
        </p>
      </Reveal>

      {/* The leaders side by side, each photo shown whole with a caption below. */}
      <Reveal className="mt-14 sm:mt-16">
        <Link
          href={button.href}
          aria-label={button.label}
          className="mx-auto grid max-w-2xl gap-14 lg:max-w-6xl lg:grid-cols-2 lg:gap-12"
        >
          {leaders.map((leader, index) => (
            <figure key={leader.name} className="group">
              <LeaderPhoto leader={leader} sizes="(min-width: 1024px) 38rem, 92vw" />
              <figcaption
                style={{ animationDelay: `${250 + index * 120}ms` }}
                className="reveal-up mt-9 flex items-center gap-4 sm:gap-5"
              >
                <span className="border-r border-brand-gold/40 pr-4 font-display text-[1.75rem] leading-none text-brand-gold italic sm:pr-5 sm:text-[2rem]">
                  {leaderNumeral(index)}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.4rem] leading-tight text-brand-ink sm:text-[1.65rem]">
                    {leader.name}
                  </span>
                  <span className="mt-1.5 block text-[12px] font-semibold tracking-[0.24em] text-brand-gold-deep uppercase">
                    {leader.role}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="ml-auto grid size-11 shrink-0 place-items-center rounded-full border border-brand-ink/15 text-brand-ink transition-colors duration-300 group-hover:border-brand-green group-hover:bg-brand-green group-hover:text-white"
                >
                  <ArrowIcon className="size-4.5 -rotate-45 transition-transform duration-300 group-hover:rotate-0 motion-reduce:transition-none" />
                </span>
              </figcaption>
            </figure>
          ))}
        </Link>
        <div style={{ animationDelay: "500ms" }} className="reveal-up mt-14 text-center">
          <Link
            href={button.href}
            className="group/button inline-flex items-center gap-2 rounded-full bg-brand-green px-6 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-brand-green/90"
          >
            {button.label}
            <ArrowIcon className="size-4 transition-transform group-hover/button:translate-x-0.5" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
