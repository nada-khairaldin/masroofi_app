"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import type { LandingCopy } from "@/features/landing/landingContent";
import { FeatureIcon } from "./FeatureIcons";
import { cn } from "@/lib/utils";

export function FeaturesSection({
  copy,
  isRtl = true,
}: {
  copy: LandingCopy["features"];
  isRtl?: boolean;
}) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const prefersReduced = useReducedMotion();

  React.useEffect(() => {
    const root = trackRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestIdx = -1;
        let bestRatio = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= bestRatio) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(idx)) {
              bestRatio = entry.intersectionRatio;
              bestIdx = idx;
            }
          }
        });
        if (bestIdx !== -1) {
          setActiveIndex(bestIdx);
        }
      },
      {
        root,
        threshold: [0.55, 0.75, 0.95],
      }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [copy.items.length]);

  const scrollToCard = React.useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(copy.items.length - 1, index));
      const target = cardRefs.current[clamped];
      if (!target) return;
      target.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "nearest",
        inline: "start",
      });
      setActiveIndex(clamped);
    },
    [copy.items.length, prefersReduced]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToCard(isRtl ? activeIndex - 1 : activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToCard(isRtl ? activeIndex + 1 : activeIndex - 1);
    }
  };

  return (
    <section id="features" className="py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="sr-only">
          <h2>{copy.heading}</h2>
          <p>{copy.subheading}</p>
        </div>

        {/* Mobile Header Row with Eyebrow + Slide Indicator */}
        <div className="md:hidden flex items-center justify-between gap-3 mb-3.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#168A72] dark:text-[#1EB995]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#168A72] dark:bg-[#1EB995]" aria-hidden="true" />
            <span>{copy.eyebrow}</span>
          </span>
          <span className="text-[11px] font-bold text-text-muted tabular-nums">
            {activeIndex + 1} / {copy.items.length}
          </span>
        </div>

        {/* Swipeable Scroll-Snap Carousel on Mobile (< md) -> 4-col Grid on Desktop (md+) */}
        <div
          ref={trackRef}
          role="region"
          aria-roledescription="carousel"
          aria-label={copy.heading}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 scroll-px-4 sm:scroll-px-6 pb-2 md:pb-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#168A72] rounded-2xl"
        >
          {copy.items.map((item, idx) => (
            <motion.div
              key={item.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              data-index={idx}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.42, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="snap-start shrink-0 w-[78vw] max-w-[295px] md:w-auto md:max-w-none group p-5 sm:p-6 rounded-2xl border border-border/80 bg-surface shadow-[0_8px_24px_-12px_rgba(20,37,61,0.08)] dark:shadow-none hover:shadow-md hover:border-[#168A72]/40 md:hover:-translate-y-0.5 transition-all duration-200 flex flex-col items-start md:items-center text-start md:text-center space-y-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#168A72]/8 dark:bg-[#1EB995]/12 flex items-center justify-center group-hover:scale-105 transition-transform">
                <FeatureIcon id={item.id} className="w-9 h-9" />
              </div>

              <h3 className="text-[15px] sm:text-base font-bold text-[#14253D] dark:text-white">
                {item.title}
              </h3>
              <p className="text-[13px] md:text-xs text-text-secondary leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Mobile Carousel Pagination Dots */}
        <div
          className="md:hidden flex items-center justify-center gap-2 mt-3"
          role="tablist"
          aria-label={copy.heading}
        >
          {copy.items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={item.title}
                onClick={() => scrollToCard(idx)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300 cursor-pointer",
                  isActive
                    ? "w-7 bg-[#168A72] dark:bg-[#1EB995]"
                    : "w-2 bg-[#168A72]/25 dark:bg-white/20 hover:bg-[#168A72]/45"
                )}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
