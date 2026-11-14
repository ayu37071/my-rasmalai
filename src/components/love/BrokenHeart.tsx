import type { CSSProperties } from "react";

import { HeartIcon } from "./HeartIcon";

const shards = [
  { left: "46%", top: "48%", dx: "-26px", rot: "-140deg", delay: "1.7s", size: 7 },
  { left: "52%", top: "60%", dx: "18px", rot: "160deg", delay: "1.85s", size: 5 },
  { left: "49%", top: "36%", dx: "-8px", rot: "90deg", delay: "2s", size: 4 },
];

/** A heart that beats once more, cracks down the middle, then gently splits in two. */
export function BrokenHeart() {
  return (
    <div aria-hidden className="heart-dim relative mx-auto size-36 sm:size-44">
      <HeartIcon className="heart-half-left absolute inset-0 size-full text-cream/85" />
      <HeartIcon className="heart-half-right absolute inset-0 size-full text-cream/85" />
      <svg viewBox="0 0 24 24" fill="none" className="absolute inset-0 size-full">
        <path
          pathLength={1}
          className="crack-draw stroke-ash"
          d="M12.4 5.2 10.6 8.4 13.2 10.6 10.8 13.8 12.8 16.6 12 20.6"
          strokeWidth="0.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {shards.map((s, i) => (
        <span
          key={i}
          className="shard bg-cream/80"
          style={
            {
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              clipPath: "polygon(50% 0, 100% 100%, 0 80%)",
              "--dx": s.dx,
              "--rot": s.rot,
              "--delay": s.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
