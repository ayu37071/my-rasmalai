import { cn } from "@/lib/utils";
import { HeartIcon } from "./HeartIcon";

export type VeilTone = "blush" | "deep";

interface PageVeilProps {
  /** "enter" fades away when a page opens; "leave" fades in before moving on. */
  mode: "enter" | "leave";
  tone?: VeilTone;
}

/** Soft full-screen curtain with a beating heart, used to crossfade between pages. */
export function PageVeil({ mode, tone = "blush" }: PageVeilProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "page-veil",
        tone === "blush" ? "bg-romance" : "bg-proposal-flat",
        mode === "enter" ? "veil-out" : "veil-in",
      )}
    >
      <HeartIcon
        className={cn("size-12 animate-heartbeat", tone === "blush" ? "text-rose" : "text-cream")}
      />
    </div>
  );
}
