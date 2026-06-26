"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import { staggerContainer, fadeUp, defaultTransition } from "@/lib/animations";
import { AnimatedCard } from "@/components/ui/AnimatedCard";
import { Section, SectionHeader } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <AnimatedCard hover={false} className="!p-0">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left md:px-8"
        aria-expanded={isOpen}
      >
        <span className="text-base font-medium tracking-tight text-foreground">
          {question}
        </span>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-muted transition-transform duration-300",
            isOpen && "rotate-180"
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-sm leading-relaxed text-muted md:px-8 md:pb-6">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatedCard>
  );
}

export function FAQ() {
  const { faq } = siteConfig;
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  if (!faq) return null;

  return (
    <Section id="faq">
      <SectionHeader eyebrow={faq.eyebrow} headline={faq.headline} />
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={staggerContainer}
        className="mx-auto max-w-2xl space-y-3"
      >
        {faq.items.map((item, index) => (
          <motion.div key={item.question} variants={fadeUp} transition={defaultTransition}>
            <FAQItem
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            />
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
