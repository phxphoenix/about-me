import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ExternalLink } from "@/components/ui/external-link";

describe("ExternalLink", () => {
  it("renders https links with target=_blank and rel=noopener noreferrer", () => {
    render(
      <ExternalLink href="https://agensi.io/creators/phxphoenix" showIcon>
        Agensi Creator Hub
      </ExternalLink>
    );

    const link = screen.getByRole("link", { name: "Agensi Creator Hub" });
    expect(link).toHaveAttribute(
      "href",
      "https://agensi.io/creators/phxphoenix"
    );
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("blocks unsafe protocols (javascript:, http:, mailto:)", () => {
    const { rerender } = render(
      <ExternalLink href="javascript:alert(1)">Blocked JS</ExternalLink>
    );
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.getByText("Blocked JS")).toHaveAttribute(
      "aria-disabled",
      "true"
    );

    rerender(
      <ExternalLink href="http://example.com">Blocked HTTP</ExternalLink>
    );
    expect(screen.queryByRole("link")).not.toBeInTheDocument();

    rerender(
      <ExternalLink href="mailto:user@example.com">Blocked Mail</ExternalLink>
    );
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
