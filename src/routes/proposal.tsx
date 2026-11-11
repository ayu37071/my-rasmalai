import { Link, createFileRoute } from "@tanstack/react-router";
import { useState, type MouseEvent } from "react";

import { BrokenHeart } from "@/components/love/BrokenHeart";
import { FloatingHearts } from "@/components/love/FloatingHearts";
import { HeartBurst } from "@/components/love/HeartBurst";
import { HeartIcon } from "@/components/love/HeartIcon";
import { Sparkles } from "@/components/love/Sparkles";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/proposal")({
  head: () => ({
    meta: [
      { title: "My Rasmalai... ❤️ — One Last Question" },
      {
        name: "description",
        content: "Banti has one last question for My Rasmalai.",
      },
      { property: "og:title", content: "My Rasmalai... ❤️" },
      { property: "og:description", content: "Will you be the love of my life?" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProposalPage,
});

type Answer = "ask" | "yes" | "no";
interface Burst {
  x: number;
  y: number;
  key: number;
}

function ProposalPage() {
  const [answer, setAnswer] = useState<Answer>("ask");
  const [bursts, setBursts] = useState<Burst[]>([]);

  const sayYes = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const key = Date.now();
    setBursts([
      { x: r.left + r.width / 2, y: r.top + r.height / 2, key },
      { x: window.innerWidth / 2, y: window.innerHeight * 0.3, key: key + 1 },
    ]);
    setAnswer("yes");
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="relative min-h-dvh overflow-hidden bg-proposal text-cream">
      {/* Black & white veil for the "no" answer */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 bg-mourning opacity-0 transition-opacity duration-[1600ms]",
          answer === "no" && "opacity-100",
        )}
      />

      <div className={cn("mono-fade relative min-h-dvh", answer === "no" && "grayscale")}>
        {answer !== "no" && (
          <FloatingHearts
            key={answer}
            tone="dark"
            count={answer === "yes" ? 42 : 18}
            speed={answer === "yes" ? 1.8 : 1}
            seed={answer === "yes" ? 9 : 3}
          />
        )}
        {answer !== "no" && <Sparkles tone="dark" count={answer === "yes" ? 24 : 14} />}

        <main className="page-enter relative z-10 flex min-h-dvh items-center justify-center px-5 py-16">
          {answer === "ask" && <AskView onYes={sayYes} onNo={() => setAnswer("no")} />}
          {answer === "yes" && <YesView />}
          {answer === "no" && <NoView />}
        </main>
      </div>

      {bursts.map((b, i) => (
        <HeartBurst key={b.key} x={b.x} y={b.y} delay={i * 350} count={i === 0 ? 36 : 28} />
      ))}
    </div>
  );
}

function AskView({
  onYes,
  onNo,
}: {
  onYes: (e: MouseEvent<HTMLButtonElement>) => void;
  onNo: () => void;
}) {
  return (
    <div className="view-enter mx-auto max-w-3xl text-center">
      <p className="font-hand text-2xl text-blush sm:text-3xl">one last question…</p>
      <h1 className="mt-2 font-display text-[3.4rem] font-semibold leading-[1] sm:text-8xl">
        My Rasmalai... ❤️
      </h1>
      <p className="mx-auto mt-8 max-w-xl font-display text-[1.75rem] font-medium italic leading-snug text-cream/90 sm:text-4xl">
        Will you be the love of my life and my girlfriend?
      </p>
      <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <span className="inline-flex animate-heartbeat">
          <Button variant="cream" size="xl" className="min-w-44" onClick={onYes}>
            YESSS! ❤️
          </Button>
        </span>
        <Button variant="veil" size="xl" className="min-w-44" onClick={onNo}>
          NO 💔
        </Button>
      </div>
    </div>
  );
}

function YesView() {
  return (
    <div role="status" className="view-enter mx-auto max-w-2xl text-center">
      <div className="glass-dark mx-auto mb-10 grid size-28 place-items-center rounded-full">
        <HeartIcon className="size-16 animate-heartbeat text-cream" />
      </div>
      <h1 className="font-display text-[2.4rem] font-semibold leading-[1.1] sm:text-6xl">
        YOU JUST MADE YOUR BANTI THE HAPPIEST PERSON! ❤️
      </h1>
      <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-cream/85 sm:text-xl">
        Thank you for giving us a chance, My Rasmalai. Here's to all the beautiful memories waiting
        for us.
      </p>
      <p className="mt-10 font-hand text-4xl text-blush sm:text-5xl">Forever your Banti. 💌</p>
      <Link
        to="/"
        className="mt-14 inline-block text-sm tracking-wide text-cream/60 underline-offset-4 transition-colors hover:text-cream hover:underline"
      >
        Relive it from the beginning
      </Link>
    </div>
  );
}

function NoView() {
  return (
    <div role="status" className="view-enter mx-auto max-w-xl text-center">
      <BrokenHeart />
      <p className="mt-12 font-display text-3xl font-medium leading-snug sm:text-4xl">
        Thank you for reading my little confession, My Rasmalai. ❤️
      </p>
      <Link
        to="/"
        className="mt-14 inline-block text-sm tracking-wide text-cream/60 underline-offset-4 transition-colors hover:text-cream hover:underline"
      >
        Back to the beginning
      </Link>
    </div>
  );
}
