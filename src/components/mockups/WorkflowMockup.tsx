"use client";

import { motion } from "framer-motion";
import { Bot, Send, Sparkles } from "lucide-react";
import { staggerFast, fadeUp, defaultTransition } from "@/lib/animations";
import { cn } from "@/lib/utils";

const messages = [
  {
    role: "user" as const,
    text: "Summarize our Q4 roadmap and flag blockers",
  },
  {
    role: "ai" as const,
    text: "Found 3 blockers across 12 initiatives. Design system migration is the highest priority — blocking 4 features.",
  },
  {
    role: "user" as const,
    text: "Create tasks for the design team",
  },
];

export function WorkflowMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-white shadow-xl shadow-black/5",
        className
      )}
    >
      <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
        </div>
        <div className="mx-auto flex items-center gap-1.5">
          <Sparkles className="h-3 w-3 text-muted/60" />
          <span className="text-[10px] text-muted/50">AI Assistant</span>
        </div>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerFast}
        className="flex flex-col p-4"
      >
        <div className="mb-3 space-y-2.5">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              transition={{ ...defaultTransition, delay: i * 0.15 }}
              className={cn(
                "flex gap-2",
                msg.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {msg.role === "ai" && (
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground/10">
                  <Bot className="h-3 w-3 text-foreground/70" />
                </div>
              )}
              <div
                className={cn(
                  "max-w-[80%] rounded-xl px-3 py-2 text-[10px] leading-relaxed",
                  msg.role === "user"
                    ? "bg-foreground text-background"
                    : "border border-border bg-surface text-muted"
                )}
              >
                {msg.text}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          variants={fadeUp}
          transition={defaultTransition}
          className="mt-auto flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2"
        >
          <span className="flex-1 text-[10px] text-muted/40">
            Ask anything about your projects...
          </span>
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-foreground text-background">
            <Send className="h-3 w-3" />
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          transition={{ ...defaultTransition, delay: 0.5 }}
          className="mt-3 flex gap-2"
        >
          {["Run report", "Create tasks", "Schedule sync"].map((action) => (
            <span
              key={action}
              className="rounded-full border border-border bg-white px-2.5 py-1 text-[9px] text-muted"
            >
              {action}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
