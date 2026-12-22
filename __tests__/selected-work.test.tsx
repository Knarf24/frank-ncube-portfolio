import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { SelectedWork } from "@/components/projects/selected-work";
import { appCaseStudies } from "@/data/app-case-studies";
import { lights } from "@/data/project-map";
import { story } from "@/data/story";
import { topWork } from "@/data/top-work";
import { getCaseStudyProjects } from "@/lib/project-utils";

afterEach(cleanup);

// jsdom has no modal dialogs.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new Event("close"));
  };
});

const pages = new Set([
  ...getCaseStudyProjects().map((project) => `/projects/${project.slug}`),
  ...Object.keys(appCaseStudies).map((slug) => `/apps/${slug}`),
]);

describe("SelectedWork", () => {
  it("shows six projects, each a plain link to its case study", () => {
    render(<SelectedWork />);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(6);
    for (const work of topWork) {
      expect(pages).toContain(work.caseStudy);
      expect(screen.getByRole("link", { name: new RegExp(`^${work.title}:`) })).toHaveAttribute("href", work.caseStudy);
    }
  });

  it("opens a summary with the limits, and closes it again", async () => {
    const user = userEvent.setup();
    render(<SelectedWork />);

    await user.click(screen.getByRole("link", { name: /^ShopAccess AI:/ }));
    const dialog = within(screen.getByRole("dialog", { name: "ShopAccess AI" }));
    expect(dialog.getByText(/The hosted demo needs a passphrase/)).toBeInTheDocument();
    expect(dialog.getByRole("link", { name: "Demo (passphrase needed)" })).toBeInTheDocument();

    await user.click(dialog.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("never links EtenMall's private source", () => {
    const etenmall = topWork.find((work) => work.id === "etenmall");
    expect(etenmall?.code).toBeUndefined();
    expect(etenmall?.note).toMatch(/In development/);
  });
});

describe("project map", () => {
  it("has one light for every case study except the archived prototype", () => {
    const lit = lights.map((light) => light.href);
    expect(new Set(lit).size).toBe(lit.length);
    expect([...pages].filter((page) => !lit.includes(page))).toEqual(["/projects/streetwise"]);
    expect(lit.filter((href) => !pages.has(href))).toEqual([]);
  });
});

describe("story", () => {
  it("has no placeholder text", () => {
    expect(JSON.stringify(story)).not.toMatch(/placeholder|your words|goes here|todo/i);
  });
});
