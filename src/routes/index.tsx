import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useRef, useState } from "react";

import { DodgeButton } from "@/components/love/DodgeButton";
import { FloatingHearts } from "@/components/love/FloatingHearts";
import { HeartIcon } from "@/components/love/HeartIcon";
import { Sparkles } from "@/components/love/Sparkles";
import { Button } from "@/components/ui/button";
import { usePageLeave } from "@/hooks/use-page-leave";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hey, My Rasmalai ❤️ — A Surprise from Banti" },
      { name: "description", content: "Banti has something special to show you, My Rasmalai." },
      { property: "og:title", content: "Hey, My Rasmalai ❤️" },
      { property: "og:description", content: "Banti has something special to show you..." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SurprisePage,
});

const teases = [
  "Hehe, nice try! 🙈",
  "Too slow, My Rasmalai 😜",
  "That button is a little shy…",
  "Just press YES ❤️",
  "The YES button misses you 💗",
];

function SurprisePage() {
  const { leaving, go } = usePageLeave();
  const yesRef = useRef<HTMLButtonElement>(null);
  const [dodges, setDodges] = useState(0);
  const onDodge = useCallback(() => setDodges((n) => n + 1), []);

  return (
    <div className="relative min-h-dvh overflow-hidden bg-romance">
      <FloatingHearts count={18} />
      <Sparkles count={16} />

      <main
        className={cn(
          "page-enter relative z-10 mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center px-5 py-16 text-center",
          leaving && "page-leave",
        )}
      >
        <div className="glass-card w-full rounded-[2rem] px-6 py-12 sm:px-12 sm:py-16">
          <div className="mx-auto mb-8 grid size-20 place-items-center rounded-full bg-love shadow-glow">
            <HeartIcon className="size-10 animate-heartbeat text-primary-foreground" />
          </div>

          <h1 className="font-display text-5xl font-semibold leading-[1.05] sm:text-6xl">
            <span className="text-gradient-love">Hey, My Rasmalai...</span> ❤️
          </h1>
          <p className="mt-5 text-lg text-muted-foreground sm:text-xl">
            Banti has something special to show you...
          </p>

          <div className="mx-auto my-10 h-px w-24 bg-blush-deep" />

          <p className="font-display text-2xl font-medium italic text-wine sm:text-3xl">
            Are you curious to see it?
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button ref={yesRef} variant="love" size="xl" onClick={() => go("/letter")}>
              YES ❤️
            </Button>
            <DodgeButton avoidRef={yesRef} onDodge={onDodge} hidden={leaving}>
              NO 🙈
            </DodgeButton>
          </div>

          <p aria-live="polite" className="mt-6 h-8 font-hand text-2xl text-rose">
            {dodges > 0 ? teases[(dodges - 1) % teases.length] : ""}
          </p>
        </div>
      </main>
    </div>
  );
}
