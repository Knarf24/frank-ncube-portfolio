import { describe, expect, it } from "vitest";
import { toHubProjects, type HubRepo } from "@/lib/hub-projects";

const repo = (overrides: Partial<HubRepo>): HubRepo => ({
  name: "demo-app",
  description: "A demo app.",
  homepage: "https://knarf24.github.io/demo-app/",
  topics: [],
  html_url: "https://github.com/Knarf24/demo-app",
  pushed_at: "2026-11-01T00:00:00Z",
  ...overrides,
});

describe("toHubProjects", () => {
  it("keeps only public apps with a live demo link", () => {
    const result = toHubProjects([
      repo({ name: "live-app" }),
      repo({ name: "no-demo", homepage: "" }),
      repo({ name: "bad-demo", homepage: "javascript:alert(1)" }),
      repo({ name: "forked", fork: true }),
      repo({ name: "old", archived: true }),
      repo({ name: "hidden", topics: ["hide-from-showcase"] }),
      repo({ name: "frank-ncube-portfolio" }),
      repo({ name: "project-hub" }),
      repo({ name: "Knarf24" }),
      repo({ name: "no-description", description: null }),
    ]);
    expect(result.map((p) => p.slug)).toEqual(["live-app"]);
  });

  it("puts featured apps first, then the most recently updated", () => {
    const result = toHubProjects([
      repo({ name: "older", pushed_at: "2026-10-01T00:00:00Z" }),
      repo({ name: "newer", pushed_at: "2026-11-20T00:00:00Z" }),
      repo({ name: "starred", topics: ["featured"], pushed_at: "2026-01-01T00:00:00Z" }),
    ]);
    expect(result.map((p) => p.slug)).toEqual(["starred", "newer", "older"]);
  });

  it("builds a readable title, tags and image", () => {
    const [project] = toHubProjects([
      repo({
        name: "brain-games-arcade",
        topics: ["featured", "pyodide", "puzzle-game", "python"],
      }),
    ]);
    expect(project.title).toBe("Brain Games Arcade");
    expect(project.tags).toEqual(["puzzle game", "python"]);
    expect(project.featured).toBe(true);
    expect(project.image).toBe("/images/hub/brain-games-arcade.webp");
    expect(toHubProjects([repo({ name: "new-thing" })])[0].image).toBeNull();
  });

  it("uses the write-up's title when the repo name can't spell it", () => {
    const [project] = toHubProjects([repo({ name: "trafficflow" })]);
    expect(project.title).toBe("TrafficFlow");
    expect(project.image).toBe("/images/hub/trafficflow.webp");
    expect(project.writeup?.note).toMatch(/synthetic/);
  });

  it("links Research Compass to its own domain, not the GitHub Pages address", () => {
    const [project] = toHubProjects([
      repo({ name: "research-compass", homepage: "https://knarf24.github.io/research-compass/" }),
    ]);
    expect(project.title).toBe("Research Compass");
    expect(project.demoUrl).toBe("https://research-compass.studentlabs.me/");
    expect(project.image).toBe("/images/hub/research-compass.webp");
  });
});

describe("app case studies", () => {
  it("has a write-up for every case study, and every screenshot exists", async () => {
    const { appCaseStudies } = await import("@/data/app-case-studies");
    const { hubWriteups } = await import("@/data/hub-writeups");
    const { existsSync } = await import("node:fs");
    const { join } = await import("node:path");
    for (const [slug, study] of Object.entries(appCaseStudies)) {
      expect(hubWriteups[slug], slug).toBeDefined();
      expect(study.stack.length, slug).toBeGreaterThan(0);
      expect((study.decisions ?? []).length, slug).toBeLessThanOrEqual(3);
      for (const item of study.walkthrough?.items ?? []) {
        expect(existsSync(join("public", item.src)), item.src).toBe(true);
        expect(item.caption.trim(), item.src).not.toBe("");
      }
    }
  });

  it("finds the previous and next app among apps with a write-up, wrapping around", async () => {
    const { getAdjacentHubProjects, toHubProjects } = await import("@/lib/hub-projects");
    const repo = (name: string) => ({
      name,
      description: `${name} description`,
      homepage: `https://knarf24.github.io/${name}/`,
      html_url: `https://github.com/Knarf24/${name}`,
    });
    const apps = toHubProjects([repo("trafficflow"), repo("no-writeup"), repo("security-watch"), repo("weather-brief")]);
    expect(getAdjacentHubProjects(apps, "trafficflow")).toMatchObject({
      previous: { slug: "weather-brief" },
      next: { slug: "security-watch" },
    });
    expect(getAdjacentHubProjects(apps, "no-writeup")).toBeNull();
  });
});

describe("toHubProjects with a blank About", () => {
  it("uses the write-up's address when the repo has no website", () => {
    const [project] = toHubProjects([
      repo({ name: "weather-brief", homepage: null, description: null }),
    ]);
    expect(project.demoUrl).toBe("https://knarf24.github.io/weather-brief/");
    expect(project.description).toMatch(/brief/);
  });

  it("uses the write-up's overview when the repo has no description", () => {
    const [project] = toHubProjects([
      repo({ name: "lifemap-ai", homepage: "https://lifemap-planner.vercel.app", description: null }),
    ]);
    expect(project.title).toBe("LifeMap AI");
    expect(project.demoUrl).toBe("https://lifemap-planner.vercel.app");
    expect(project.description.length).toBeGreaterThan(0);
  });
});
