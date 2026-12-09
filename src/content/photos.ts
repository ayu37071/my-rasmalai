import p1 from "@/assets/photos/us-1.jpg.asset.json";
import p2 from "@/assets/photos/us-2.jpg.asset.json";
import p3 from "@/assets/photos/us-3.jpg.asset.json";
import p4 from "@/assets/photos/us-4.jpg.asset.json";
import p5 from "@/assets/photos/us-5.jpg.asset.json";
import p6 from "@/assets/photos/us-6.jpg.asset.json";
import p7 from "@/assets/photos/us-7.jpg.asset.json";
import p8 from "@/assets/photos/us-8.jpg.asset.json";
import p9 from "@/assets/photos/us-9.jpg.asset.json";
import p10 from "@/assets/photos/us-10.jpg.asset.json";
import p11 from "@/assets/photos/us-11.jpg.asset.json";
import p12 from "@/assets/photos/us-12.jpg.asset.json";
import p13 from "@/assets/photos/us-13.jpg.asset.json";
import p14 from "@/assets/photos/us-14.jpg.asset.json";
import p15 from "@/assets/photos/us-15.jpg.asset.json";
import p16 from "@/assets/photos/us-16.jpg.asset.json";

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
  { src: p1.url, alt: "my sweetheart", caption: "my sweetheart", tilt: -6, attach: "tape" },
  { src: p2.url, alt: "that smile of yours", caption: "that smile of yours", tilt: 5, attach: "clip" },
  { src: p3.url, alt: "us, being silly", caption: "us, being silly", tilt: -3, attach: "corners" },
  { src: p4.url, alt: "my favourite view", caption: "my favourite view", tilt: 6, attach: "pin" },
  { src: p5.url, alt: "a day to remember", caption: "a day to remember", tilt: -4, attach: "tape" },
  { src: p6.url, alt: "my safe place", caption: "my safe place", tilt: 4, attach: "clip" },
  { src: p7.url, alt: "pure happiness", caption: "pure happiness", tilt: -5, attach: "corners" },
  { src: p8.url, alt: "you & me", caption: "you & me", tilt: 3, attach: "pin" },
  { src: p9.url, alt: "forever my rasmalai", caption: "forever my rasmalai", tilt: -2, attach: "tape" },
  { src: p10.url, alt: "so many more to come", caption: "so many more to come", tilt: 5, attach: "clip" },
  { src: p11.url, alt: "arm in arm", caption: "arm in arm, always", tilt: -5, attach: "corners" },
  { src: p12.url, alt: "holding hands", caption: "never letting go", tilt: 4, attach: "tape" },
  { src: p13.url, alt: "mirror selfie together", caption: "our little adventures", tilt: -3, attach: "pin" },
  { src: p14.url, alt: "café selfie on the phone screen", caption: "picture perfect", tilt: 6, attach: "clip" },
  { src: p15.url, alt: "us on the grass", caption: "my favourite person", tilt: -4, attach: "corners" },
  { src: p16.url, alt: "you being shy", caption: "my shy one", tilt: 3, attach: "tape" },
].map((photo, index) => ({
  ...photo,
  attach: photo.attach as Photo["attach"],
  src: import.meta.env.BASE_URL === "/my-rasmalai/"
    ? `${import.meta.env.BASE_URL}photos/us-${index + 1}.jpg`
    : photo.src,
}));
