import { useNavigate } from "@tanstack/react-router";
import { useCallback, useRef, useState } from "react";

type PagePath = "/" | "/letter" | "/proposal";

/** Plays the page "leave" animation, then navigates. Instant when reduced motion is on. */
export function usePageLeave() {
  const navigate = useNavigate();
  const [leaving, setLeaving] = useState(false);
  const busy = useRef(false);

  const go = useCallback(
    (to: PagePath) => {
      if (busy.current) return;
      busy.current = true;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setLeaving(true);
      window.setTimeout(() => {
        navigate({ to });
      }, reduce ? 0 : 480);
    },
    [navigate],
  );

  return { leaving, go };
}
