"use client";

import { X } from "lucide-react";
import type { TimelineItem } from "@/data/timeline";

interface TimelineModalProps {
  item: TimelineItem;
  onClose: () => void;
}

export default function TimelineModal({ item, onClose }: TimelineModalProps) {
  const faceClass = item.featured ? "liquid-glass-featured" : "liquid-glass";

  return (
    <div
      className="timeline-modal-overlay fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="timeline-modal-title"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-white/50 text-[#64748b] backdrop-blur-md transition-colors hover:bg-white/70 hover:text-[#2f6fed] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f6fed]/30 sm:top-6 sm:right-6"
        aria-label="Close"
      >
        <X className="h-5 w-5" />
      </button>

      <div
        className={[
          "timeline-modal-card w-[90vw] max-w-[760px] rounded-2xl px-6 py-6 text-left sm:px-8 sm:py-7",
          faceClass,
        ].join(" ")}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="timeline-modal-scroll max-h-[80vh] overflow-y-auto pr-1">
          <h3
            id="timeline-modal-title"
            className="text-sm font-medium leading-snug text-[#2f6fed]/80 md:text-base"
          >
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

          <ul className="mt-5 space-y-2.5 text-xs leading-relaxed text-[#64748b] md:text-sm">
            {item.details.map((detail) => (
              <li key={detail.slice(0, 24)} className="relative pl-4">
                <span
                  className="absolute top-2 left-0 h-1 w-1 rounded-full bg-[#94a3b8]"
                  aria-hidden
                />
                {detail}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
