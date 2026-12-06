import RisingWord from "@/components/ui/RisingWord";
import { since } from "../leadersContent";
import { leadershipHeroContent } from "./leadershipHeroContent";
import YearRoll from "./YearRoll";

const { eyebrow, headline, text, caption, todayLabel } = leadershipHeroContent;

export default function LeadershipHero() {
  const mainWords = headline.main.split(" ");
  const accentWords = headline.accent.split(" ");
  // The ruler runs to the year the site was last built.
  const thisYear = new Date().getFullYear();

  return (
    <section className="relative isolate flex flex-col overflow-hidden min-h-[calc(100svh-5rem-1px)] xl:min-h-[calc(100svh-5.5rem-1px)]">
      {/* Warm light rising behind the year. */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-3/4 bg-[radial-gradient(ellipse_55%_70%_at_50%_100%,rgba(228,192,106,0.32),transparent_72%)]" />

      <div className="mx-auto w-full max-w-4xl px-5 pt-10 text-center sm:px-8 xl:pt-14">
        <p className="animate-fade-up text-[13px] font-semibold tracking-[0.2em] text-brand-gold-deep uppercase motion-reduce:animate-none">
          {eyebrow}
        </p>
        <h1 className="mt-4 font-display text-[clamp(3rem,13vw,6rem)] leading-[1.04] tracking-[-0.03em] text-brand-ink xl:text-[min(7.5vw,15svh,7rem)]">
          {mainWords.map((word, index) => (
            <span key={word}>
              <RisingWord word={word} delay={120 + index * 120} />{" "}
            </span>
          ))}
          <br />
          {accentWords.map((word, index) => (
            <span key={word}>
              <RisingWord
                word={word}
                delay={120 + (mainWords.length + index) * 120}
                className="animate-rise-sheen bg-[linear-gradient(100deg,#946d16_0%,#ad8426_38%,#f2d78e_50%,#ad8426_62%,#946d16_100%)] bg-size-[300%_100%] -mb-[0.3em] -ml-[0.25em] bg-clip-text pr-[0.08em] pb-[0.3em] pl-[0.25em] text-transparent italic"
              />{" "}
            </span>
          ))}
        </h1>
        <p
          style={{ animationDelay: "640ms" }}
          className="mx-auto mt-5 max-w-2xl animate-fade-up text-[17px] leading-relaxed text-brand-muted motion-reduce:animate-none xl:text-lg"
        >
          {text}
        </p>
      </div>

      <div className="mx-auto mt-auto w-full max-w-6xl px-5 pt-12 pb-12 sm:px-8 lg:pt-10 lg:pb-16 xl:px-6">
        <YearRoll from={since} to={thisYear} todayLabel={todayLabel} caption={caption} />
      </div>
    </section>
  );
}
