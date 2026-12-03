import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import ArrowIcon from "@/components/ui/ArrowIcon";
import Reveal from "@/components/ui/Reveal";
import { previewPacks, productLines, productsPreviewContent } from "./productsPreviewContent";

const { eyebrow, heading, text, button, badge } = productsPreviewContent;

// Where each sack lands once the stack fans out, and how much further it moves on hover.
// The percentages are of the sack's own size. Keep this in step with previewPacks.
const fan = [
  { x: "-62%", y: "7%", rotate: "-10deg", spread: "-14%", z: "z-0" },
  { x: "0%", y: "0%", rotate: "0deg", spread: "0%", z: "z-10" },
  { x: "62%", y: "7%", rotate: "10deg", spread: "14%", z: "z-0" },
];

export default function ProductsPreview() {
  return (
    <section className="px-3 pb-20 sm:px-5 xl:pb-28">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand-ink px-5 py-16 text-background sm:rounded-[2.5rem] sm:px-10 xl:px-16 xl:py-24">
        {/* Gold light behind the sacks, and a faint ring like the one around the emblem. */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_60%_at_78%_55%,rgba(228,192,106,0.22),transparent)]" />
        <div className="absolute top-1/2 right-[-10%] -z-10 hidden aspect-square w-[46rem] -translate-y-1/2 rounded-full border border-brand-wheat/10 xl:block" />

        <div className="grid items-center gap-14 xl:grid-cols-[1fr_1.05fr] xl:gap-10">
          <div>
            <Reveal>
              <p className="reveal-up text-[13px] font-semibold tracking-[0.2em] text-brand-wheat uppercase">
                {eyebrow}
              </p>
              <h2
                style={{ animationDelay: "90ms" }}
                className="reveal-up mt-4 font-display text-[clamp(2.6rem,9vw,4.25rem)] leading-[1.08] tracking-[-0.02em]"
              >
                {heading.start}
                <br />
                <em className="text-brand-wheat">{heading.accent}</em>
              </h2>
              <p
                style={{ animationDelay: "200ms" }}
                className="reveal-up mt-5 max-w-lg text-[17px] leading-relaxed text-background/70 xl:text-lg"
              >
                {text}
              </p>
            </Reveal>

            <ul className="mt-10">
              {productLines.map((line, index) => (
                <li key={line.href}>
                  <Reveal className="relative">
                    <span
                      aria-hidden="true"
                      style={{ animationDelay: `${index * 130}ms` }}
                      className="reveal-line-x absolute inset-x-0 top-0 h-px origin-left bg-background/15"
                    />
                    <Link
                      href={line.href}
                      style={{ animationDelay: `${index * 130 + 120}ms` }}
                      className="reveal-up group relative flex items-center gap-5 py-5 pr-2"
                    >
                      {/* A band of gold sweeps in behind the line on hover. */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 origin-left scale-x-0 rounded-xl bg-brand-wheat/10 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 motion-reduce:transition-none"
                      />
                      <span className="w-8 shrink-0 pl-2 font-display text-[1.35rem] leading-none text-brand-wheat italic [font-feature-settings:'lnum']">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-[1.6rem] leading-tight transition-colors duration-300 group-hover:text-brand-wheat sm:text-[1.85rem]">
                          {line.title}
                        </span>
                        <span className="mt-1 block text-[15px] text-background/60">{line.text}</span>
                      </span>
                      <span className="grid size-11 shrink-0 place-items-center rounded-full border border-background/20 transition-colors duration-300 group-hover:border-brand-wheat group-hover:bg-brand-wheat group-hover:text-brand-ink">
                        <ArrowIcon className="size-4.5 -rotate-45 transition-transform duration-300 group-hover:rotate-0 motion-reduce:transition-none" />
                      </span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>

            <Reveal className="mt-10">
              <Link
                href={button.href}
                className="reveal-up group/button inline-flex items-center gap-2 rounded-full bg-brand-wheat px-6 py-3.5 text-[15px] font-medium text-brand-ink transition-colors hover:bg-background"
              >
                {button.label}
                <ArrowIcon className="size-4 transition-transform group-hover/button:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          <Reveal className="pack-fan group relative mx-auto aspect-[1.25] w-full max-w-[36rem]">
            <Link href={button.href} aria-label={button.label} className="absolute inset-0">
              {previewPacks.map((pack, index) => (
                <div
                  key={pack.src}
                  style={
                    {
                      "--fan-x": fan[index].x,
                      "--fan-y": fan[index].y,
                      "--fan-rotate": fan[index].rotate,
                      animationDelay: `${200 + Math.abs(index - 1) * 160}ms`,
                    } as CSSProperties
                  }
                  className={`pack-fan-card absolute top-[6%] left-[29%] w-[42%] ${fan[index].z}`}
                >
                  <div
                    style={{ "--fan-spread": fan[index].spread } as CSSProperties}
                    className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-(--fan-spread) group-hover:-translate-y-[4%] motion-reduce:transition-none"
                  >
                    <div className="pack-float" style={{ animationDelay: `${index * -1.3}s` }}>
                      <Image
                        src={pack.src}
                        alt={pack.alt}
                        width={800}
                        height={1100}
                        sizes="(min-width: 1280px) 15rem, 40vw"
                        className="aspect-[2/3] w-full rounded-2xl object-cover shadow-[0_30px_50px_-20px_rgba(0,0,0,0.7)]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </Link>

            {/* A badge with words turning around an arrow, over the corner of the sacks. */}
            <Link
              href={button.href}
              aria-label={button.label}
              style={{ animationDelay: "900ms" }}
              className="reveal-pop group/badge absolute right-0 bottom-0 z-20 grid size-22 place-items-center sm:right-[2%] sm:bottom-[2%] rounded-full bg-brand-wheat text-brand-ink shadow-[0_18px_30px_-12px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:scale-105 sm:size-32"
            >
              <svg aria-hidden="true" viewBox="0 0 100 100" className="badge-spin absolute inset-0 size-full">
                <defs>
                  <path id="badge-circle" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" />
                </defs>
                <text className="fill-current text-[9.5px] font-semibold uppercase">
                  {/* Spaces the words out to fill the whole circle, whatever the badge says. */}
                  <textPath href="#badge-circle" textLength={230} lengthAdjust="spacing">
                    {badge}
                  </textPath>
                </text>
              </svg>
              <ArrowIcon className="size-5 -rotate-45 sm:size-7 transition-transform duration-300 group-hover/badge:rotate-0" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
