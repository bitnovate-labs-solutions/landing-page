"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { blurIn, defaultTransition } from "@/lib/animations";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={defaultTransition}
      className="border-t border-border py-12"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-sm text-muted">{siteConfig.footer.copyright}</p>
        <nav className="flex flex-wrap items-center justify-center gap-6">
          {siteConfig.footer.links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -2, color: "var(--foreground)" }}
              className="text-sm text-muted transition-colors"
            >
              {link.label}
            </motion.a>
          ))}
        </nav>
      </div>
    </motion.footer>
  );
}
