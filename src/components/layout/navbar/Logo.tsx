import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

type LogoProps = {
  // Uses lighter text for dark backgrounds, like the footer.
  onDark?: boolean;
  // Keeps the coin in the middle of the emblem spinning on its upright middle line.
  turningCoin?: boolean;
};

// The Avvira emblem, cut from the same picture used everywhere on the site, in two pieces so
// the coin can turn: the ring of wheat, leaf and arrow, and the coin on its own under it.
// EMBLEM and COIN are in pixels of the full-size emblem (avvira-emblem.webp).
const EMBLEM = { width: 1623, height: 1675 };
const COIN = { left: 436, top: 355, size: 983 };
const coinBox: CSSProperties = {
  left: `${(COIN.left / EMBLEM.width) * 100}%`,
  top: `${(COIN.top / EMBLEM.height) * 100}%`,
  width: `${(COIN.size / EMBLEM.width) * 100}%`,
  height: `${(COIN.size / EMBLEM.height) * 100}%`,
};

export default function Logo({ onDark = false, turningCoin = false }: LogoProps) {
  return (
    <Link href="/" className="flex w-fit items-center gap-3">
      {/* Change the logo size here: h-14 on phones, xl:h-16 on desktop. */}
      <span className="relative block aspect-[1623/1675] h-14 shrink-0 xl:h-16">
        <span style={coinBox} className="absolute">
          <Image
            src="/images/avvira-emblem-coin.webp"
            alt=""
            width={194}
            height={194}
            loading="eager"
            className={`size-full ${turningCoin ? "logo-coin-spin" : ""}`}
          />
        </span>
        {/* The ring lies over the coin, so the leaf stays in front of it. */}
        <Image
          src="/images/avvira-emblem-ring.webp"
          alt=""
          width={320}
          height={330}
          loading="eager"
          className="absolute inset-0 size-full"
        />
      </span>
      <span className="flex flex-col">
        <span
          className={`font-serif text-[26px] leading-none font-semibold tracking-wide uppercase xl:text-[30px] ${
            onDark ? "text-brand-wheat" : "text-brand-gold"
          }`}
        >
          Avvira
        </span>
        <span
          className={`mt-1.5 text-[10px] leading-none font-semibold tracking-[0.1em] uppercase xl:text-[11.5px] ${
            onDark ? "text-background/80" : "text-brand-green"
          }`}
        >
          Agro Industries
        </span>
      </span>
    </Link>
  );
}
