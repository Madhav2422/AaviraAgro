import type { CSSProperties } from "react";
import PointerDepth from "@/components/ui/PointerDepth";
import RisingWord from "@/components/ui/RisingWord";
import SoyBeanIcon from "../SoyBeanIcon";
import { productsHeroContent } from "./productsHeroContent";
import SoyPlant from "./SoyPlant";

const { eyebrow, headline, text, jumps } = productsHeroContent;

// The loose beans around the plant: where they float, how big they are, and how far they
// move with the mouse. The biggest depths sit nearest, so they are a little blurred.
const floatingBeans = [
  { left: "4%", top: "14%", size: "2.1rem", depth: 46 },
  { left: "80%", top: "6%", size: "1.5rem", depth: 30 },
  { left: "88%", top: "44%", size: "2.6rem", depth: 60 },
  { left: "-2%", top: "52%", size: "1.4rem", depth: 26 },
  { left: "22%", top: "78%", size: "1.2rem", depth: 22 },
  { left: "66%", top: "26%", size: "1.1rem", depth: 20 },
];

export default function ProductsHero() {
  const mainWords = headline.main.split(" ");
  const accentWords = headline.accent.split(" ");

  return (
    <section className="relative isolate overflow-hidden">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-4 px-5 pt-10 pb-8 sm:px-8 xl:min-h-[calc(100svh-5.5rem-1px)] xl:grid-cols-[1fr_30rem] xl:gap-12 xl:px-6 xl:py-10">
        <div>
          <p className="animate-fade-up text-[13px] font-semibold tracking-[0.2em] text-brand-gold-deep uppercase motion-reduce:animate-none">
            {eyebrow}
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.9rem,12vw,5.75rem)] leading-[1.04] tracking-[-0.03em] text-brand-ink xl:text-[min(5vw,11svh,5.25rem)]">
            {mainWords.map((word, index) => (
              // Keyed by place, since a word like "the" can come up twice.
              <span key={index}>
                <RisingWord word={word} delay={120 + index * 110} />{" "}
              </span>
            ))}
            <br />
            {accentWords.map((word, index) => (
              <span key={index}>
                <RisingWord
                  word={word}
                  delay={120 + (mainWords.length + index) * 110}
                  className="animate-rise-sheen bg-[linear-gradient(100deg,#946d16_0%,#ad8426_38%,#f2d78e_50%,#ad8426_62%,#946d16_100%)] bg-size-[300%_100%] -mb-[0.3em] -ml-[0.25em] bg-clip-text pr-[0.08em] pb-[0.3em] pl-[0.25em] text-transparent italic"
                />{" "}
              </span>
            ))}
          </h1>

          <p
            style={{ animationDelay: "900ms" }}
            className="mt-6 max-w-xl animate-fade-up text-[17px] leading-relaxed text-brand-muted motion-reduce:animate-none xl:text-lg"
          >
            {text}
          </p>

          <nav aria-label="Products on this page" className="mt-8 flex flex-wrap gap-3">
            {jumps.map((jump, index) => (
              <a
                key={jump.href}
                href={jump.href}
                style={{ animationDelay: `${1050 + index * 110}ms` }}
                className="group inline-flex animate-fade-up items-center gap-2.5 rounded-full border border-brand-ink/15 bg-[#fffaf0] px-5 py-2.5 text-[15px] font-medium text-brand-ink transition-colors hover:border-brand-green hover:bg-brand-green hover:text-white motion-reduce:animate-none"
              >
                {jump.label}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="size-3.5 transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M8 2v12M3 9l5 5 5-5" />
                </svg>
              </a>
            ))}
          </nav>
        </div>

        <PointerDepth className="relative mx-auto w-full max-w-[26rem] xl:max-w-none">
          {/* Warm harvest light behind the plant, and a thin ring that turns slowly around it. */}
          <div style={{ "--depth": "-14" } as CSSProperties} className="depth-layer absolute inset-[4%] -z-10">
            <div className="size-full rounded-full bg-[radial-gradient(closest-side,rgba(228,192,106,0.5),rgba(228,192,106,0))]" />
            <div className="ring-turn absolute inset-[6%] rounded-full border border-dashed border-brand-gold/30" />
          </div>
          <div style={{ "--depth": "18" } as CSSProperties} className="depth-layer">
            <SoyPlant className="w-full overflow-visible" />
          </div>

          {/* Beans floating in the light, the nearer ones moving more with the mouse. */}
          {floatingBeans.map((bean, index) => (
            <div
              key={index}
              style={
                {
                  left: bean.left,
                  top: bean.top,
                  width: bean.size,
                  "--depth": bean.depth,
                  opacity: bean.depth > 40 ? 1 : 0.75,
                  filter: bean.depth > 50 ? "blur(1.5px)" : undefined,
                } as CSSProperties
              }
              className="depth-layer pointer-events-none absolute"
            >
              <div
                style={{ animationDelay: `${2600 + index * 140}ms` }}
                className="animate-fade-up motion-reduce:animate-none"
              >
                <div
                  style={
                    {
                      "--drift-time": `${5 + (index % 3) * 1.4}s`,
                      "--drift-delay": `${index * -0.9}s`,
                    } as CSSProperties
                  }
                  className="bean-drift"
                >
                  <SoyBeanIcon className="w-full drop-shadow-[0_6px_6px_rgba(20,38,27,0.18)]" />
                </div>
              </div>
            </div>
          ))}
        </PointerDepth>
      </div>
    </section>
  );
}
