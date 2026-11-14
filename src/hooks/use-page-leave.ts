import { useNavigate, useRouter } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";

import type { VeilTone } from "@/components/love/PageVeil";

type PagePath = "/" | "/letter" | "/proposal";

const toneFor: Record<PagePath, VeilTone> = { "/": "blush", "/letter": "blush", "/proposal": "deep" };

/**
 * Plays the page "leave" animation (content fades, a soft veil covers the screen), then navigates.
 * The next page is preloaded up front so the switch is instant. No delay with reduced motion.
 */
export function usePageLeave(next?: PagePath) {
  const navigate = useNavigate();
  const router = useRouter();
  const [leaving, setLeaving] = useState<VeilTone | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    if (next) router.preloadRoute({ to: next }).catch(() => {});
  }, [next, router]);

  const go = useCallback(
    (to: PagePath) => {
      if (busy.current) return;
      busy.current = true;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setLeaving(toneFor[to]);
      window.setTimeout(() => {
        navigate({ to }).finally(() => {
          busy.current = false;
        });
      }, reduce ? 0 : 520);
    },
    [navigate],
  );

  return { leaving: leaving !== null, veilTone: leaving, go };
}
