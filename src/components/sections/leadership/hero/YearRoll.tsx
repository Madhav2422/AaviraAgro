"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

type YearRollProps = {
  from: number;
  to: number;
  todayLabel: string;
  caption: { years: string; rest: string };
};

const ROLL_SECONDS = 3.4;
// Waits for the headline to rise before the coin sets off.
const START_DELAY = 900;

// Speeds up gently, then slows to a stop, like a coin given a push.
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

// The Avvira coin rolls along a ruler of years, from the year it all began to today, turning
// as a real coin would over that distance. The big year behind it fills with gold as it
// passes, and each year lights up as the coin reaches it. Only the pieces that move are
// touched each frame, and only by transforms, so the browser never has to repaint the page.
export default function YearRoll({ from, to, todayLabel, caption }: YearRollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const years = Array.from({ length: to - from + 1 }, (_, index) => from + index);
  const last = years.length - 1;
  const yearsLabel = caption.years.replace("{years}", String(to - from));

  useEffect(() => {
    const element = ref.current;
    const track = element?.querySelector<HTMLElement>("[data-track]");
    const coin = element?.querySelector<HTMLElement>("[data-coin]");
    const shadow = element?.querySelector<HTMLElement>("[data-shadow]");
    const fill = element?.querySelector<HTMLElement>("[data-fill]");
    const fillText = element?.querySelector<HTMLElement>("[data-fill-text]");
    const marks = [...(element?.querySelectorAll<HTMLElement>("[data-year]") ?? [])];
    if (!element || !track || !coin || !shadow || !fill || !fillText) return;

    // A whole number of turns, so the ₹ ends upright. Over the whole ruler that is a slide
    // of a few pixels at most, too little to see.
    const turns = () => Math.max(1, Math.round(track.clientWidth / (Math.PI * coin.clientWidth)));
    let roll = 0;
    const show = () => {
      const x = roll * track.clientWidth;
      coin.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0) rotate(${(roll * turns()).toFixed(4)}turn)`;
      shadow.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
      // The gold copy slides in from the left inside a box sliding the other way, so the
      // numbers hold still while the gold edge moves across them.
      fill.style.transform = `translate3d(${((roll - 1) * 100).toFixed(2)}%, 0, 0)`;
      fillText.style.transform = `translate3d(${((1 - roll) * 100).toFixed(2)}%, 0, 0)`;
      marks.forEach((mark, index) => {
        if (roll >= index / last - 0.001) mark.dataset.lit = "true";
      });
    };
    const finish = () => {
      roll = 1;
      show();
      element.dataset.done = "true";
    };

    // Keeps the coin at today if the window changes size after it has stopped.
    const onResize = () => show();
    window.addEventListener("resize", onResize);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return () => window.removeEventListener("resize", onResize);
    }

    let frameId = 0;
    let timerId = 0;
    let startTime = 0;
    const step = (now: number) => {
      startTime ||= now;
      const t = Math.min(1, (now - startTime) / (ROLL_SECONDS * 1000));
      if (t < 1) {
        roll = ease(t);
        show();
        frameId = requestAnimationFrame(step);
      } else finish();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timerId = window.setTimeout(() => {
          frameId = requestAnimationFrame(step);
        }, START_DELAY);
      },
      { threshold: 0.5 },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      window.clearTimeout(timerId);
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
    };
  }, [last]);

  return (
    <div ref={ref} className="year-roll">
      <p className="sr-only">
        {yearsLabel} {caption.rest}, since {from}.
      </p>

      {/* Half a coin of room at each end, so the coin's middle sits on the first and last year. */}
      <div aria-hidden="true" className="px-[calc(var(--coin)/2)]">
        <div data-track className="relative">
          <div className="relative text-center font-display text-[min(31vw,27svh)] leading-[0.74] tracking-[-0.04em] select-none [font-feature-settings:'lnum']">
            {/* Lifted a little, so the numbers stand on the ruler line. */}
            <span className="block -translate-y-[0.065em] text-brand-ink/[0.07]">{from}</span>
            <span data-fill className="year-roll-fill absolute inset-0 overflow-hidden">
              <span
                data-fill-text
                className="year-roll-fill-text block -translate-y-[0.065em] bg-[linear-gradient(170deg,#c99a3c_0%,#f2d78e_42%,#ad8426_70%,#86630f_100%)] bg-clip-text text-transparent"
              >
                {from}
              </span>
            </span>

            {/* The coin, and its shadow on the line. The coin picture has a little room above
                and to the left of the coin, so it is set slightly larger than its box. */}
            <span data-shadow className="year-roll-shadow absolute -bottom-1 h-2 w-[calc(var(--coin)*0.8)] rounded-full bg-brand-ink/30 blur-[3px]" />
            <span data-coin className="year-roll-coin absolute bottom-0 size-(--coin) rounded-full">
              <Image
                src="/images/avvira-emblem-coin-spin.svg"
                alt=""
                width={130}
                height={134}
                loading="eager"
                className="absolute top-[-2.98%] left-[-1.49%] h-[105.18%] w-[102.04%] max-w-none"
              />
            </span>

            {/* On a wide screen the caption appears above the coin once it comes to rest. */}
            <p className="year-roll-caption absolute right-[calc(var(--coin)/-2)] bottom-[calc(var(--coin)+1.25rem)] hidden text-right text-base leading-tight tracking-normal lg:block">
              <span className="block font-display text-[2.4rem] text-brand-gold italic">{yearsLabel}</span>
              <span className="font-sans text-[16px] text-brand-muted">{caption.rest}</span>
            </p>
          </div>

          <div className="h-px bg-brand-ink/25" />

          {years.map((year, index) => (
            <div
              key={year}
              data-year
              // The first year is lit from the start, where the coin waits.
              data-lit={index === 0 ? "true" : undefined}
              style={{ left: `${(index / last) * 100}%` }}
              className={`year-mark absolute top-full -translate-x-1/2 flex-col items-center ${
                index === 0 || index === last ? "flex" : "hidden sm:flex"
              }`}
            >
              <span className="relative block h-3 w-px bg-brand-ink/25">
                <span className="year-lit absolute inset-0 bg-brand-gold" />
              </span>
              <span className="relative mt-2 font-display text-[15px] italic [font-feature-settings:'lnum'] xl:text-[17px]">
                <span className="text-brand-ink/35">{year}</span>
                <span className="year-lit absolute inset-0 text-brand-gold-deep">{year}</span>
              </span>
              {index === last && (
                <span className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-brand-gold-deep uppercase">
                  {todayLabel}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* On a phone or tablet it appears under the ruler. */}
      <p aria-hidden="true" className="year-roll-caption mt-20 text-center sm:mt-22 lg:hidden">
        <span className="font-display text-[clamp(1.8rem,5vw,2.4rem)] text-brand-gold italic">{yearsLabel}</span>{" "}
        <span className="text-[17px] text-brand-muted">{caption.rest}</span>
      </p>
    </div>
  );
}
