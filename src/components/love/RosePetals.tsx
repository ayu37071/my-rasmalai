import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";
import { round, seeded } from "@/lib/seeded";

const tones = [
  ["var(--blush)", "var(--rose)"],
  ["var(--blush-deep)", "var(--primary)"],
  ["var(--cream)", "var(--blush-deep)"],
] as const;

interface RosePetalsProps {
  count?: number;
  seed?: number;
  className?: string;
}

/** Soft rose petals drifting and tumbling down the page. */
export function RosePetals({ count = 14, seed = 5, className }: RosePetalsProps) {
  const petals = Array.from({ length: count }, (_, i) => {
    const r = seeded(seed * 500 + i + 1);
    return {
      left: round(r() * 100),
      size: round(14 + r() * 16),
      dur: round(15 + r() * 12),
      delay: round(-r() * 28),
      tumble: round(3 + r() * 4),
      swayX: round(10 + r() * 30),
      drift: round(-90 + r() * 180),
      spin: round(120 + r() * 360),
      alpha: round(0.55 + r() * 0.4),
      tone: tones[i % tones.length]!,
    };
  });

  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {petals.map((p, i) => {
        const id = `petal-${seed}-${i}`;
        return (
          <span
            key={i}
            className="rose-petal"
            style={
              {
                left: `${p.left}%`,
                "--dur": `${p.dur}s`,
                "--delay": `${p.delay}s`,
                "--tumble": `${p.tumble}s`,
                "--sway-x": `${p.swayX}px`,
                "--drift": `${p.drift}px`,
                "--spin": `${p.spin}deg`,
                "--alpha": p.alpha,
              } as CSSProperties
            }
          >
            <span className="block">
              <svg viewBox="0 0 24 26" width={p.size} height={round(p.size * 1.1)}>
                <defs>
                  <radialGradient id={id} cx="35%" cy="30%" r="85%">
                    <stop offset="0%" style={{ stopColor: p.tone[0] }} />
                    <stop offset="100%" style={{ stopColor: p.tone[1] }} />
                  </radialGradient>
                </defs>
                <path
                  d="M12 4C10 1.5 6 2 5 6 3.5 12 7 19 12 24 17 19 20.5 12 19 6 18 2 14 1.5 12 4Z"
                  fill={`url(#${id})`}
                />
                <path
                  d="M12 7C11.6 12 11.8 17 12 21"
                  fill="none"
                  strokeWidth="0.6"
                  style={{ stroke: p.tone[1], strokeOpacity: 0.3 }}
                />
              </svg>
            </span>
          </span>
        );
      })}
    </div>
  );
}
