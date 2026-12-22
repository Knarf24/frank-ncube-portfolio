import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
// The page itself has async server parts (they load the Project Hub list), so
// the hero is rendered directly here.
import { Hero } from "@/components/night/hero";
import { siteConfig } from "@/lib/site-config";

afterEach(cleanup);

describe("Classic page hero", () => {
  it("has Frank Ncube as the primary heading", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1, name: "Frank Ncube" })).toBeInTheDocument();
  });

  it("leads to the work, the story and the project map", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "See my best work" })).toHaveAttribute("href", "#work");
    expect(screen.getByRole("link", { name: "Read my story" })).toHaveAttribute("href", "#story");
    expect(screen.getByRole("link", { name: "Open the project map" })).toHaveAttribute("href", siteConfig.projectHub);
  });
});
