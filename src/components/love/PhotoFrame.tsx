import type { CSSProperties } from "react";
import { Camera } from "lucide-react";

import type { Photo } from "@/content/photos";
import { cn } from "@/lib/utils";

interface PhotoFrameProps {
  photo: Photo;
  index: number;
  className?: string;
}

/** A taped-on polaroid. Shows a soft placeholder until a real photo is added. */
export function PhotoFrame({ photo, index, className }: PhotoFrameProps) {
  return (
    <figure
      className={cn("polaroid relative animate-float-soft", className)}
      style={{ "--tilt": `${photo.tilt}deg`, animationDelay: `${index * -1.3}s` } as CSSProperties}
    >
      <span
        aria-hidden
        className="tape absolute -top-3 left-1/2 h-5 w-14 -translate-x-1/2 -rotate-3 sm:h-6 sm:w-20"
      />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2px]">
        {photo.src ? (
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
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
