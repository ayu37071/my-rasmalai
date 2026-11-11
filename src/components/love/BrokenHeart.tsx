import { HeartIcon } from "./HeartIcon";

/** A heart that trembles and gently splits in two. */
export function BrokenHeart() {
  return (
    <div aria-hidden className="relative mx-auto size-36 sm:size-44">
      <HeartIcon className="heart-half-left absolute inset-0 size-full text-cream/85" />
      <HeartIcon className="heart-half-right absolute inset-0 size-full text-cream/85" />
    </div>
  );
}
