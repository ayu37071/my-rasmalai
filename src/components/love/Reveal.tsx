import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { cn } from "@/lib/utils";

const effects = {
  rise: "reveal",
  unfold: "reveal-unfold",
  ink: "reveal-ink",
  card: "reveal-card",
} as const;

interface RevealProps {
  children: ReactNode;
  delay?: number;
  effect?: keyof typeof effects;
  className?: string;
  style?: CSSProperties;
}

/** Animates its content in the first time it scrolls into view. */
export function Reveal({ children, delay = 0, effect = "rise", className, style }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      // threshold 0 so very tall blocks (the letter) still reveal on short screens
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible}
      className={cn(effects[effect], className)}
      style={{ "--reveal-delay": `${delay}ms`, ...style } as CSSProperties}
    >
      {children}
    </div>
  );
}
