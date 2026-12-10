import { createFileRoute } from "@tanstack/react-router";

import { DoodleArrow, DoodleHeart, DoodleSwash } from "@/components/love/Doodles";
import { FloatingHearts } from "@/components/love/FloatingHearts";
import { HeartIcon, SparkleIcon } from "@/components/love/HeartIcon";
import { PageVeil } from "@/components/love/PageVeil";
import { PhotoFrame } from "@/components/love/PhotoFrame";
import { Reveal } from "@/components/love/Reveal";
import { RosePetals } from "@/components/love/RosePetals";
import { Sparkles } from "@/components/love/Sparkles";
import { Button } from "@/components/ui/button";
import { improvements, letter, promises, scrapbook } from "@/content/letter";
import { photos, type Photo } from "@/content/photos";
import { usePageLeave } from "@/hooks/use-page-leave";
import { cn } from "@/lib/utils";
import pressedRose from "@/assets/pressed-rose.png";
import type { CSSProperties } from "react";

export const Route = createFileRoute("/letter")({
  head: () => ({
    meta: [
      { title: "A Little Letter for My Rasmalai 💌" },
      {
        name: "description",
        content: "A handwritten love letter from Banti, with promises and memories for My Rasmalai.",
      },
      { property: "og:title", content: "A Little Letter for My Rasmalai 💌" },
      {
        property: "og:description",
        content: "A love letter from Banti — with promises, memories and one last question.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LetterPage,
});

function Ornament() {
  return (
    <div aria-hidden className="mx-auto mt-6 flex items-center justify-center gap-3 text-rose">
      <span className="h-px w-12 bg-blush-deep sm:w-20" />
      <SparkleIcon className="size-3 text-gold" />
      <HeartIcon className="size-4" />
      <SparkleIcon className="size-3 text-gold" />
      <span className="h-px w-12 bg-blush-deep sm:w-20" />
    </div>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className="font-hand text-2xl text-rose">{eyebrow}</p>
      <h2 className="mt-1 font-display text-4xl font-semibold leading-tight text-wine sm:text-5xl">
        {title}
      </h2>
      <Ornament />
    </Reveal>
  );
}

/** Tiny tilts so the handwriting feels written by hand, not typeset. */
const lineTilts = ["-rotate-[0.3deg]", "rotate-[0.2deg]", "-rotate-[0.15deg]", "rotate-[0.3deg]"];

function LoveLetter({ onProposal }: { onProposal: () => void }) {
  return (
    <Reveal effect="unfold">
      <article className="paper scrapbook-paper relative px-6 pb-12 pt-14 font-hand text-[1.4rem] leading-[2.05rem] text-ink sm:px-10 sm:pt-16 sm:text-[1.5rem] sm:leading-[2.2rem] xl:px-14">
        {/* Wax seal */}
        <div
          aria-hidden
          className="wax-seal absolute -top-8 left-1/2 grid size-16 -translate-x-1/2 place-items-center"
        >
          <HeartIcon className="size-7 animate-heartbeat text-primary-foreground/90" />
        </div>
        <span aria-hidden className="tape-cream absolute -left-4 top-6 h-7 w-24 -rotate-[38deg]" />
        <span aria-hidden className="tape-cream absolute -right-4 top-6 h-7 w-24 rotate-[38deg]" />

        <p className="text-right text-lg text-muted-foreground sm:text-xl">{letter.dateLine}</p>

        <Reveal effect="ink">
          <p className="mt-6 text-[1.85rem] font-semibold text-primary sm:text-[2.2rem]">
            {letter.greeting}
          </p>
        </Reveal>

        {letter.paragraphs.map((p, i) => (
          <Reveal key={i} effect="ink" delay={80}>
            <p className={cn("mt-5 indent-6 sm:mt-6 sm:indent-10", lineTilts[i % lineTilts.length])}>
              {p}
            </p>
          </Reveal>
        ))}

        <Reveal effect="ink" className="mt-12 flex flex-col items-end text-right">
          <p>{letter.signOff}</p>
          <div className="relative mt-1 pr-2">
            <p className="signature-draw px-3 text-[3rem] font-bold leading-none text-primary sm:text-[3.6rem]">
              {letter.signature}
            </p>
            <DoodleSwash className="-mt-1 h-5 w-40 sm:w-48" />
            <DoodleHeart className="absolute -left-5 -top-4 size-7 sm:-left-8 sm:size-9" />
          </div>
        </Reveal>

        <section aria-label="One last thing" className="relative z-10 mt-10 border-t border-paper-line pt-8 text-center">
          <Reveal>
            <HeartIcon className="mx-auto size-6 animate-heartbeat text-rose" />
            <p className="mt-4 font-display text-2xl font-medium italic leading-snug text-wine">
              There is just one last thing I wanna ask of you...
            </p>
            <div className="mt-6 flex justify-center">
              <Button variant="love" size="xl" className="rounded-full" onClick={onProposal}>
                WANNA KNOW? 💗
              </Button>
            </div>
          </Reveal>
        </section>

        <Reveal effect="ink" className="mt-12">
          <p className="max-w-md -rotate-1 text-[1.25rem] leading-snug text-muted-foreground sm:text-[1.45rem]">
            {letter.postscript}
          </p>
        </Reveal>

        {/* Pressed rose tucked into the corner */}
        <img
          src={pressedRose}
          alt=""
          aria-hidden
          loading="lazy"
          width={768}
          height={1024}
          className="pointer-events-none absolute -bottom-10 -right-2 w-20 rotate-[28deg] drop-shadow-lg sm:-bottom-12 sm:-right-6 sm:w-28"
        />
      </article>
    </Reveal>
  );
}

/*
 * Desktop galleries frame the paper without crossing its text. On smaller
 * screens the readable letter leads, followed by two-column photo groups.
 */
const leftLayout = [
  "min-[900px]:w-[94%] min-[900px]:self-start",
  "min-[900px]:w-[86%] min-[900px]:self-end",
  "min-[900px]:w-full",
  "min-[900px]:w-[90%] min-[900px]:self-start",
];
const rightLayout = [
  "min-[900px]:w-[88%] min-[900px]:self-end",
  "min-[900px]:w-full",
  "min-[900px]:w-[92%] min-[900px]:self-start",
  "min-[900px]:w-[86%] min-[900px]:self-end",
];

function PhotoCluster({
  items,
  offset,
  layout,
  className,
}: {
  items: Photo[];
  offset: number;
  layout: string[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 items-start gap-x-5 gap-y-10 sm:gap-x-8 min-[900px]:flex min-[900px]:h-full min-[900px]:flex-col min-[900px]:justify-between min-[900px]:gap-12",
        className,
      )}
    >
      {items.map((photo, i) => (
        <div
          key={i}
          className={cn(
            "relative min-w-0 w-full shrink-0",
            layout[i % layout.length],
          )}
        >
          <PhotoFrame photo={photo} index={i + offset} />
          {(i === 0 || i === 4) && <HeartIcon aria-hidden className="pointer-events-none absolute -right-2 -top-2 z-10 size-6 -rotate-12 text-rose drop-shadow-sm" />}
        </div>
      ))}
    </div>
  );
}

function ScrapNote({ children, className }: { children: string; className?: string }) {
  return (
    <Reveal className={cn("hidden min-[900px]:block", className)}>
      <p className="font-hand text-3xl leading-tight text-rose">{children}</p>
      <DoodleArrow className="mt-1 h-9 w-16" />
    </Reveal>
  );
}

function LetterPage() {
  const { leaving, veilTone, go } = usePageLeave("/proposal");
  const left = photos.slice(0, Math.ceil(photos.length / 2));
  const right = photos.slice(Math.ceil(photos.length / 2));

  return (
    <div className="relative min-h-dvh overflow-x-clip bg-romance">
      <PageVeil mode="enter" />
      {veilTone && <PageVeil mode="leave" tone={veilTone} />}
      <div aria-hidden className="pointer-events-none fixed inset-0">
        <RosePetals count={14} />
        <FloatingHearts count={8} seed={2} />
        <Sparkles count={10} />
      </div>

      <main className={cn("page-enter relative z-10 pb-24", leaving && "page-leave")}>
        {/* Heading */}
        <header className="mx-auto max-w-5xl px-6 pt-12 text-center sm:pt-16">
          <p className="font-hand text-2xl text-rose sm:text-3xl">from Banti, with all his heart</p>
          <h1 className="mt-3 font-hand text-5xl font-semibold leading-[1.1] text-wine sm:text-6xl">
            {scrapbook.heading}
          </h1>
          <Ornament />
        </header>

        {/* Scrapbook */}
        <section
          aria-label="Love letter"
          className="relative mx-auto mt-12 grid max-w-[1400px] grid-cols-1 gap-y-14 px-6 sm:px-10 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,2.8fr)_minmax(0,1fr)] min-[900px]:gap-x-8 xl:gap-x-12"
        >
          <div className="order-2 min-w-0 min-[900px]:order-1 min-[900px]:flex min-[900px]:flex-col min-[900px]:pb-16 min-[900px]:pt-4">
            <ScrapNote className="mb-10 pl-2 -rotate-6">{scrapbook.leftNote}</ScrapNote>
            <PhotoCluster items={left} offset={0} layout={leftLayout} />
            <ScrapNote className="mt-12 pl-2">the best chapters start with you</ScrapNote>
          </div>

          <div className="relative z-10 order-1 min-w-0 pt-8 min-[900px]:order-2">
            <LoveLetter onProposal={() => go("/proposal")} />
          </div>

          <div className="order-3 min-w-0 min-[900px]:flex min-[900px]:flex-col min-[900px]:pb-4 min-[900px]:pt-16">
            <ScrapNote className="mb-12 pl-3 rotate-6">{scrapbook.rightNote}</ScrapNote>
            <Reveal className="mb-10 hidden justify-end min-[900px]:flex">
              <span className="tape-stripe -rotate-6 rounded-sm px-4 py-1 font-hand text-2xl text-wine">
                xoxo
              </span>
            </Reveal>
            <PhotoCluster items={right} offset={left.length} layout={rightLayout} />
          </div>
        </section>

        {/* Promises */}
        <section aria-label="Promises" className="mx-auto mt-28 max-w-6xl px-5">
          <SectionHeading eyebrow="from my heart to yours" title="Things I Promise to Do for You ❤️" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((p, i) => (
              <Reveal
                key={p.title}
                effect="card"
                className="h-full"
                style={
                  {
                    "--delay-sm": `${(i % 2) * 110}ms`,
                    "--delay-lg": `${(i % 4) * 110}ms`,
                  } as CSSProperties
                }
              >
                <div className="glass-card group h-full rounded-3xl p-6 transition-[translate,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-glow">
                  <div className="flex items-center justify-between">
                    <span className="pop-in inline-block">
                      <span className="grid size-12 place-items-center rounded-2xl bg-blush text-primary transition-[rotate,scale] duration-500 group-hover:rotate-6 group-hover:scale-110">
                        <p.icon className="size-6" strokeWidth={1.75} />
                      </span>
                    </span>
                    <span className="font-display text-3xl italic text-blush-deep">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold leading-snug text-wine">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{p.line}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Improvements */}
        <section aria-label="Things I'm improving" className="mx-auto mt-28 max-w-4xl px-5">
          <SectionHeading eyebrow="a promise to grow" title="Things I'm Willing to Improve About Myself" />
          <Reveal className="mt-4 text-center">
            <p className="mx-auto max-w-lg text-lg text-muted-foreground">
              Nobody is perfect — but for you, I want to keep trying, every single day.
            </p>
          </Reveal>
          <ul className="mt-10 space-y-4">
            {improvements.map((item, i) => (
              <li key={item.title}>
                <Reveal delay={i * 80}>
                  <div className="glass-card rounded-3xl p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-display text-2xl font-semibold text-wine">{item.title}</h3>
                      <span className="font-hand text-xl text-rose">work in progress 🌱</span>
                    </div>
                    <p className="mt-1 text-muted-foreground">{item.line}</p>
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="grow-bar h-full rounded-full bg-love"
                        style={{ "--grow": item.progress } as CSSProperties}
                      />
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

      </main>
    </div>
  );
}
