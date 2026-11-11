/**
 * Scrapbook photos on the love letter page.
 *
 * To use your own pictures: put the image files in /public/photos/
 * (for example /public/photos/us-1.jpg) and set `src: "/photos/us-1.jpg"`.
 * While `src` is empty, a soft pink placeholder is shown instead.
 */
export interface Photo {
  src: string;
  alt: string;
  caption: string;
  /** Rotation in degrees for the scrapbook look. */
  tilt: number;
  /** How the photo is stuck onto the page. */
  attach: "tape" | "clip" | "pin" | "corners";
}

export const photos: Photo[] = [
  { src: "", alt: "Our first photo together", caption: "where it all began", tilt: -6, attach: "tape" },
  { src: "", alt: "Your beautiful smile", caption: "that smile of yours", tilt: 5, attach: "clip" },
  { src: "", alt: "Us being silly", caption: "us, being silly", tilt: -3, attach: "corners" },
  { src: "", alt: "My favourite view", caption: "my favourite view", tilt: 6, attach: "pin" },
  { src: "", alt: "A day I'll never forget", caption: "a day to remember", tilt: -4, attach: "tape" },
  { src: "", alt: "More memories to come", caption: "so many more to come", tilt: 4, attach: "corners" },
];
