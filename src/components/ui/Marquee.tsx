"use client";

import { Children, cloneElement, isValidElement } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: React.ReactNode;
  className?: string;
  speed?: "slow" | "normal" | "fast";
  reverse?: boolean;
};

const speedMap = {
  slow: "animate-marquee-slow",
  normal: "animate-marquee",
  fast: "animate-marquee-fast",
};

export function Marquee({
  children,
  className,
  speed = "normal",
  reverse = false,
}: MarqueeProps) {
  const items = Children.toArray(children);

  const renderTrack = (track: "a" | "b") =>
    items.map((child, index) => {
      if (!isValidElement(child)) return child;

      return cloneElement(child, {
        key: `${track}-${child.key ?? index}`,
      });
    });

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max items-center gap-14 px-8 sm:gap-20 sm:px-12",
          speedMap[speed],
          reverse && "animate-marquee-reverse"
        )}
      >
        {renderTrack("a")}
        {renderTrack("b")}
      </div>
    </div>
  );
}
