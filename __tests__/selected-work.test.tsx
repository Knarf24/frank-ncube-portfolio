import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SelectedWork } from "@/components/projects/selected-work";

const app = (name: string, pushed_at: string) => ({
  name,
  description: `The ${name} app.`,
  homepage: `https://knarf24.github.io/${name}/`,
  topics: [],
  html_url: `https://github.com/Knarf24/${name}`,
  pushed_at,
});

const hubData = {
  repos: [
    app("voice-helper", "2026-11-25T00:00:00Z"),
    app("security-watch", "2026-11-01T00:00:00Z"),
    app("potluck", "2026-10-20T00:00:00Z"),
    app("trafficflow", "2026-10-15T00:00:00Z"),
    app("research-compass", "2026-10-01T00:00:00Z"),
    {
      name: "brain-games-arcade",
      description: "Four brain games in one page.",
      homepage: "https://knarf24.github.io/brain-games-arcade/",
      topics: ["featured"],
      html_url: "https://github.com/Knarf24/brain-games-arcade",
      pushed_at: "2026-11-26T00:00:00Z",
    },
    {
      name: "new-idea",
      description: "A brand new app.",
      homepage: "https://knarf24.github.io/new-idea/",
      topics: ["python"],
      html_url: "https://github.com/Knarf24/new-idea",
      pushed_at: "2026-11-20T00:00:00Z",
      created_at: "2026-12-02T00:00:00Z",
    },
  ],
};

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

async function renderWork() {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(JSON.stringify(hubData), { status: 200 })),
  );
  render(await SelectedWork());
  return document.querySelector("section#work") as HTMLElement;
}

describe("SelectedWork", () => {
  it("shows six projects: two case studies, EtenMall, the chosen apps, then the rest of the hub", async () => {
    const section = await renderWork();

    const headings = within(section).getAllByRole("heading", { level: 3 });
    // EtenMall comes after the case studies; Potluck, TrafficFlow
    // and Security Watch are chosen, in that order, ahead of newer and featured hub apps.
    expect(headings.map((heading) => heading.textContent)).toEqual([
      "ShopAccess AI",
      "Horizon Desk",
      "EtenMall",
      "Potluck",
      "TrafficFlow",
      "Security Watch",
    ]);
    for (const name of ["Streetwise", "Triage360", "Research Compass", "New Idea", "Brain Games Arcade"]) {
      expect(within(section).queryByRole("heading", { name })).not.toBeInTheDocument();
    }
  });

  it("links to every project on the Project Hub and to the case studies", async () => {
    const section = await renderWork();

    expect(
      within(section).getByRole("link", {
        name: "See all projects on the Project Hub (opens in a new tab)",
      }),
    ).toHaveAttribute("href", "https://knarf24.github.io/project-hub/");
    expect(
      within(section).getByRole("link", { name: "View all case studies" }),
    ).toHaveAttribute("href", "/projects");
  });

  it("links case studies and hub apps to their own pages, with chips", async () => {
    const section = await renderWork();

    expect(within(section).getByRole("link", { name: "Read the Horizon Desk case study" })).toHaveAttribute(
      "href",
      "/projects/horizon-desk",
    );
    expect(
      within(section).getByRole("link", { name: "TrafficFlow: read more and try it" }),
    ).toHaveAttribute("href", "/apps/trafficflow");

    const potluck = within(section)
      .getByRole("link", { name: "Potluck: read more and try it" })
      .closest("article") as HTMLElement;
    expect(within(potluck).getByText("Web · Collaboration")).toBeInTheDocument();
    expect(within(potluck).getByText("Dec 2026")).toBeInTheDocument();
  });

  it("opens EtenMall's public demo in a new tab and labels it in development", async () => {
    const section = await renderWork();

    const demo = within(section).getByRole("link", {
      name: "Try the EtenMall live demo (opens in a new tab)",
    });
    expect(demo).toHaveAttribute("href", "https://app.etenmall.com/demo");
    expect(demo).toHaveAttribute("target", "_blank");
    const card = demo.closest("article") as HTMLElement;
    expect(within(card).getByText("Live demo · In development")).toBeInTheDocument();
    expect(within(card).getByText("E-commerce")).toBeInTheDocument();
    expect(within(card).getByText(/online payments are not live yet/i)).toBeInTheDocument();
    // The private source repository is never linked.
    expect(card.querySelector('a[href*="github.com"]')).toBeNull();
  });

  it("expands a card's summary in place", async () => {
    const user = userEvent.setup();
    const section = await renderWork();

    const toggle = within(section).getByRole("button", {
      name: "Show summary of Horizon Desk",
    });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await user.click(toggle);
    expect(
      screen.getByRole("button", { name: "Hide summary of Horizon Desk" }),
    ).toHaveAttribute("aria-expanded", "true");
    expect(
      within(section).getByText(/three-person team at SteelHacks XIII/i),
    ).toBeVisible();
  });
});
