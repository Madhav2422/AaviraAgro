import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import Reveal from "@/components/ui/Reveal";
import { packs, packsContent } from "./packsContent";

const { eyebrow, heading, text, netLabel, enquire } = packsContent;

export default function Packs() {
  return (
    <section
      id="grain-range"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[linear-gradient(to_bottom,var(--background),#efe5cf_16%,#efe5cf_60%,var(--background))] py-20 xl:scroll-mt-22 xl:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 xl:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="reveal-up text-[13px] font-semibold tracking-[0.2em] text-brand-gold-deep uppercase">
            {eyebrow}
          </p>
          <h2
            style={{ animationDelay: "90ms" }}
            className="reveal-up mt-4 font-display text-[clamp(2.6rem,9vw,4.25rem)] leading-[1.08] tracking-[-0.02em] text-brand-ink"
          >
            {heading.start}
            <br />
            <em className="text-brand-gold">{heading.accent}</em>
          </h2>
          <p
            style={{ animationDelay: "200ms" }}
            className="reveal-up mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-brand-muted xl:text-lg"
          >
            {text}
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 xl:mt-20 xl:grid-cols-3">
          {packs.map((pack, index) => (
            <li key={pack.name} className={index === 2 ? "sm:col-span-2 sm:mx-auto sm:w-1/2 xl:col-span-1 xl:mx-0 xl:w-full" : ""}>
              <Reveal className="group h-full">
                <article style={{ animationDelay: `${index * 150}ms` }} className="reveal-up flex h-full flex-col">
                  <div className="relative px-2 pb-6">
                    {/* The sack's shadow on the floor. It shrinks and fades as the sack lifts. */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-[12%] bottom-1 h-8 rounded-[50%] bg-brand-ink/25 blur-xl transition-[scale,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-80 group-hover:opacity-60 motion-reduce:transition-none"
                    />
                    <div className="relative transition-[translate] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3 motion-reduce:transition-none">
                      {/* The photo is uncovered from the bottom up with an uneven top, like a heap filling. */}
                      <div
                        style={{ animationDelay: `${index * 180 + 150}ms` }}
                        className="reveal-fill relative overflow-hidden rounded-[1.5rem]"
                      >
                        <div style={{ animationDelay: `${index * 180 + 150}ms` }} className="reveal-settle">
                          <Image
                            src={pack.image.src}
                            alt={pack.image.alt}
                            width={pack.image.width}
                            height={pack.image.height}
                            sizes="(min-width: 1280px) 24rem, (min-width: 640px) 45vw, 90vw"
                            className="aspect-[2/3] w-full object-cover transition-[scale] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
                          />
                        </div>
                        {/* A soft band of gold light that sweeps across the sack on hover. */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(105deg,transparent_35%,rgba(255,236,186,0.45)_50%,transparent_65%)] transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-full motion-reduce:hidden"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-1 flex-col px-1">
                    <p className="text-[12px] font-semibold tracking-[0.18em] text-brand-gold-deep uppercase">
                      {pack.grade}
                    </p>
                    <h3 className="mt-2 font-display text-[1.9rem] leading-tight text-brand-ink">{pack.name}</h3>

                    <ul className="mt-4 mb-6 grid grid-cols-2 gap-x-4 gap-y-2">
                      {pack.points.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-[14.5px] text-brand-ink/85">
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 16 16"
                            className="mt-[3px] size-4 shrink-0 text-brand-green"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M3 8.5l3.2 3L13 4.5" />
                          </svg>
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex items-end justify-between gap-4 border-t border-brand-ink/15 pt-5">
                      <p>
                        <span className="block text-[12px] tracking-[0.14em] text-brand-muted uppercase">
                          {netLabel}
                        </span>
                        <span className="font-display text-[1.75rem] leading-none text-brand-ink [font-feature-settings:'lnum']">
                          {pack.netWeight}
                        </span>
                      </p>
                      <Link
                        href="/contact"
                        aria-label={`${enquire} about ${pack.name}`}
                        className="group/button inline-flex items-center gap-2 rounded-full bg-brand-green px-5 py-2.5 text-[14.5px] font-medium text-white transition-colors hover:bg-brand-green/90"
                      >
                        {enquire}
                        <ArrowIcon className="size-4 transition-transform group-hover/button:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
