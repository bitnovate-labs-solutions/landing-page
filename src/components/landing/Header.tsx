"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { blurSlideDown, defaultTransition } from "@/lib/animations";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={blurSlideDown}
      transition={defaultTransition}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-white/90 shadow-sm backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <motion.a
          href="#"
          whileHover={{ opacity: 0.7 }}
          className="font-display text-lg font-normal tracking-tight text-foreground"
        >
          {siteConfig.name}
        </motion.a>

        <nav className="hidden items-center gap-8 md:flex">
          {siteConfig.nav.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              whileHover={{ y: -2, opacity: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </motion.a>
          ))}
        </nav>

        <div className="hidden md:block">
          <ButtonLink href="#waitlist" size="sm">
            Join waitlist
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex items-center justify-center rounded-lg p-2 text-foreground md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden border-b border-border bg-white backdrop-blur-md md:hidden"
      >
        <nav className="flex flex-col gap-1 px-5 py-4">
          {siteConfig.nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <ButtonLink href="#waitlist" size="sm" className="mt-2 w-full">
            Join waitlist
          </ButtonLink>
        </nav>
      </motion.div>
    </motion.header>
  );
}
