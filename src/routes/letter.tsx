import { createFileRoute } from "@tanstack/react-router";

import { FloatingHearts } from "@/components/love/FloatingHearts";
import { HeartIcon, SparkleIcon } from "@/components/love/HeartIcon";
import { PhotoFrame } from "@/components/love/PhotoFrame";
import { Reveal } from "@/components/love/Reveal";
import { Sparkles } from "@/components/love/Sparkles";
import { Button } from "@/components/ui/button";
import { improvements, letter, promises } from "@/content/letter";
import { photos } from "@/content/photos";
import { usePageLeave } from "@/hooks/use-page-leave";
import { cn } from "@/lib/utils";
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

function LoveLetter() {
  return (
    <article className="paper relative rounded-sm py-16 pl-14 pr-5 font-hand text-[1.4rem] leading-[2.25rem] text-ink sm:pl-16 sm:pr-12 sm:text-[1.6rem]">
      <span aria-hidden className="tape absolute -left-3 top-4 h-6 w-20 -rotate-[35deg]" />
      <span aria-hidden className="tape absolute -right-3 bottom-6 h-6 w-20 -rotate-[35deg]" />
      <div
        aria-hidden
        className="absolute -top-7 left-1/2 grid size-14 -translate-x-1/2 place-items-center rounded-full bg-love shadow-glow"
      >
        <HeartIcon className="size-6 animate-heartbeat text-primary-foreground" />
      </div>

      <Reveal>
        <p className="mb-[2.25rem] text-[1.6rem] font-semibold text-primary sm:text-[1.85rem]">
          {letter.greeting}
        </p>
      </Reveal>
      {letter.paragraphs.map((p, i) => (
        <Reveal key={i} delay={60}>
          <p className="mb-[2.25rem]">{p}</p>
        </Reveal>
      ))}
      <Reveal className="text-right">
        <p>{letter.signOff}</p>
        <p className="text-[2.2rem] font-bold text-primary">{letter.signature}</p>
      </Reveal>
    </article>
  );
}

function LetterPage() {
  const { leaving, go } = usePageLeave();
  const left = photos.slice(0, 3);
  const right = photos.slice(3, 6);

  return (
    <div className="relative min-h-dvh bg-romance">
      <div aria-hidden className="pointer-events-none fixed inset-0">
        <FloatingHearts count={12} seed={2} />
        <Sparkles count={12} />
      </div>

      <main className={cn("page-enter relative z-10 pb-24", leaving && "page-leave")}>
        {/* Heading */}
        <header className="mx-auto max-w-3xl px-5 pt-16 text-center sm:pt-24">
          <p className="font-hand text-2xl text-rose sm:text-3xl">from Banti, with all his heart</p>
          <h1 className="mt-2 font-display text-[2.6rem] font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            <span className="text-gradient-love">A Little Letter for My Rasmalai</span> 💌
          </h1>
          <Ornament />
        </header>

        {/* Scrapbook */}
        <section
          aria-label="Love letter"
          className="mx-auto mt-14 grid max-w-6xl gap-10 px-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,40rem)_minmax(0,1fr)] lg:gap-10"
        >
          <div className="grid grid-cols-3 gap-3 sm:gap-6 lg:grid-cols-1 lg:gap-14 lg:pt-6">
            {left.map((photo, i) => (
              <div key={i} className={cn(i === 1 && "lg:ml-8", i === 2 && "lg:mr-6")}>
                <PhotoFrame photo={photo} index={i} />
              </div>
            ))}
          </div>

          <div className="pt-6">
            <LoveLetter />
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-6 lg:grid-cols-1 lg:gap-14 lg:pt-40">
            {right.map((photo, i) => (
              <div key={i} className={cn(i === 0 && "lg:ml-6", i === 2 && "lg:ml-10")}>
                <PhotoFrame photo={photo} index={i + 3} />
              </div>
            ))}
          </div>
        </section>

        {/* Promises */}
        <section aria-label="Promises" className="mx-auto mt-28 max-w-6xl px-5">
          <SectionHeading eyebrow="from my heart to yours" title="Things I Promise to Do for You ❤️" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={(i % 4) * 90}>
                <div className="glass-card group h-full rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glow">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-blush text-primary transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                      <p.icon className="size-6" strokeWidth={1.75} />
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

        {/* One last thing */}
        <section aria-label="One last thing" className="mx-auto mt-32 max-w-2xl px-5 text-center">
          <Reveal>
            <HeartIcon className="mx-auto size-10 animate-heartbeat text-rose" />
            <p className="mt-6 font-display text-3xl font-medium italic leading-snug text-wine sm:text-4xl">
              There is just one last thing I wanna ask of you...
            </p>
            <div className="mt-10 flex justify-center">
              <span className="inline-flex animate-heartbeat">
                <Button variant="love" size="xl" onClick={() => go("/proposal")}>
                  WANNA KNOW? 💗
                </Button>
              </span>
            </div>
          </Reveal>
        </section>
      </main>
    </div>
  );
}
