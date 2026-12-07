import Image from "next/image";
import type { Leader } from "./leadersContent";

const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

// A leader's number in Roman numerals, from where they come in the list.
export function leaderNumeral(index: number) {
  return numerals[index] ?? String(index + 1);
}

type LeaderPhotoProps = {
  leader: Leader;
  // How wide the photo shows on screen, so the browser picks the right size.
  sizes: string;
  className?: string;
};

// A leader's photo, shown whole in a wide frame with soft corners and a fine gold line
// floating around it, like a framed print. Until a photo is added, the frame shows the
// leader's name in gold on deep green. As it scrolls into view the photo settles from a
// slight zoom and the gold line closes in around it. On hover the photo leans in a little.
export default function LeaderPhoto({ leader, sizes, className = "" }: LeaderPhotoProps) {
  const [firstName, ...rest] = leader.name.split(" ");
  // Sized so a long first name still fits the frame.
  const nameSize = Math.min(9.5, 70 / (0.68 * firstName.length));

  return (
    <div className={`group reveal-up relative ${className}`}>
      <span
        aria-hidden="true"
        className="leader-photo-line pointer-events-none absolute -inset-[11px] rounded-[29px] border border-brand-gold/40"
      />
      <div className="relative aspect-[3/2] overflow-hidden rounded-[18px] bg-brand-ink shadow-[0_34px_60px_-34px_rgba(20,38,27,0.55)]">
        {leader.photo ? (
          <div className="leader-photo-settle absolute inset-0">
            <Image
              src={leader.photo.src}
              alt={leader.photo.alt}
              fill
              sizes={sizes}
              className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
            />
          </div>
        ) : (
          <div
            role="img"
            aria-label={leader.name}
            className="leader-photo-plain absolute inset-0 flex flex-col items-center justify-center text-center"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[2.2cqw] rounded-[10px] border border-[#f4dfa6]/35"
            />
            <span
              aria-hidden="true"
              style={{ fontSize: `${nameSize}cqw` }}
              className="leader-photo-gold font-serif leading-[0.9] font-medium tracking-[0.04em] whitespace-nowrap uppercase"
            >
              {firstName}
            </span>
            <span
              aria-hidden="true"
              className="mt-[1.4cqw] font-display text-[5.2cqw] whitespace-nowrap text-background italic"
            >
              {rest.join(" ")}
            </span>
            <span aria-hidden="true" className="leader-photo-diamond mt-[3.4cqw] size-[1.1cqw] rotate-45" />
          </div>
        )}
      </div>
    </div>
  );
}
