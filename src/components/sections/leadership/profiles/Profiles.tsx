import Reveal from "@/components/ui/Reveal";
import LeaderPhoto, { leaderNumeral } from "../LeaderPhoto";
import { leaders } from "../leadersContent";
import { profilesContent } from "./profilesContent";

const { eyebrow, heading, text } = profilesContent;

export default function Profiles() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 pt-10 pb-20 sm:px-8 xl:px-6 xl:pt-16 xl:pb-28">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="reveal-up flex items-center justify-center gap-4 text-[13px] font-semibold tracking-[0.24em] text-brand-gold-deep uppercase">
          <span aria-hidden="true" className="h-px w-10 bg-brand-gold/60" />
          {eyebrow}
          <span aria-hidden="true" className="h-px w-10 bg-brand-gold/60" />
        </p>
        <h2
          style={{ animationDelay: "90ms" }}
          className="reveal-up mt-5 font-display text-[clamp(2.6rem,9vw,4.25rem)] leading-[1.08] tracking-[-0.02em] text-brand-ink"
        >
          {heading.start}
          <br />
          <em className="text-brand-gold">{heading.accent}</em>
        </h2>
        <p
          style={{ animationDelay: "200ms" }}
          className="reveal-up mt-5 text-[17px] leading-relaxed text-brand-muted xl:text-lg"
        >
          {text}
        </p>
      </Reveal>

      <div className="mt-16 space-y-20 sm:mt-20 lg:space-y-28">
        {leaders.map((leader, index) => {
          // Every other leader is mirrored, with the photo on the right.
          const mirrored = index % 2 === 1;
          const [firstName, ...rest] = leader.name.split(" ");
          return (
            <Reveal key={leader.name} className="grid items-center gap-12 lg:grid-cols-12 lg:gap-x-12">
              <div
                className={`mx-auto w-full max-w-2xl lg:col-span-7 lg:max-w-none ${
                  mirrored ? "lg:col-start-6 lg:row-start-1" : ""
                }`}
              >
                <LeaderPhoto leader={leader} sizes="(min-width: 1024px) 44rem, 92vw" />
              </div>

              <div
                className={`relative isolate text-center lg:col-span-5 lg:text-left ${
                  mirrored ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-8"
                }`}
              >
                {/* The leader's number again, very large and faint, behind the words. */}
                <span
                  aria-hidden="true"
                  style={{ animationDelay: "150ms" }}
                  className="reveal-up absolute -top-[0.42em] right-0 -z-10 hidden font-display text-[16rem] leading-none text-brand-gold/[0.08] italic select-none lg:block"
                >
                  {leaderNumeral(index)}
                </span>
                <p
                  style={{ animationDelay: "250ms" }}
                  className="reveal-up flex items-center justify-center gap-4 text-[13px] font-semibold tracking-[0.24em] text-brand-gold-deep uppercase lg:justify-start"
                >
                  {/* The leader's number, then a fine line to the role. */}
                  <span className="font-display text-[1.6rem] leading-none font-normal tracking-normal text-brand-gold normal-case italic">
                    {leaderNumeral(index)}
                  </span>
                  <span aria-hidden="true" className="h-px w-12 bg-brand-gold/60" />
                  {leader.role}
                </p>
                <h3
                  style={{ animationDelay: "330ms" }}
                  className="reveal-up mt-5 font-display text-[clamp(2.75rem,7vw,4.25rem)] leading-none tracking-[-0.02em] text-brand-ink"
                >
                  {firstName}
                  <br />
                  <em className="text-brand-gold">{rest.join(" ")}</em>
                </h3>
                <p
                  style={{ animationDelay: "420ms" }}
                  className="reveal-up mx-auto mt-6 max-w-md text-[17px] leading-relaxed text-brand-muted lg:mx-0"
                >
                  {leader.bio}
                </p>
                <ul
                  style={{ animationDelay: "500ms" }}
                  className="reveal-up mx-auto mt-8 flex max-w-md flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-brand-gold/25 pt-6 text-[12.5px] font-semibold tracking-[0.2em] text-brand-gold-deep uppercase lg:mx-0 lg:justify-start"
                >
                  {leader.focus.map((item, itemIndex) => (
                    <li key={item} className="flex items-center gap-4">
                      {itemIndex > 0 && (
                        <span aria-hidden="true" className="size-1.5 rotate-45 bg-brand-gold/60" />
                      )}
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
