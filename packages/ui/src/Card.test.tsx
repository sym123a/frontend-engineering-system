import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Card } from "./Card";

describe("Card", () => {
  it("renders its children inside a section", () => {
    render(<Card><p>Card content</p></Card>);
    expect(screen.getByText("Card content").closest("section")).toBeInTheDocument();
  });

  it("renders the title and description when provided", () => {
    render(<Card title="Project status" description="Latest project updates" />);

    expect(screen.getByRole("heading", { name: "Project status" })).toBeInTheDocument();
    expect(screen.getByText("Latest project updates")).toBeInTheDocument();
  });

  it("does not render a header when title and description are omitted", () => {
    render(<Card>Card content</Card>);

    expect(screen.getByText("Card content").closest("section")?.querySelector("header")).toBeNull();
  });

  it("renders the footer when provided", () => {
    render(<Card footer={<button>View details</button>}>Card content</Card>);

    expect(screen.getByRole("button", { name: "View details" }).closest("footer")).toBeInTheDocument();
  });

  it("forwards section attributes and the custom class name", () => {
    render(
      <Card aria-label="Project card" className="custom-card" data-testid="project-card">
        Card content
      </Card>,
    );

    const card = screen.getByTestId("project-card");
    expect(card).toHaveAttribute("aria-label", "Project card");
    expect(card).toHaveClass("custom-card");
  });
});
