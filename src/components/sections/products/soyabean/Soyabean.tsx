import type { CSSProperties } from "react";
import CountUp from "@/components/sections/about/numbers/CountUp";
import Parallax from "@/components/ui/Parallax";
import Reveal from "@/components/ui/Reveal";
import ScrollLitText from "@/components/ui/ScrollLitText";
import SoyBeanIcon from "../SoyBeanIcon";
import { soyabeanContent, soyabeanSpec, soyabeanSplit, soyabeanUses } from "./soyabeanContent";

const { eyebrow, heading, text, highlight, facts, stamp } = soyabeanContent;

// Beans drifting in the dark behind the section, each at its own scroll speed, so they
// seem to sit at different depths. The bigger, nearer ones are blurred like out-of-focus
// light, and all of them stay faint, so they never get in the way of the words.
const driftingBeans = [
  { left: "6%", top: "8%", size: "2.5rem", speed: 0.18, opacity: 0.34, blur: 2 },
  { left: "46%", top: "4%", size: "1.3rem", speed: 0.08, opacity: 0.4, blur: 0 },
  { left: "92%", top: "30%", size: "3.4rem", speed: 0.26, opacity: 0.28, blur: 4 },
  { left: "38%", top: "48%", size: "1.1rem", speed: 0.06, opacity: 0.35, blur: 0 },
  { left: "3%", top: "62%", size: "1.8rem", speed: 0.14, opacity: 0.32, blur: 1 },
  { left: "70%", top: "72%", size: "2.4rem", speed: 0.2, opacity: 0.26, blur: 3 },
];

export default function Soyabean() {
  return (
    <section
      id="soyabean"
      className="relative isolate scroll-mt-20 bg-brand-ink px-5 pt-20 pb-36 text-background sm:px-8 xl:scroll-mt-22 xl:px-6 xl:pt-28 xl:pb-48"
    >
      {/* A soft gold glow in the corner, like late sun on the crop. */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_45%_at_85%_10%,rgba(228,192,106,0.14),transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {driftingBeans.map((bean, index) => (
          <Parallax key={index} speed={bean.speed} className="absolute inset-0">
            <div
              style={
                {
                  left: bean.left,
                  top: bean.top,
                  width: bean.size,
                  opacity: bean.opacity,
                  filter: bean.blur ? `blur(${bean.blur}px)` : undefined,
                  "--drift-time": `${6 + (index % 3) * 1.5}s`,
                  "--drift-delay": `${index * -1.1}s`,
                } as CSSProperties
              }
              className="bean-drift absolute"
            >
              <SoyBeanIcon className="w-full" />
            </div>
          </Parallax>
        ))}
      </div>

      <div className="mx-auto max-w-7xl">
        <Reveal className="grid gap-6 xl:grid-cols-[1fr_30rem] xl:items-end xl:gap-16">
          <div>
            <p className="reveal-up text-[13px] font-semibold tracking-[0.2em] text-brand-wheat uppercase">
              {eyebrow}
            </p>
            <h2
              style={{ animationDelay: "90ms" }}
              className="reveal-up mt-4 font-display text-[clamp(2.6rem,9vw,4.75rem)] leading-[1.06] tracking-[-0.02em]"
            >
              {heading.start}
              <br />
              <em className="text-brand-wheat">{heading.accent}</em>
            </h2>
          </div>
          {/* The words light up one by one as the text scrolls up the screen. */}
          <div className="space-y-4 xl:pb-3">
            {text.map((paragraph) => (
              <ScrollLitText
                key={paragraph}
                text={paragraph}
                highlight={highlight}
                highlightClassName="font-display text-[1.08em] text-brand-wheat italic"
                className="text-[17px] leading-relaxed text-background/85"
              />
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-14 grid divide-y divide-background/15 border-y border-background/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0 xl:mt-20">
          {facts.map((fact, index) => (
            <div key={fact.label} className="py-8 sm:px-7 sm:first:pl-0 xl:px-10 xl:py-10">
              <p
                style={{ animationDelay: `${index * 130}ms` }}
                className="reveal-up font-display text-[3.25rem] leading-none text-brand-wheat [font-feature-settings:'lnum'] xl:text-[4.25rem]"
              >
                {fact.number === undefined ? (
                  fact.text
                ) : (
                  <>
                    {fact.prefix}
                    <CountUp value={fact.number} />
                    {fact.suffix}
                  </>
                )}
              </p>
              <p
                style={{ animationDelay: `${index * 130 + 100}ms` }}
                className="reveal-up mt-3 text-[15.5px] text-background/70"
              >
                {fact.label}
              </p>
            </div>
          ))}
        </Reveal>

        <SoyabeanSplit />

        <div className="mt-16 grid gap-12 xl:mt-24 xl:grid-cols-[1fr_28rem] xl:gap-20">
          <Reveal>
            <h3 className="reveal-up font-display text-[2rem] leading-tight xl:text-[2.4rem]">
              Who it goes to
            </h3>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {soyabeanUses.map((use, index) => (
                <li key={use.title} className="relative py-5">
                  <span
                    aria-hidden="true"
                    style={{ animationDelay: `${index * 110}ms` }}
                    className="reveal-line-x absolute inset-x-0 top-0 h-px origin-left bg-background/15"
                  />
                  <div style={{ animationDelay: `${index * 110 + 120}ms` }} className="reveal-up flex gap-4">
                    <span className="mt-1 font-display text-[1.35rem] leading-none text-brand-wheat italic [font-feature-settings:'lnum']">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-[17px] font-medium">{use.title}</p>
                      <p className="mt-1 text-[15.5px] leading-relaxed text-background/65">{use.text}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <div
              style={{ animationDelay: "150ms" }}
              className="reveal-up relative rounded-[1.5rem] bg-[#fbf5e6] p-7 text-brand-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] sm:p-9"
            >
              {/* The stamp comes down hard once the card is in place, as on the Import & Export manifest. */}
              <div
                aria-hidden="true"
                className="reveal-stamp absolute -top-5 right-4 rotate-[8deg] rounded-md border-[3px] border-brand-green bg-[#fbf5e6] px-3 py-1 text-center text-brand-green outline-2 outline-offset-2 outline-brand-green sm:right-6"
              >
                <p className="text-[1.15rem] leading-none font-bold tracking-[0.14em] uppercase">{stamp.big}</p>
                <p className="mt-1 text-[7.5px] tracking-[0.14em] uppercase">{stamp.small}</p>
              </div>
              <p className="text-[12px] font-semibold tracking-[0.18em] text-brand-gold-deep uppercase">
                {soyabeanSpec.subtitle}
              </p>
              <h3 className="mt-2 font-display text-[1.9rem] leading-tight">{soyabeanSpec.title}</h3>
              <dl className="mt-5">
                {soyabeanSpec.rows.map((row, index) => (
                  <div
                    key={row.label}
                    style={{ animationDelay: `${350 + index * 90}ms` }}
                    className="reveal-up flex items-baseline justify-between gap-6 border-t border-dashed border-brand-ink/20 py-3"
                  >
                    <dt className="text-[15px] text-brand-muted">{row.label}</dt>
                    <dd className="text-right text-[15.5px] font-semibold">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -bottom-px h-14 w-full fill-background xl:h-22"
      >
        <path d="M0 90V52C180 12 360 12 540 44s360 46 540 14 240-34 360-14v46Z" />
      </svg>
    </section>
  );
}

// One bar split into what 100 kg of soyabean becomes. Each part grows in after the one before.
function SoyabeanSplit() {
  const { title, note, parts } = soyabeanSplit;

  return (
    <Reveal className="mt-16 xl:mt-24">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <h3 className="reveal-up font-display text-[2rem] leading-tight xl:text-[2.4rem]">{title}</h3>
        <p style={{ animationDelay: "100ms" }} className="reveal-up text-[14px] text-background/55">
          {note}
        </p>
      </div>

      <div className="relative mt-6 flex h-16 overflow-hidden rounded-full bg-background/8 sm:h-20">
        {/* Once the bar has filled, a band of light runs along it every few seconds. */}
        <span aria-hidden="true" className="bar-shine pointer-events-none absolute inset-y-0 z-10 w-1/4" />
        {parts.map((part, index) => {
          const delay = 200 + index * 380;
          const isLast = index === parts.length - 1;
          return (
            <div
              key={part.label}
              style={{ width: `${part.kg}%`, backgroundColor: part.color, animationDelay: `${delay}ms` }}
              className={`reveal-line-x flex origin-left items-center justify-end px-3 text-[15px] font-semibold text-brand-ink sm:px-5 sm:text-[17px] ${
                isLast ? "" : "border-r-2 border-brand-ink"
              }`}
            >
              <span className={part.kg < 12 ? "sr-only sm:not-sr-only" : ""}>
                <CountUp value={part.kg} />%
              </span>
            </div>
          );
        })}
      </div>

      <ul className="mt-6 grid gap-5 sm:grid-cols-3">
        {parts.map((part, index) => (
          <li
            key={part.label}
            style={{ animationDelay: `${400 + index * 380}ms` }}
            className="reveal-up flex gap-3"
          >
            <span
              aria-hidden="true"
              style={{ backgroundColor: part.color }}
              className="mt-1.5 size-3 shrink-0 rounded-full"
            />
            <div>
              <p className="text-[16px] font-medium">
                {part.label} <span className="text-background/55">· {part.kg} kg</span>
              </p>
              <p className="mt-0.5 text-[14.5px] text-background/60">{part.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
