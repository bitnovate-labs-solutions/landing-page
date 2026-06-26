"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { DashboardMockup } from "@/components/mockups";
import {
  defaultTransition,
  blurSlideUp,
  staggerContainer,
  blurIn,
  smoothTransition,
} from "@/lib/animations";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { GenerativeBackground } from "@/components/ui/GenerativeBackground";
import { MagneticButtonLink } from "@/components/ui/MagneticButtonLink";
import { cn } from "@/lib/utils";

function HeroBackgroundVideo({
  src,
  poster,
}: {
  src: string;
  poster?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    const play = () => {
      video.play().catch(() => {
        // Autoplay blocked — poster remains visible
      });
    };

    if (video.readyState >= 2) {
      play();
    } else {
      video.addEventListener("loadeddata", play, { once: true });
    }

    return () => video.removeEventListener("loadeddata", play);
  }, [src]);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={poster}
      className="absolute inset-0 h-full w-full object-cover"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

export function Hero() {
  const { hero } = siteConfig;
  const ref = useRef<HTMLElement>(null);
  const accentDelay = hero.headline.length * 0.018 + 0.12;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const mockupY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const mockupScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden">
      {/* Background video layer */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <HeroBackgroundVideo src={hero.videoSrc} poster={hero.videoPoster} />
        <div className="absolute inset-0 bg-white/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/55 to-white" />
        <GenerativeBackground />
      </div>

      {/* Foreground content */}
      <div className="relative z-10 flex min-h-[100svh] flex-col">
        {/* Text + CTAs */}
        <motion.div
          style={{ y: contentY }}
          className="flex flex-col items-center px-5 pt-24 pb-12 text-center sm:px-6 sm:pb-16 lg:px-8"
        >
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="mx-auto w-full max-w-3xl"
          >
            {hero.badge && (
              <motion.div variants={blurIn} transition={defaultTransition}>
                <span className="inline-flex items-center rounded-full border border-border bg-white/70 px-4 py-1.5 text-sm font-medium tracking-tight text-muted shadow-sm backdrop-blur-md">
                  <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
                  {hero.badge}
                </span>
              </motion.div>
            )}

            <motion.h1
              variants={blurSlideUp}
              transition={{ ...smoothTransition, delay: 0.1 }}
              className={cn(
                "mt-6 text-foreground",
                "text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl",
              )}
            >
              <AnimatedText
                text={hero.headline}
                as="span"
                variant="sans"
                mode="char"
                trigger="load"
                className="font-medium"
              />
              {hero.headlineAccent && (
                <>
                  <br />
                  <span className="text-muted">
                    <AnimatedText
                      text={hero.headlineAccent}
                      as="span"
                      delay={accentDelay}
                      mode="char"
                      trigger="load"
                      variant="display-italic"
                    />
                  </span>
                </>
              )}
            </motion.h1>

            <motion.p
              variants={blurIn}
              transition={{ ...defaultTransition, delay: 0.4 }}
              className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg"
            >
              {hero.description}
            </motion.p>

            <motion.div
              variants={blurSlideUp}
              transition={{ ...defaultTransition, delay: 0.5 }}
              className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <MagneticButtonLink href={hero.primaryCta.href} size="lg">
                {hero.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </MagneticButtonLink>
              {hero.secondaryCta && (
                <MagneticButtonLink
                  href={hero.secondaryCta.href}
                  variant="secondary"
                  size="lg"
                >
                  {hero.secondaryCta.label}
                </MagneticButtonLink>
              )}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Product mockup — anchored to bottom */}
        <motion.div
          style={{ y: mockupY, scale: mockupScale }}
          className="mx-auto mt-4 w-full max-w-5xl shrink-0 px-5 pb-12 sm:mt-6 sm:px-6 lg:mt-8 lg:px-8 lg:pb-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 60, filter: "blur(16px)", rotateX: 6 }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)", rotateX: 0 }}
            transition={{ ...smoothTransition, delay: 0.65, duration: 1.1 }}
            className="relative mx-auto w-full"
          >
            <div
              aria-hidden
              className="absolute -inset-4 rounded-3xl bg-gradient-to-t from-foreground/[0.04] via-foreground/[0.02] to-transparent blur-2xl sm:-inset-6"
            />
            <div className="relative aspect-[16/10] min-h-[300px] overflow-hidden rounded-xl border border-border bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.12)] sm:min-h-[360px] lg:min-h-[420px]">
              <DashboardMockup size="hero" className="h-full rounded-none border-0 shadow-none" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
