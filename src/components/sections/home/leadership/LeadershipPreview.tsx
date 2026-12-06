import Link from "next/link";
import LeaderCover from "@/components/sections/leadership/LeaderCover";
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

      {/* The leaders' covers side by side, level with each other. */}
      <Reveal className="mt-14 sm:mt-16">
        <Link
          href={button.href}
          aria-label={button.label}
          className="mx-auto grid max-w-80 gap-8 sm:max-w-176 sm:grid-cols-2 sm:gap-10 xl:max-w-200 xl:gap-12"
        >
          {leaders.map((leader, index) => (
            <LeaderCover
              key={leader.name}
              leader={leader}
              index={index}
              caption
              sizes="(min-width: 1280px) 27rem, (min-width: 640px) 24rem, 92vw"
              className="shadow-[0_50px_70px_-40px_rgba(20,38,27,0.8)] ring-1 ring-brand-gold/25"
            />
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
