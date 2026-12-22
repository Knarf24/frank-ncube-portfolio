import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SiteHeader } from "@/components/site-header";

afterEach(cleanup);

describe("SiteHeader", () => {
  it("links the name home and names every stop, also where only a short label shows", () => {
    render(<SiteHeader />);

    expect(screen.getByRole("link", { name: "Frank Ncube" })).toHaveAttribute("href", "/classic#top");

    const nav = within(screen.getByRole("navigation", { name: "Primary navigation" }));
    for (const [name, href] of [
      ["Portfolio", "/classic#top"],
      ["Best work", "/classic#work"],
      ["My story", "/classic#story"],
      ["Project map", "https://knarf24.github.io/project-hub/"],
      ["Résumé", "/resume"],
    ]) {
      expect(nav.getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });
});
