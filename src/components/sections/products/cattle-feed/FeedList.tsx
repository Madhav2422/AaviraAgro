"use client";

import { useState, type PointerEvent } from "react";
import { feeds, type FeedKind } from "./cattleFeedContent";
import FeedCard from "./FeedCard";

type Filter = "All" | FeedKind;

// The filter buttons list only the kinds that some feed actually has, in the order they first appear.
const filters: Filter[] = ["All", ...new Set(feeds.map((feed) => feed.kind))];

export default function FeedList() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? feeds : feeds.filter((feed) => feed.kind === filter);

  // Moves the light in the card under the mouse to where the mouse is.
  const moveSpotlight = (event: PointerEvent<HTMLUListElement>) => {
    const card = (event.target as Element).closest<HTMLElement>(".feed-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  return (
    <>
      <div role="group" aria-label="Show feeds by kind" className="mt-10 flex flex-wrap gap-2.5 xl:mt-14">
        {filters.map((option) => {
          const isActive = option === filter;
          const count =
            option === "All" ? feeds.length : feeds.filter((feed) => feed.kind === option).length;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={isActive}
              onClick={() => setFilter(option)}
              className={`inline-flex items-center gap-2 rounded-full border px-4.5 py-2 text-[14.5px] font-medium transition-colors ${
                isActive
                  ? "border-brand-ink bg-brand-ink text-background"
                  : "border-brand-ink/15 bg-[#fffaf0] text-brand-ink hover:border-brand-ink/40"
              }`}
            >
              {option}
              <span className={`text-[12.5px] ${isActive ? "text-brand-wheat" : "text-brand-muted"}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <ul onPointerMove={moveSpotlight} className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {shown.map((feed) => (
          <FeedCard key={feed.name} feed={feed} index={feeds.indexOf(feed)} />
        ))}
      </ul>
    </>
  );
}
