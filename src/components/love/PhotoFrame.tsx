import { useState, type CSSProperties } from "react";
import { Camera } from "lucide-react";

import type { Photo } from "@/content/photos";
import { cn } from "@/lib/utils";
import { PaperClip } from "./Doodles";

interface PhotoFrameProps {
  photo: Photo;
  index: number;
  className?: string;
}

function Attachment({ type }: { type: Photo["attach"] }) {
  if (type === "clip") {
    return <PaperClip className="absolute -top-5 left-5 z-10 h-12 w-5 -rotate-6 sm:h-16 sm:w-6" />;
  }
  if (type === "pin") {
    return (
      <span
        aria-hidden
        className="wax-seal absolute -top-2.5 left-1/2 z-10 size-4 -translate-x-1/2 sm:size-5"
      />
    );
  }
  if (type === "corners") {
    return (
      <>
        <span aria-hidden className="tape-stripe absolute -left-3 -top-2 h-4 w-12 -rotate-[40deg] sm:h-5 sm:w-16" />
        <span aria-hidden className="tape-stripe absolute -bottom-2 -right-3 h-4 w-12 -rotate-[40deg] sm:h-5 sm:w-16" />
      </>
    );
  }
  return (
    <span
      aria-hidden
      className="tape-cream absolute -top-3 left-1/2 h-5 w-14 -translate-x-1/2 -rotate-3 sm:h-6 sm:w-20"
    />
  );
}

/** A polaroid stuck into the scrapbook. Shows a soft placeholder until a real photo is added. */
export function PhotoFrame({ photo, index, className }: PhotoFrameProps) {
  // A missing or mistyped photo file falls back to the placeholder instead of a broken image.
  const [failed, setFailed] = useState(false);
  const showPhoto = Boolean(photo.src) && !failed;
  return (
    <figure
      className={cn("polaroid relative animate-float-soft", className)}
      style={{ "--tilt": `${photo.tilt}deg`, animationDelay: `${index * -1.3}s` } as CSSProperties}
    >
      <Attachment type={photo.attach} />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2px]">
        {showPhoto ? (
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 border-2 border-dashed border-blush-deep bg-linear-to-br from-blush to-cream p-2 text-center text-rose">
            <Camera className="size-5 sm:size-7" strokeWidth={1.5} />
            <span className="font-hand text-sm leading-none sm:text-lg">Photo {index + 1}</span>
          </div>
        )}
      </div>
      <figcaption className="px-1 py-1.5 text-center font-hand text-sm leading-tight text-ink sm:py-2 sm:text-lg">
        {photo.caption}
      </figcaption>
    </figure>
  );
}
