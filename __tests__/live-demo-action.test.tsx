import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { LiveDemoAction } from "@/components/projects/live-demo-action";
import { getProjectBySlug } from "@/lib/project-utils";
import type { Project } from "@/lib/portfolio-types";

const etenmall = getProjectBySlug("etenmall") as Project;

afterEach(cleanup);

describe("LiveDemoAction", () => {
  it("while disabled: a disabled button with a visible Coming soon status and no link", () => {
    const { container } = render(<LiveDemoAction project={{ ...etenmall, demo: { url: "https://app.etenmall.com/demo", enabled: false } }} />);
    const button = screen.getByRole("button", { name: /Try live demo/ });
    expect(button).toBeDisabled();
    expect(button).toHaveAccessibleDescription("Coming soon");
    expect(container.querySelector("a")).toBeNull();
  });

  it("once enabled: a link to the live demo that opens in a new tab", () => {
    render(<LiveDemoAction project={{ ...etenmall, demo: { url: "https://app.etenmall.com/demo", enabled: true } }} />);
    const link = screen.getByRole("link", { name: /Try the EtenMall live demo/ });
    expect(link).toHaveAttribute("href", "https://app.etenmall.com/demo");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveTextContent("Try live demo");
    expect(screen.queryByText("Coming soon")).toBeNull();
  });

  it("renders nothing for a project without a demo", () => {
    const { container } = render(<LiveDemoAction project={{ ...etenmall, demo: undefined }} />);
    expect(container).toBeEmptyDOMElement();
  });
});
