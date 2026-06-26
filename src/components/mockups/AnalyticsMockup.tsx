"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { staggerFast, fadeUp, defaultTransition } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function AnalyticsMockup({ className }: { className?: string }) {
  const linePoints = "0,80 30,60 60,70 90,40 120,50 150,20 180,30 210,10";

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
        <span className="mx-auto text-[10px] text-muted/50">Analytics</span>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerFast}
        className="p-4"
      >
        <motion.div
          variants={fadeUp}
          transition={defaultTransition}
          className="mb-4 flex items-center justify-between"
        >
          <div>
            <p className="text-[10px] text-muted">Revenue growth</p>
            <p className="text-xl font-medium text-foreground">$284,392</p>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-green-400/10 px-2 py-1">
            <TrendingUp className="h-3 w-3 text-green-400" />
            <span className="text-[10px] font-medium text-green-400">
              +24.5%
            </span>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          transition={defaultTransition}
          className="relative mb-4 h-28 rounded-lg border border-border bg-surface p-2"
        >
          <svg
            viewBox="0 0 210 90"
            className="h-full w-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(10,10,10,0.08)" />
                <stop offset="100%" stopColor="rgba(10,10,10,0)" />
              </linearGradient>
            </defs>
            <motion.polyline
              points={`${linePoints} 210,90 0,90`}
              fill="url(#lineGrad)"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            />
            <motion.polyline
              points={linePoints}
              fill="none"
              stroke="rgba(10,10,10,0.5)"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
          </svg>
        </motion.div>

        <motion.div
          variants={fadeUp}
          transition={defaultTransition}
          className="grid grid-cols-2 gap-2"
        >
          {[
            { label: "Conversion", value: "3.2%", width: "32%" },
            { label: "Retention", value: "89%", width: "89%" },
            { label: "Churn", value: "1.1%", width: "11%" },
            { label: "NPS", value: "72", width: "72%" },
          ].map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg border border-border bg-surface p-2.5"
            >
              <p className="text-[9px] text-muted">{metric.label}</p>
              <p className="text-sm font-medium text-foreground">
                {metric.value}
              </p>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-border/40">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: metric.width }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="h-full rounded-full bg-foreground/20"
                />
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
