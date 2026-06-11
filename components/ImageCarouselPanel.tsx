"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    src: "/images/ai-nlp.jpg",
    alt: "AI and NLP",
    labelLines: ["AI & NLP", "Enthusiast"],
  },
  {
    src: "/images/language.jpg",
    alt: "Foreign language learning",
    labelLines: ["Foreign Language", "Learner"],
  },
  {
    src: "/images/social-media.jpg",
    alt: "Social media creation",
    labelLines: ["Social Media", "Creator"],
  },
] as const;

const MARQUEE_REPEAT = 6;

const DISPLAY_SLIDES = [...SLIDES, SLIDES[0]];
const CLONE_INDEX = DISPLAY_SLIDES.length - 1;

const AUTO_DELAY_MS = 5000;
const TRANSITION_MS = 900;
const WHEEL_LOCK_MS = 1100;
const TOUCH_THRESHOLD_PX = 40;
const TRANSITION_STYLE = `transform ${TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;

type SlideChangeSource = "auto" | "wheel" | "touch" | "button" | "dot";

function MarqueeBlock({
  lines,
  hidden,
}: {
  lines: readonly [string, string];
  hidden?: boolean;
}) {
  return (
    <div className="marquee-block" aria-hidden={hidden}>
      <span className="marquee-line">{lines[0]}</span>
      <span className="marquee-line">{lines[1]}</span>
    </div>
  );
}

function MarqueeText({
  labelLines,
  active,
}: {
  labelLines: readonly [string, string];
  active: boolean;
}) {
  const duplicated = Array.from({ length: MARQUEE_REPEAT * 2 }, (_, i) => i);

  return (
    <div
      className={[
        "pointer-events-none absolute inset-x-0 bottom-[10%] z-10 transition-opacity duration-500",
        active ? "opacity-100" : "opacity-0",
      ].join(" ")}
    >
      <div className="marquee-row overflow-hidden">
        <div
          className={[
            "marquee-track",
            active ? "" : "[animation-play-state:paused]",
          ].join(" ")}
        >
          {duplicated.map((i) => (
            <MarqueeBlock
              key={i}
              lines={labelLines}
              hidden={i >= MARQUEE_REPEAT}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ImageCarouselPanel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [enableTransition, setEnableTransition] = useState(true);

  const autoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const unlockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wheelLockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isTransitioningRef = useRef(false);
  const isCloneResettingRef = useRef(false);
  const transitionHandledRef = useRef(false);
  const wheelLockRef = useRef(false);
  const lastManualAtRef = useRef(0);
  const currentIndexRef = useRef(0);
  const enableTransitionRef = useRef(true);
  const trackRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const touchStartY = useRef(0);
  const touchActiveRef = useRef(false);

  const requestSlideChangeRef = useRef<
    (targetIndex: number, source: SlideChangeSource) => void
  >(() => {});
  const requestNextRef = useRef<(source: SlideChangeSource) => void>(() => {});
  const requestPrevRef = useRef<(source: SlideChangeSource) => void>(() => {});
  const requestGoToRef = useRef<(index: number, source: SlideChangeSource) => void>(
    () => {},
  );
  const completeTransitionRef = useRef<() => void>(() => {});
  const startAutoTimerRef = useRef<(delay?: number) => void>(() => {});
  currentIndexRef.current = currentIndex;
  enableTransitionRef.current = enableTransition;
  const activeDotIndex = currentIndex % SLIDES.length;

  const clearAutoTimer = () => {
    if (autoTimerRef.current !== null) {
      clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  };

  const clearUnlockTimer = () => {
    if (unlockTimerRef.current !== null) {
      clearTimeout(unlockTimerRef.current);
      unlockTimerRef.current = null;
    }
  };

  const lockWheel = () => {
    wheelLockRef.current = true;
    if (wheelLockTimerRef.current !== null) {
      clearTimeout(wheelLockTimerRef.current);
    }
    wheelLockTimerRef.current = setTimeout(() => {
      wheelLockRef.current = false;
      wheelLockTimerRef.current = null;
    }, WHEEL_LOCK_MS);
  };

  const canAcceptInput = () =>
    !isTransitioningRef.current &&
    !isCloneResettingRef.current &&
    !wheelLockRef.current;

  startAutoTimerRef.current = (delay = AUTO_DELAY_MS) => {
    clearAutoTimer();
    autoTimerRef.current = setTimeout(() => {
      autoTimerRef.current = null;
      requestNextRef.current("auto");
    }, delay);
  };

  const onSlideSettled = () => {
    isTransitioningRef.current = false;
    lastManualAtRef.current = 0;
    startAutoTimerRef.current(AUTO_DELAY_MS);
  };

  completeTransitionRef.current = () => {
    if (transitionHandledRef.current) return;
    if (!isTransitioningRef.current || isCloneResettingRef.current) return;

    transitionHandledRef.current = true;
    clearUnlockTimer();

    const landed = currentIndexRef.current;

    if (landed === CLONE_INDEX) {
      isCloneResettingRef.current = true;
      setEnableTransition(false);
      setCurrentIndex(0);
      currentIndexRef.current = 0;

      requestAnimationFrame(() => {
        void trackRef.current?.offsetHeight;
        requestAnimationFrame(() => {
          setEnableTransition(true);
          isCloneResettingRef.current = false;
          onSlideSettled();
        });
      });
      return;
    }

    onSlideSettled();
  };

  requestSlideChangeRef.current = (targetIndex, source) => {
    if (isTransitioningRef.current || isCloneResettingRef.current) return;

    if (targetIndex === currentIndexRef.current) {
      if (source !== "auto") {
        lastManualAtRef.current = Date.now();
        clearAutoTimer();
        startAutoTimerRef.current(AUTO_DELAY_MS);
      }
      return;
    }

    if (source === "auto") {
      const elapsed = Date.now() - lastManualAtRef.current;
      if (lastManualAtRef.current > 0 && elapsed < AUTO_DELAY_MS) {
        startAutoTimerRef.current(AUTO_DELAY_MS - elapsed);
        return;
      }
    } else {
      lastManualAtRef.current = Date.now();
      clearAutoTimer();
    }

    transitionHandledRef.current = false;
    isTransitioningRef.current = true;
    setEnableTransition(true);
    setCurrentIndex(targetIndex);

    clearUnlockTimer();
    unlockTimerRef.current = setTimeout(() => {
      unlockTimerRef.current = null;
      completeTransitionRef.current();
    }, TRANSITION_MS + 80);
  };

  requestNextRef.current = (source) => {
    if (source !== "auto" && !canAcceptInput()) return;
    if (source === "auto" && (isTransitioningRef.current || isCloneResettingRef.current)) {
      startAutoTimerRef.current(TRANSITION_MS + 200);
      return;
    }

    const cur = currentIndexRef.current;
    if (cur >= CLONE_INDEX) return;

    requestSlideChangeRef.current(cur + 1, source);

    if (source === "wheel" || source === "touch") {
      lockWheel();
    }
  };

  requestPrevRef.current = (source) => {
    if (source !== "auto" && !canAcceptInput()) return;
    if (source === "auto") return;

    const cur = currentIndexRef.current;
    const prevIndex = cur === 0 ? SLIDES.length - 1 : cur - 1;

    requestSlideChangeRef.current(prevIndex, source);

    if (source === "wheel" || source === "touch") {
      lockWheel();
    }
  };

  requestGoToRef.current = (index, source) => {
    if (source !== "auto" && !canAcceptInput()) return;
    requestSlideChangeRef.current(index, source);
  };

  const handleTransitionEnd = useCallback(
    (e: React.TransitionEvent<HTMLDivElement>) => {
      if (e.currentTarget !== trackRef.current) return;
      if (e.target !== e.currentTarget) return;
      if (e.propertyName !== "transform") return;
      if (!enableTransitionRef.current) return;
      if (!isTransitioningRef.current || isCloneResettingRef.current) return;

      completeTransitionRef.current();
    },
    [],
  );

  useEffect(() => {
    startAutoTimerRef.current(AUTO_DELAY_MS);
    return () => {
      clearAutoTimer();
      clearUnlockTimer();
      if (wheelLockTimerRef.current !== null) {
        clearTimeout(wheelLockTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();

      if (isTransitioningRef.current || wheelLockRef.current) return;

      if (e.deltaY > 0) {
        requestNextRef.current("wheel");
      } else if (e.deltaY < 0) {
        requestPrevRef.current("wheel");
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchActiveRef.current = true;
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!touchActiveRef.current) return;
      e.preventDefault();
      e.stopPropagation();
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!touchActiveRef.current) return;
      touchActiveRef.current = false;

      const endY = e.changedTouches[0].clientY;
      const delta = touchStartY.current - endY;

      if (Math.abs(delta) < TOUCH_THRESHOLD_PX) return;
      if (isTransitioningRef.current || wheelLockRef.current) return;

      if (delta > 0) {
        requestNextRef.current("touch");
      } else {
        requestPrevRef.current("touch");
      }
    };

    const handleTouchCancel = () => {
      touchActiveRef.current = false;
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    el.addEventListener("touchstart", handleTouchStart, { passive: true });
    el.addEventListener("touchmove", handleTouchMove, { passive: false });
    el.addEventListener("touchend", handleTouchEnd, { passive: true });
    el.addEventListener("touchcancel", handleTouchCancel, { passive: true });

    return () => {
      el.removeEventListener("wheel", handleWheel);
      el.removeEventListener("touchstart", handleTouchStart);
      el.removeEventListener("touchmove", handleTouchMove);
      el.removeEventListener("touchend", handleTouchEnd);
      el.removeEventListener("touchcancel", handleTouchCancel);
    };
  }, []);

  return (
    <div
      ref={carouselRef}
      className="group/carousel relative h-[50vh] w-full touch-none overflow-hidden overscroll-none md:h-screen"
      style={{ overscrollBehavior: "contain" }}
    >
      <div
        ref={trackRef}
        className="flex h-full flex-col will-change-transform"
        style={{
          transform: `translateY(-${currentIndex * 100}%)`,
          transition: enableTransition ? TRANSITION_STYLE : "none",
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {DISPLAY_SLIDES.map((slide, index) => (
          <div
            key={`${slide.src}-${index}`}
            className="relative h-[50vh] w-full shrink-0 overflow-hidden md:h-screen"
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index <= 1}
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover transition-transform duration-700 ease-out group-hover/carousel:scale-[1.03]"
            />

            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[22%]"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.45), rgba(0,0,0,0.15), transparent)",
              }}
            />

            <MarqueeText
              labelLines={slide.labelLines}
              active={index === currentIndex}
            />
          </div>
        ))}
      </div>

      <div className="absolute right-4 bottom-4 z-20 flex items-center gap-2 md:right-6 md:bottom-6">
        <button
          type="button"
          aria-label="Previous image"
          onClick={() => requestPrevRef.current("button")}
          className="carousel-glass-control flex h-9 w-9 items-center justify-center rounded-full text-white/90 transition-all duration-300 hover:scale-105 hover:bg-white/35 md:h-10 md:w-10"
        >
          <ChevronLeft className="h-4 w-4 md:h-5 md:w-5" />
        </button>
        <button
          type="button"
          aria-label="Next image"
          onClick={() => requestNextRef.current("button")}
          className="carousel-glass-control flex h-9 w-9 items-center justify-center rounded-full text-white/90 transition-all duration-300 hover:scale-105 hover:bg-white/35 md:h-10 md:w-10"
        >
          <ChevronRight className="h-4 w-4 md:h-5 md:w-5" />
        </button>
      </div>

      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 md:bottom-6">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === activeDotIndex ? "true" : undefined}
            onClick={() => requestGoToRef.current(index, "dot")}
            className={[
              "h-2 rounded-full transition-all duration-300",
              index === activeDotIndex
                ? "w-6 bg-[#5AC8FA] shadow-[0_0_10px_rgba(90,200,250,0.5)]"
                : "w-2 bg-white/40 hover:bg-white/60",
            ].join(" ")}
          />
        ))}
      </div>
    </div>
  );
}
