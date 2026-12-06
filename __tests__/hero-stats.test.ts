import { describe, expect, it } from "vitest";
import { countCaseStudies } from "@/components/hero/hero-stats";
import { appCaseStudies } from "@/data/app-case-studies";
import { getCaseStudyProjects } from "@/lib/project-utils";

describe("countCaseStudies", () => {
  it("counts every project and app case-study page", () => {
    const expected = getCaseStudyProjects().length + Object.keys(appCaseStudies).length;
    expect(countCaseStudies()).toBe(expected);
    expect(countCaseStudies()).toBeGreaterThan(4);
  });
});
