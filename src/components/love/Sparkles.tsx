import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";
import { round, seeded } from "@/lib/seeded";
import { SparkleIcon } from "./HeartIcon";

interface SparklesProps {
  count?: number;
  tone?: "light" | "dark";
  className?: string;
}

export function Sparkles({ count = 14, tone = "light", className }: SparklesProps) {
  const color = tone === "light" ? "text-gold" : "text-cream";
  const items = Array.from({ length: count }, (_, i) => {
    const r = seeded(7000 + i);
    return {
      left: round(r() * 100),
      top: round(r() * 100),
      size: round(6 + r() * 12),
      dur: round(2.4 + r() * 3),
      delay: round(r() * 4),
    };
  });

  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {items.map((s, i) => (
        <span
          key={i}
          className={cn("sparkle", color)}
          style={
            {
              left: `${s.left}%`,
              top: `${s.top}%`,
              "--dur": `${s.dur}s`,
              "--delay": `${s.delay}s`,
            } as CSSProperties
          }
        >
          <SparkleIcon style={{ width: s.size, height: s.size }} />
        </span>
      ))}
    </div>
  );
}
