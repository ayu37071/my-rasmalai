import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PhotoFrame } from "@/components/love/PhotoFrame";

const photo = { src: "/photos/missing.jpg", alt: "Us", caption: "us", tilt: 0, attach: "tape" as const };

describe("Scrapbook photos", () => {
  it("shows the placeholder instead of a broken image when a photo file is missing", () => {
    render(<PhotoFrame photo={photo} index={0} />);
    fireEvent.error(screen.getByAltText("Us"));
    expect(screen.queryByAltText("Us")).toBeNull();
    expect(screen.getByText("Photo 1")).toBeInTheDocument();
  });

  it("shows the placeholder when no photo has been added yet", () => {
    render(<PhotoFrame photo={{ ...photo, src: "" }} index={2} />);
    expect(screen.getByText("Photo 3")).toBeInTheDocument();
  });
});
