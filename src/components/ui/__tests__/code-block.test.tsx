import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CodeBlock } from "@/components/ui/code-block";

describe("CodeBlock & CopyButton", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders markup-like payloads strictly as escaped text nodes", () => {
    const payload = '<img src="x" alt="probe" onerror="alert(1)">';
    const { container } = render(
      <CodeBlock rawSnippet={payload} language="text" />
    );

    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("code")).toHaveTextContent(payload);
  });

  it("renders tokenized lines including inline pill tokens", () => {
    const { container } = render(
      <CodeBlock
        language="python"
        rawSnippet="total = a + b"
        lines={[
          {
            tokens: [
              { kind: "identifier", value: "total" },
              { kind: "plain", value: " " },
              { kind: "pill", value: "=" },
              { kind: "plain", value: " a " },
              { kind: "pill", value: "+" },
              { kind: "plain", value: " b" },
            ],
          },
        ]}
      />
    );

    const pills = container.querySelectorAll(".tok-pill");
    expect(pills).toHaveLength(2);
    expect(pills[0]?.textContent).toBe("=");
    expect(pills[1]?.textContent).toBe("+");
  });

  it("copies rawSnippet to clipboard and shows Copied status", async () => {
    const user = userEvent.setup();
    const writeText = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue(undefined);

    render(
      <CodeBlock
        language="bash"
        rawSnippet="sha256sum release.tar.gz"
      />
    );

    const copyBtn = screen.getByRole("button", {
      name: /copy snippet to clipboard/i,
    });
    await user.click(copyBtn);

    expect(writeText).toHaveBeenCalledWith("sha256sum release.tar.gz");
    await waitFor(() => {
      expect(screen.getByText("Copied")).toBeInTheDocument();
    });
    expect(screen.getByRole("status")).toHaveTextContent(
      "Snippet copied to clipboard."
    );
  });

  it("shows explicit failure feedback when clipboard rejects", async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(
      new Error("Permission denied")
    );

    render(<CodeBlock language="sql" rawSnippet="SELECT 1;" />);

    await user.click(
      screen.getByRole("button", { name: /copy snippet to clipboard/i })
    );

    await waitFor(() => {
      expect(screen.getByText("Copy failed")).toBeInTheDocument();
    });
  });
});
