import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";

import { Button } from "@/components/ui/button";
import { clampToViewport, distanceToPoint, pickDodgePosition, type Point } from "@/lib/dodge";
import { cn } from "@/lib/utils";

interface DodgeButtonProps {
  children: ReactNode;
  /** The button that must always stay easy to reach (YES). */
  avoidRef: RefObject<HTMLElement | null>;
  onDodge?: () => void;
  hidden?: boolean;
}

const TRIGGER_DISTANCE = 60;
const COOLDOWN_MS = 280;

/** A shy button that runs away from the cursor or finger. */
export function DodgeButton({ children, avoidRef, onDodge, hidden }: DodgeButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const lastDodge = useRef(0);
  const [pos, setPos] = useState<Point | null>(null);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);

  const dodge = useCallback(
    (pointer?: Point) => {
      const btn = btnRef.current;
      if (!btn) return;
      const now = performance.now();
      if (now - lastDodge.current < COOLDOWN_MS) return;
      lastDodge.current = now;

      const r = btn.getBoundingClientRect();
      const a = avoidRef.current?.getBoundingClientRect();
      const next = pickDodgePosition({
        viewport: { width: window.innerWidth, height: window.innerHeight },
        button: { width: r.width, height: r.height },
        current: { x: r.left, y: r.top },
        avoid: a ? { x: a.left, y: a.top, width: a.width, height: a.height } : undefined,
        pointer,
      });

      if (!pos) {
        // First escape: pin it where it is, then glide away on the next frames.
        setSize({ width: r.width, height: r.height });
        setPos({ x: r.left, y: r.top });
        requestAnimationFrame(() => requestAnimationFrame(() => setPos(next)));
      } else {
        setPos(next);
      }
      onDodge?.();
    },
    [avoidRef, onDodge, pos],
  );

  // Mouse/pen: run away when the cursor gets close.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const btn = btnRef.current;
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const p = { x: e.clientX, y: e.clientY };
      if (distanceToPoint({ x: r.left, y: r.top, width: r.width, height: r.height }, p) < TRIGGER_DISTANCE) {
        dodge(p);
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [dodge]);

  // Keep it on screen when the window size changes.
  useEffect(() => {
    if (!pos || !size) return;
    const onResize = () =>
      setPos((p) =>
        p ? clampToViewport(p, size, { width: window.innerWidth, height: window.innerHeight }) : p,
      );
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [pos, size]);

  const button = (
    <Button
      ref={btnRef}
      type="button"
      variant="blush"
      size="xl"
      className={cn(pos && "dodge-move fixed z-50", hidden && "invisible")}
      style={pos ? { left: pos.x, top: pos.y } : undefined}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") {
          e.preventDefault();
          dodge({ x: e.clientX, y: e.clientY });
        }
      }}
      onClick={(e) => {
        e.preventDefault();
        lastDodge.current = 0;
        dodge();
      }}
    >
      {children}
    </Button>
  );

  if (!pos) return button;

  return (
    <>
      <span aria-hidden className="inline-block" style={size ?? undefined} />
      {createPortal(button, document.body)}
    </>
  );
}
