"use client";

import Image from "next/image";
import { useId } from "react";
import { cn } from "@/lib/utils";
import { prepareInlineSvg } from "@/lib/svg";
import type { LogoItem } from "@/lib/types";
import { getLogoIcon, resolveLogoSvg } from "./logo-icons";

type SvgInlineProps = {
  svg: string;
  title: string;
  className?: string;
};

function SvgInline({ svg, title, className }: SvgInlineProps) {
  const idSuffix = useId().replace(/:/g, "");
  const cleaned = prepareInlineSvg(svg, idSuffix);

  return (
    <span
      role="img"
      aria-label={title}
      className={cn(
        "inline-flex text-foreground [&>svg]:h-full [&>svg]:w-auto [&>svg]:max-w-none",
        className
      )}
      dangerouslySetInnerHTML={{ __html: cleaned }}
    />
  );
}

type BrandLogoProps = {
  logo: LogoItem;
  className?: string;
};

export function BrandLogo({ logo, className }: BrandLogoProps) {
  const baseClass = cn("shrink-0", className);

  if (logo.src) {
    return (
      <Image
        src={logo.src}
        alt={logo.name}
        width={160}
        height={40}
        className={cn(
          baseClass,
          "h-8 w-auto object-contain opacity-50 grayscale transition-all hover:opacity-100 hover:grayscale-0"
        )}
      />
    );
  }

  const icon = logo.brand ? getLogoIcon(logo.brand) : undefined;

  if (!icon) {
    return (
      <span className={cn(baseClass, "text-base font-semibold tracking-tight")}>
        {logo.name}
      </span>
    );
  }

  const { svg, style } = resolveLogoSvg(icon, logo.variant);
  const logoTone =
    "opacity-50 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0";

  if (style === "icon-with-label") {
    return (
      <div
        className={cn(
          baseClass,
          "flex items-center gap-2.5",
          logoTone
        )}
      >
        <SvgInline
          svg={svg}
          title={logo.name}
          className="h-6 w-6 shrink-0"
        />
        <span className="whitespace-nowrap text-base font-semibold tracking-tight text-foreground/80">
          {logo.name}
        </span>
      </div>
    );
  }

  return (
    <SvgInline
      svg={svg}
      title={logo.name}
      className={cn(baseClass, "h-7 min-w-[5rem] w-auto sm:min-w-[6rem]", logoTone)}
    />
  );
}
