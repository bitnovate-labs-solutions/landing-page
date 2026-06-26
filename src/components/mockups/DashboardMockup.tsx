"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Bell,
  Home,
  MessageSquare,
  Search,
  Settings,
  Users,
  Zap,
} from "lucide-react";
import { staggerFast, fadeUp, defaultTransition } from "@/lib/animations";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: Home, label: "Home" },
  { icon: BarChart3, label: "Analytics" },
  { icon: MessageSquare, label: "Chat" },
  { icon: Zap, label: "Automations" },
  { icon: Users, label: "Team" },
  { icon: Settings, label: "Settings" },
];

export function DashboardMockup({
  className,
  size = "default",
}: {
  className?: string;
  size?: "default" | "hero";
}) {
  const isHero = size === "hero";

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-white shadow-xl shadow-black/5",
        isHero && "flex h-full min-h-[320px] flex-col sm:min-h-[380px] lg:min-h-[420px]",
        className
      )}
    >
      {/* Title bar */}
      <div
        className={cn(
          "flex shrink-0 items-center gap-2 border-b border-border bg-surface px-4 py-3",
          isHero && "px-5 py-4"
        )}
      >
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
        </div>
        <div className="mx-auto flex h-6 w-48 items-center rounded-md bg-surface px-3 sm:w-56">
          <Search className="mr-2 h-3 w-3 text-muted/50" />
          <span className={cn("text-muted/50", isHero ? "text-xs" : "text-[10px]")}>
            {siteConfig.appDomain ?? `app.${siteConfig.name.toLowerCase()}.com`}
          </span>
        </div>
        <Bell className="h-3.5 w-3.5 text-muted/50" />
      </div>

      <div className={cn("flex", isHero && "min-h-0 flex-1")}>
        {/* Sidebar */}
        <div
          className={cn(
            "hidden w-14 shrink-0 border-r border-border bg-surface/80 py-4 sm:block md:w-36",
            isHero && "py-5 md:w-40"
          )}
        >
          {navItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.05 }}
              className={cn(
                "mx-2 mb-1 flex items-center gap-2 rounded-lg px-2 py-2 text-muted/60",
                i === 0 && "bg-foreground/5 text-foreground"
              )}
            >
              <item.icon className={cn("shrink-0", isHero ? "h-4 w-4" : "h-3.5 w-3.5")} />
              <span
                className={cn(
                  "hidden font-medium md:inline",
                  isHero ? "text-xs" : "text-[10px]"
                )}
              >
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Main content */}
        <div className={cn("flex-1 p-4", isHero && "flex flex-col p-5 sm:p-6")}>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerFast}
            className={cn("space-y-3", isHero && "flex flex-1 flex-col space-y-4 sm:space-y-5")}
          >
            <motion.div variants={fadeUp} transition={defaultTransition}>
              <p className={cn("text-muted", isHero ? "text-xs" : "text-[10px]")}>
                Good morning, Sarah
              </p>
              <p
                className={cn(
                  "font-medium text-foreground",
                  isHero ? "text-base sm:text-lg" : "text-sm"
                )}
              >
                Team overview
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              transition={defaultTransition}
              className={cn("grid grid-cols-3 gap-2", isHero && "gap-3")}
            >
              {[
                { label: "Tasks done", value: "127", change: "+12%" },
                { label: "Automations", value: "34", change: "+8%" },
                { label: "Team active", value: "18", change: "100%" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={cn(
                    "rounded-lg border border-border bg-surface",
                    isHero ? "p-3.5" : "p-2.5"
                  )}
                >
                  <p className={cn("text-muted", isHero ? "text-[10px]" : "text-[9px]")}>
                    {stat.label}
                  </p>
                  <p
                    className={cn(
                      "font-medium text-foreground",
                      isHero ? "text-lg" : "text-base"
                    )}
                  >
                    {stat.value}
                  </p>
                  <p className={cn("text-green-600", isHero ? "text-[10px]" : "text-[9px]")}>
                    {stat.change}
                  </p>
                </div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp}
              transition={defaultTransition}
              className={cn(
                "rounded-lg border border-border bg-surface",
                isHero ? "flex flex-1 flex-col p-4" : "p-3"
              )}
            >
              <p
                className={cn(
                  "mb-2 font-medium text-foreground",
                  isHero ? "text-xs" : "text-[10px]"
                )}
              >
                Weekly activity
              </p>
              <div
                className={cn(
                  "flex flex-1 items-end gap-1",
                  isHero ? "min-h-[88px] sm:min-h-[100px]" : "h-16"
                )}
              >
                {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 0.6 + i * 0.08, duration: 0.5 }}
                    className="flex-1 rounded-sm bg-foreground/15"
                  />
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              transition={defaultTransition}
              className={cn("space-y-1.5", isHero && "space-y-2")}
            >
              {["Deploy staging pipeline", "Review Q4 roadmap", "Sync with design"].map(
                (task, i) => (
                  <div
                    key={task}
                    className={cn(
                      "flex items-center gap-2 rounded-md border border-border bg-surface",
                      isHero ? "px-3 py-2" : "px-2.5 py-1.5"
                    )}
                  >
                    <div
                      className={cn(
                        "rounded border",
                        isHero ? "h-3.5 w-3.5" : "h-3 w-3",
                        i === 0
                          ? "border-green-500/60 bg-green-500/15"
                          : "border-border"
                      )}
                    />
                    <span className={cn("text-muted", isHero ? "text-xs" : "text-[10px]")}>
                      {task}
                    </span>
                  </div>
                )
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
