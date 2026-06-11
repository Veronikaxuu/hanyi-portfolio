"use client";

import { Search } from "lucide-react";
import type { TimelineItem } from "@/data/timeline";

interface TimelineCardProps {
  item: TimelineItem;
  side: "left" | "right";
  onSelect: (item: TimelineItem) => void;
}

export default function TimelineCard({ item, side, onSelect }: TimelineCardProps) {
  const faceClass = item.featured ? "liquid-glass-featured" : "liquid-glass";

  return (
    <div
      data-timeline-card
      role="button"
      tabIndex={0}
      aria-label={`${item.organization} — view details`}
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(item);
        }
      }}
      className={[
        "timeline-card group relative min-h-[160px] cursor-pointer rounded-2xl px-6 py-5 pb-10 text-left outline-none transition-transform duration-500 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#2f6fed]/30",
        faceClass,
        side === "left" ? "md:mr-8" : "md:ml-8",
      ].join(" ")}
    >
      <h3 className="text-sm font-medium leading-snug text-[#2f6fed]/80 md:text-base">
        {item.organization}
      </h3>

      <p className="mt-1 font-display text-base font-medium tracking-tight text-[#243246] md:text-lg">
        {item.title}
      </p>

      <div className="mt-4 flex flex-wrap gap-x-2 gap-y-2">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="magazine-tag rounded-full px-2 py-0.5 text-[10px] font-medium tracking-wide backdrop-blur-sm md:text-[11px]"
          >
            {tag}
          </span>
        ))}
      </div>

      <span
        className="pointer-events-none absolute right-5 bottom-4 flex items-center gap-1.5 text-xs text-[#94a3b8] transition-colors duration-300 group-hover:text-[#2f6fed]/65"
        aria-hidden
      >
        <Search className="h-3 w-3 shrink-0" />
        <span>click to show more</span>
      </span>
    </div>
  );
}
