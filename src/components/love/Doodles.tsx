import type { SVGProps } from "react";

import { cn } from "@/lib/utils";

/** Hand-drawn style heart outline (stroke animates in when inside a <Reveal>). */
export function DoodleHeart({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 44" fill="none" aria-hidden className={cn("text-rose", className)} {...props}>
      <path
        pathLength={1}
        className="doodle-draw"
        d="M24 40C14 32 4 25 5 14 6 6 15 3 21 9c1.6 1.6 2.6 3.4 3 5 .6-2 1.8-4 3.6-5.6C34 3 43 6 43.5 14.5 44 25 34 32 23 40.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Loose curly arrow, like one drawn with a pen in a scrapbook. */
export function DoodleArrow({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 90 60" fill="none" aria-hidden className={cn("text-rose", className)} {...props}>
      <path
        pathLength={1}
        className="doodle-draw"
        d="M4 8c18-6 40 0 44 14 3 10-8 15-12 8-4-8 10-14 22-8 9 5 16 14 20 28M78 50l0-12M78 50l-11-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Hand-drawn underline swash for the signature. */
export function DoodleSwash({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 24" fill="none" aria-hidden className={cn("text-primary", className)} {...props}>
      <path
        pathLength={1}
        className="doodle-draw"
        d="M4 16C40 8 90 6 150 10c18 1 30 3 44-2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PaperClip({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 60" fill="none" aria-hidden className={cn("text-muted-foreground", className)} {...props}>
      <path
        d="M16 12v34a6 6 0 0 1-12 0V10a8 8 0 0 1 16 0v32a2.5 2.5 0 0 1-5 0V14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
