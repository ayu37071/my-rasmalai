import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";
import { round, seeded } from "@/lib/seeded";
import { HeartIcon } from "./HeartIcon";

type Tone = "light" | "dark";

const palettes: Record<Tone, string[]> = {
  light: ["text-rose", "text-blush-deep", "text-primary", "text-blush"],
  dark: ["text-blush", "text-cream", "text-blush-deep", "text-rose"],
};

interface FloatingHeartsProps {
  count?: number;
  tone?: Tone;
  /** >1 makes hearts rise faster (used for celebrations). */
  speed?: number;
  seed?: number;
  className?: string;
}

export function FloatingHearts({
  count = 16,
  tone = "light",
  speed = 1,
  seed = 1,
  className,
}: FloatingHeartsProps) {
  const palette = palettes[tone];
  const hearts = Array.from({ length: count }, (_, i) => {
    const r = seeded(seed * 1000 + i + 1);
    return {
      left: round(r() * 100),
      size: round(10 + r() * 26),
      dur: round((11 + r() * 12) / speed),
      delay: round(-r() * 22),
      sway: round(3 + r() * 3),
      swayX: round(8 + r() * 24),
      rot: round(-50 + r() * 100),
      alpha: round(0.3 + r() * 0.5),
      color: palette[i % palette.length],
    };
  });

  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {hearts.map((h, i) => (
        <span
          key={i}
          className={cn("floating-heart", h.color)}
          style={
            {
              left: `${h.left}%`,
              "--dur": `${h.dur}s`,
              "--delay": `${h.delay}s`,
              "--sway": `${h.sway}s`,
              "--sway-x": `${h.swayX}px`,
              "--rot": `${h.rot}deg`,
              "--alpha": h.alpha,
            } as CSSProperties
          }
        >
          <span className="block">
            <HeartIcon style={{ width: h.size, height: h.size }} />
          </span>
        </span>
      ))}
    </div>
  );
}
