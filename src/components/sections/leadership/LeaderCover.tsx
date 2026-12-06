import Image from "next/image";
import type { CSSProperties } from "react";
import { coverLine, since, type Leader } from "./leadersContent";

const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

// A leader's number in Roman numerals, from where they come in the list.
export function leaderNumeral(index: number) {
  return numerals[index] ?? String(index + 1);
}

type LeaderCoverProps = {
  leader: Leader;
  // Where the leader comes in the list, counting from 0.
  index: number;
  // How wide the photo shows on screen, so the browser picks the right size.
  sizes: string;
  // Print the name and role along the bottom, as the home page does. The Leadership page
  // prints them beside the cover instead.
  caption?: boolean;
  className?: string;
};

// A leader's cover, like the cover of a fine magazine: the leader stands in front of their
// first name, set large in gold on deep green, with fine rays of light behind. Without a
// photo, the cover shows the name on its own. As it scrolls into view the rays turn into
// place, the name rises and the leader steps up in front of it. On hover the leader comes a
// little closer.
export default function LeaderCover({
  leader,
  index,
  sizes,
  caption = false,
  className = "",
}: LeaderCoverProps) {
  const [firstName, ...rest] = leader.name.split(" ");
  const surname = rest.join(" ");
  // Sized so the first name fills most of the width, however long it is.
  const nameSize = Math.min(26, 86 / (0.68 * firstName.length));
  const surnameSize = Math.min(10.5, 80 / (0.46 * Math.max(surname.length, 1)));

  return (
    <div
      style={{ "--cover-delay": `${index * 150}ms`, animationDelay: `${index * 150}ms` } as CSSProperties}
      className={`leader-cover reveal-up relative isolate aspect-[4/5] overflow-hidden ${
        leader.photo ? "" : "leader-cover-plain"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`cover-rays leader-cover-rays absolute -z-10 aspect-square w-[190%] -translate-x-1/2 -translate-y-1/2 ${
          leader.photo ? "top-[36%] left-[46%]" : "top-[42%] left-1/2"
        }`}
      />

      {leader.photo ? (
        <>
          <p
            aria-hidden="true"
            style={{ fontSize: `${nameSize}cqw` }}
            className="cover-rise absolute inset-x-0 top-[15.5cqw] text-center font-serif leading-[0.8] font-medium tracking-[0.02em] whitespace-nowrap uppercase"
          >
            <span className="cover-name leader-cover-gold inline-block">{firstName}</span>
          </p>
          <div className="cover-step absolute top-[22%] -right-[7%] -bottom-[1%] -left-[5%]">
            <div className="cover-lift relative h-full w-full">
              <Image
                src={leader.photo.src}
                alt={leader.photo.alt}
                fill
                sizes={sizes}
                className="object-contain object-bottom"
              />
            </div>
          </div>
          {/* The leader fades into the green at the bottom. */}
          <span aria-hidden="true" className="leader-cover-shade pointer-events-none absolute inset-0" />
        </>
      ) : (
        <p
          aria-hidden={!caption}
          className="cover-rise absolute inset-0 flex flex-col items-center justify-center pt-[3cqw] text-center"
        >
          <span
            style={{ fontSize: `${nameSize}cqw` }}
            className="leader-cover-gold block font-serif leading-[0.8] font-medium tracking-[0.02em] whitespace-nowrap uppercase"
          >
            {firstName}
          </span>
          {surname && (
            <span
              style={{ fontSize: `${surnameSize}cqw` }}
              className="mt-[3.4cqw] block font-display leading-none whitespace-nowrap text-background italic"
            >
              {surname}
            </span>
          )}
          <span aria-hidden="true" className="leader-cover-diamond mt-[7cqw] block size-[2cqw] rotate-45" />
        </p>
      )}

      {caption && (
        <p className="cover-fade absolute inset-x-[6cqw] bottom-[8.5cqw] text-center">
          {/* A cover without a photo already shows the name in the middle. */}
          {leader.photo && (
            <span className="mb-[1.8cqw] block font-display text-[length:max(15px,7.4cqw)] leading-tight text-background">
              {leader.name}
            </span>
          )}
          <span className="block text-[length:max(9px,3cqw)] font-semibold tracking-[0.3em] text-brand-wheat uppercase">
            {leader.role}
          </span>
        </p>
      )}

      {/* A fine gold line inside the edge, and the number and year along the top. */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-[3.6cqw] border border-[#f4dfa6]/40" />
      <p
        aria-hidden="true"
        className="cover-fade absolute inset-x-[8cqw] top-[7.4cqw] flex items-center justify-between text-brand-wheat/85"
      >
        <span className="font-display text-[length:max(13px,6.4cqw)] leading-none italic">
          {leaderNumeral(index)}
        </span>
        <span className="text-[length:max(9px,2.7cqw)] font-semibold tracking-[0.32em] uppercase">
          {coverLine.replace("{year}", String(since))}
        </span>
      </p>
    </div>
  );
}
