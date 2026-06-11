"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getSortedTimelineItems, type TimelineItem } from "@/data/timeline";
import TimelineCard from "./TimelineCard";
import TimelineModal from "./TimelineModal";

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const items = getSortedTimelineItems();
  const [selectedItem, setSelectedItem] = useState<TimelineItem | null>(null);

  const closeModal = useCallback(() => setSelectedItem(null), []);

  useEffect(() => {
    if (!selectedItem) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedItem, closeModal]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = section.querySelectorAll("[data-timeline-card]");

    const ctx = gsap.context(() => {
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden px-6 py-28 md:px-12 md:py-36 lg:px-20"
    >
      <div className="page-bg pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <header className="mb-20 text-center">
          <p className="font-mono text-xs tracking-[0.35em] text-[#94a3b8] uppercase">
            Experience
          </p>
          <h2 className="mt-4 font-display text-4xl font-light tracking-tight text-[#243246] md:text-5xl">
            Timeline
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-[#64748b]">
            教育 · 校园 · 实习 — 倒序回顾我的成长路径
          </p>
        </header>

        <div className="relative">
          <div
            className="absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-transparent via-slate-300/35 to-transparent md:left-1/2 md:-translate-x-px"
            aria-hidden
          />

          <div className="flex flex-col gap-16 md:gap-20">
            {items.map((item) => (
              <TimelineRow
                key={item.id}
                item={item}
                onSelect={setSelectedItem}
              />
            ))}
          </div>
        </div>
      </div>

      {selectedItem && (
        <TimelineModal item={selectedItem} onClose={closeModal} />
      )}
    </section>
  );
}

function TimelineNode({ item }: { item: TimelineItem }) {
  return (
    <div
      data-timeline-node
      className={[
        "flex h-14 w-14 shrink-0 items-center justify-center rounded-full",
        item.featured ? "timeline-node-featured" : "timeline-node",
      ].join(" ")}
    >
      <div className="relative h-12 w-12 overflow-hidden rounded-full bg-white/90">
        <Image
          src={item.image}
          alt={item.organization}
          fill
          sizes="56px"
          className="object-contain p-1.5"
        />
      </div>
    </div>
  );
}

function TimelineRow({
  item,
  onSelect,
}: {
  item: TimelineItem;
  onSelect: (item: TimelineItem) => void;
}) {
  const onLeft = item.side === "left";

  return (
    <div className="relative grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-0">
      <div className="absolute top-6 left-4 z-20 -translate-x-1/2 md:top-8 md:left-1/2">
        <div className="md:hidden">
          <TimelineNode item={item} />
        </div>

        <div className="relative hidden md:block">
          <TimelineNode item={item} />

          {item.side === "right" && (
            <div className="absolute top-1/2 right-full flex -translate-y-1/2 items-center">
              <time
                data-timeline-date
                className="timeline-axis-date-inline pr-3"
                dateTime={item.date}
              >
                {item.date}
              </time>
              <span className="timeline-axis-connector" aria-hidden />
            </div>
          )}

          {item.side === "left" && (
            <div className="absolute top-1/2 left-full flex -translate-y-1/2 items-center">
              <span className="timeline-axis-connector" aria-hidden />
              <time
                data-timeline-date
                className="timeline-axis-date-inline pl-3"
                dateTime={item.date}
              >
                {item.date}
              </time>
            </div>
          )}
        </div>
      </div>

      <div
        className={[
          "pl-12 md:pl-0",
          onLeft ? "md:col-start-1 md:pr-6" : "md:col-start-2 md:pl-6",
        ].join(" ")}
      >
        <time
          data-timeline-date
          className="mb-3 block font-mono text-xs tracking-wide text-[#94a3b8] md:hidden"
          dateTime={item.date}
        >
          {item.date}
        </time>
        <TimelineCard item={item} side={item.side} onSelect={onSelect} />
      </div>

      <div
        className={[
          "hidden md:block",
          onLeft ? "md:col-start-2" : "md:col-start-1 md:row-start-1",
        ].join(" ")}
        aria-hidden
      />
    </div>
  );
}
