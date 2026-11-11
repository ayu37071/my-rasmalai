import { useState, type CSSProperties } from "react";

import { cn } from "@/lib/utils";
import { HeartIcon } from "./HeartIcon";

const colors = ["text-cream", "text-blush", "text-blush-deep", "text-rose", "text-gold"];

interface HeartBurstProps {
  x: number;
  y: number;
  count?: number;
  delay?: number;
}

/** A one-shot explosion of hearts radiating from a point on screen. */
export function HeartBurst({ x, y, count = 36, delay = 0 }: HeartBurstProps) {
  const [particles] = useState(() =>
    Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const distance = 120 + Math.random() * 220;
      return {
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance - 40,
        size: 12 + Math.random() * 22,
        rot: -120 + Math.random() * 240,
        dur: 1.1 + Math.random() * 0.8,
        color: colors[i % colors.length],
      };
    }),
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed z-50"
      style={{ left: x, top: y }}
    >
      <span className="burst-ring" style={{ animationDelay: `${delay}ms` }} />
      <span className="burst-ring" style={{ animationDelay: `${delay + 180}ms` }} />
      {particles.map((p, i) => (
        <span
          key={i}
          className={cn("burst-particle opacity-0", p.color)}
          style={
            {
              "--dx": `${p.dx}px`,
              "--dy": `${p.dy}px`,
              "--rot": `${p.rot}deg`,
              "--dur": `${p.dur}s`,
              animationDelay: `${delay}ms`,
            } as CSSProperties
          }
        >
          <HeartIcon style={{ width: p.size, height: p.size }} />
        </span>
      ))}
    </div>
  );
}
