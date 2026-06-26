"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { blurSlideUp, staggerContainer, defaultTransition, blurIn, smoothTransition } from "@/lib/animations";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

type FormStatus = "idle" | "loading" | "success" | "error";

export function WaitlistCTA() {
  const { waitlist } = siteConfig;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setStatus("error");
        setMessage(data.message ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setMessage(waitlist.successMessage ?? "You're on the list!");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection and try again.");
    }
  }

  return (
    <Section
      id="waitlist"
      className="relative overflow-hidden border-t border-border bg-surface/40"
      containerClassName="max-w-3xl text-center"
    >
      <motion.div
        animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/[0.02] blur-3xl"
      />
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <motion.h2
          variants={blurSlideUp}
          transition={smoothTransition}
          className="font-display text-3xl font-normal tracking-tight text-foreground sm:text-4xl md:text-5xl"
        >
          <AnimatedText text={waitlist.headline} as="span" variant="display" />
        </motion.h2>
        <motion.p
          variants={blurIn}
          transition={{ ...defaultTransition, delay: 0.1 }}
          className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg"
        >
          {waitlist.description}
        </motion.p>

        <motion.div
          variants={blurSlideUp}
          transition={{ ...defaultTransition, delay: 0.2 }}
          className="mt-10"
        >
          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-white p-8 shadow-sm"
            >
              <CheckCircle2 className="h-8 w-8 text-foreground" />
              <p className="text-base font-medium text-foreground">{message}</p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto flex max-w-md flex-col gap-3 sm:max-w-lg sm:flex-row"
            >
              <label htmlFor="waitlist-email" className="sr-only">
                Email address
              </label>
              <input
                id="waitlist-email"
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder={waitlist.placeholder ?? "you@company.com"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === "loading"}
                className="h-12 flex-1 rounded-full border border-border bg-white px-5 text-sm text-foreground shadow-sm placeholder:text-muted/60 transition-colors focus:border-foreground/30 focus:outline-none focus:ring-2 focus:ring-foreground/10 disabled:opacity-50"
              />
              <Button
                type="submit"
                size="lg"
                disabled={status === "loading"}
                className="shrink-0"
              >
                {status === "loading" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    {waitlist.buttonLabel ?? "Join waitlist"}
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
          )}

          {status === "error" && (
            <p className="mt-3 text-sm text-red-400" role="alert">
              {message}
            </p>
          )}

          {waitlist.privacyNote && status !== "success" && (
            <p className="mt-4 text-xs text-muted/70">{waitlist.privacyNote}</p>
          )}
        </motion.div>
      </motion.div>
    </Section>
  );
}
