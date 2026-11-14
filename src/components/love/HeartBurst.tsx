import { useEffect, useState, type CSSProperties } from "react";

import { cn } from "@/lib/utils";
import { HeartIcon, SparkleIcon } from "./HeartIcon";

const colors = ["text-cream", "text-blush", "text-blush-deep", "text-rose", "text-gold"];

interface HeartBurstProps {
  x: number;
  y: number;
  count?: number;
  delay?: number;
  flash?: boolean;
}

/** A one-shot explosion of hearts and sparkles that arcs out and gently falls. Removes itself. */
export function HeartBurst({ x, y, count = 36, delay = 0, flash = false }: HeartBurstProps) {
  const [done, setDone] = useState(false);
  const [particles] = useState(() => {
    // Lighter on phones: fewer particles, shorter reach.
    const small = window.innerWidth < 640;
    const n = small ? Math.round(count * 0.65) : count;
    const reach = small ? 0.7 : 1;
    return Array.from({ length: n }, (_, i) => {
      const angle = (i / n) * Math.PI * 2 + Math.random() * 0.5;
      const distance = (110 + Math.random() * 230) * reach;
      return {
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance - 50 * reach,
        fall: 80 + Math.random() * 120,
        size: 10 + Math.random() * 24,
        rot: -160 + Math.random() * 320,
        dur: 1.4 + Math.random() * 0.9,
        sparkle: i % 5 === 0,
        color: colors[i % colors.length],
      };
    });
  });

  useEffect(() => {
    const t = window.setTimeout(() => setDone(true), delay + 2600);
    return () => window.clearTimeout(t);
  }, [delay]);

  if (done) return null;

  return (
    <>
      {flash && (
        <div
          aria-hidden
          className="burst-flash z-40"
          style={{ "--fx": `${x}px`, "--fy": `${y}px`, animationDelay: `${delay}ms` } as CSSProperties}
        />
      )}
      <div aria-hidden className="pointer-events-none fixed z-50" style={{ left: x, top: y }}>
        <span className="burst-ring" style={{ animationDelay: `${delay}ms` }} />
        <span className="burst-ring" style={{ animationDelay: `${delay + 200}ms` }} />
        {particles.map((p, i) => (
          <span
            key={i}
            className={cn("burst-particle opacity-0", p.color)}
            style={
              {
                "--dx": `${p.dx}px`,
                "--dy": `${p.dy}px`,
                "--fall": `${p.fall}px`,
                "--rot": `${p.rot}deg`,
                "--dur": `${p.dur}s`,
                animationDelay: `${delay}ms`,
              } as CSSProperties
            }
          >
            {p.sparkle ? (
              <SparkleIcon style={{ width: p.size * 0.7, height: p.size * 0.7 }} />
            ) : (
              <HeartIcon style={{ width: p.size, height: p.size }} />
            )}
          </span>
        ))}
      </div>
    </>
  );
}
