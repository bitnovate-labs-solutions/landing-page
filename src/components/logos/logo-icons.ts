import type { IconModule } from "@thesvg/icons";
import figma from "@thesvg/icons/figma";
import github from "@thesvg/icons/github";
import linear from "@thesvg/icons/linear";
import notion from "@thesvg/icons/notion";
import stripe from "@thesvg/icons/stripe";
import supabase from "@thesvg/icons/supabase";
import vercel from "@thesvg/icons/vercel";

/** Register thesvg.org slugs used in site config for tree-shaken imports. */
export const logoIcons = {
  vercel,
  linear,
  notion,
  stripe,
  figma,
  github,
  supabase,
} as const satisfies Record<string, IconModule>;

export type LogoSlug = keyof typeof logoIcons;

export type LogoVariant = "wordmark" | "default" | "mono";

export function getLogoIcon(slug: string): IconModule | undefined {
  return logoIcons[slug as LogoSlug];
}

function parseViewBoxAspectRatio(svg: string): number | null {
  const viewBox = svg.match(/viewBox=["']([^"']+)["']/)?.[1];
  if (!viewBox) return null;

  const parts = viewBox.split(/[\s,]+/).map(Number);
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n))) return null;

  const [, , width, height] = parts;
  if (!width || !height) return null;

  return width / height;
}

export function isWideLogoSvg(svg: string): boolean {
  const ratio = parseViewBoxAspectRatio(svg);
  return ratio !== null && ratio >= 2;
}

export function resolveLogoSvg(
  icon: IconModule,
  variant?: LogoVariant
): { svg: string; style: "wordmark" | "icon-with-label" } {
  if (variant === "mono") {
    return {
      svg: icon.variants.mono ?? icon.variants.default,
      style: "icon-with-label",
    };
  }

  if (variant === "default" && icon.variants.default) {
    return {
      svg: icon.variants.default,
      style: isWideLogoSvg(icon.variants.default) ? "wordmark" : "icon-with-label",
    };
  }

  if (variant === "wordmark" && icon.variants.wordmark) {
    return { svg: icon.variants.wordmark, style: "wordmark" };
  }

  if (icon.variants.wordmark) {
    return { svg: icon.variants.wordmark, style: "wordmark" };
  }

  if (icon.variants.default && isWideLogoSvg(icon.variants.default)) {
    return { svg: icon.variants.default, style: "wordmark" };
  }

  return {
    svg: icon.variants.mono ?? icon.variants.default,
    style: "icon-with-label",
  };
}
