"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { siteConfig } from "@/config/site";
import { ProductMockup } from "@/components/mockups";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { blurIn, smoothTransition } from "@/lib/animations";
import type { GalleryItem } from "@/lib/types";
import { cn } from "@/lib/utils";

function GallerySlide({
  index,
  total,
  activeIndex,
  tag,
  title,
  description,
  mockup,
  fullWidth = true,
}: {
  index: number;
  total: number;
  activeIndex: number;
  tag?: string;
  title: string;
  description: string;
  mockup: GalleryItem["mockup"];
  fullWidth?: boolean;
}) {
  const isActive = index === activeIndex;
  const distance = Math.abs(index - activeIndex);

  return (
    <div
      className={cn(
        "flex h-full shrink-0 items-center justify-center px-5 sm:px-8",
        fullWidth ? "w-screen" : "w-full"
      )}
    >
      <motion.div
        animate={{
          opacity: isActive ? 1 : 0.35,
          scale: isActive ? 1 : 0.94,
          filter: isActive ? "blur(0px)" : "blur(4px)",
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16"
      >
        <div className={cn(index % 2 === 1 && "lg:order-2")}>
          <motion.span
            initial={{ opacity: 0, x: -12 }}
            animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0.5, x: 0 }}
            transition={{ duration: 0.5 }}
            className="font-sans text-xs font-medium tracking-[0.14em] text-accent uppercase"
          >
            {tag ?? `0${index + 1}`} / 0{total}
          </motion.span>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.6, y: 10 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-3 font-display text-3xl font-normal tracking-tight text-foreground sm:text-4xl md:text-5xl"
          >
            {title}
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.5, y: 8 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 max-w-md text-base leading-relaxed text-muted"
          >
            {description}
          </motion.p>
        </div>

        <motion.div
          className={cn(index % 2 === 1 && "lg:order-1")}
          initial={{ opacity: 0, y: 32, rotateX: 4 }}
          animate={
            isActive
              ? { opacity: 1, y: 0, rotateX: 0 }
              : { opacity: 0.5, y: 16, rotateX: 2 }
          }
          transition={{ duration: 0.7, delay: distance * 0.05 }}
          style={{ transformPerspective: 1200 }}
        >
          <div className="relative overflow-hidden rounded-2xl border border-border bg-white p-1 shadow-xl shadow-black/5">
            <ProductMockup type={mockup} />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

function GalleryHeader({
  gallery,
  compact = false,
}: {
  gallery: NonNullable<typeof siteConfig.gallery>;
  compact?: boolean;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={blurIn}
      transition={smoothTransition}
      className={cn("mx-auto max-w-2xl text-center", compact && "max-w-xl")}
    >
      {gallery.eyebrow && (
        <p
          className={cn(
            "font-sans text-sm font-medium tracking-[0.12em] text-accent uppercase",
            compact ? "mb-4" : "mb-2"
          )}
        >
          {gallery.eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-display font-normal tracking-tight text-foreground",
          compact ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl md:text-5xl"
        )}
      >
        <AnimatedText text={gallery.headline} as="span" variant="display" />
      </h2>
      {gallery.description && !compact && (
        <p className="mt-3 text-base leading-relaxed text-muted">
          {gallery.description}
        </p>
      )}
    </motion.div>
  );
}

export function Gallery() {
  const { gallery } = siteConfig;
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const items = gallery?.items ?? [];
  const slideCount = items.length;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", slideCount > 1 ? `-${(slideCount - 1) * 100}%` : "0%"]
  );

  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (slideCount <= 1) return;
    const index = Math.min(
      slideCount - 1,
      Math.max(0, Math.round(value * (slideCount - 1)))
    );
    setActiveIndex(index);
  });

  if (!gallery || slideCount === 0) return null;

  if (prefersReducedMotion) {
    return (
      <section id="gallery" className="border-y border-border bg-surface/30 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <GalleryHeader gallery={gallery} />
          <div className="mt-12 space-y-16">
            {items.map((item, index) => (
              <GallerySlide
                key={item.title}
                index={index}
                total={slideCount}
                activeIndex={index}
                fullWidth={false}
                {...item}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="gallery"
      ref={containerRef}
      className="relative bg-background"
      style={{ height: `${slideCount * 100}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-x-0 top-0 z-20 bg-gradient-to-b from-background via-background/95 to-transparent px-5 pt-24 pb-14 sm:px-8 sm:pb-16">
          <GalleryHeader gallery={gallery} compact />
        </div>

        <motion.div style={{ x }} className="flex h-full pt-36 sm:pt-40">
          {items.map((item, index) => (
            <GallerySlide
              key={item.title}
              index={index}
              total={slideCount}
              activeIndex={activeIndex}
              {...item}
            />
          ))}
        </motion.div>

        <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-background via-background/90 to-transparent px-5 pb-8 pt-12 sm:px-8">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              {items.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Slide ${index + 1} of ${slideCount}`}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-500",
                    index === activeIndex
                      ? "w-8 bg-foreground"
                      : "w-1.5 bg-border hover:bg-muted"
                  )}
                />
              ))}
            </div>
            <span className="font-sans text-sm tabular-nums text-muted">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(slideCount).padStart(2, "0")}
            </span>
          </div>
          <div className="mx-auto mt-4 h-px max-w-6xl overflow-hidden rounded-full bg-border">
            <motion.div
              style={{ width: progressWidth }}
              className="h-full origin-left bg-foreground/40"
            />
          </div>
          <p className="mx-auto mt-3 max-w-6xl text-center font-sans text-xs text-muted/70">
            Scroll to explore
          </p>
        </div>
      </div>
    </section>
  );
}
