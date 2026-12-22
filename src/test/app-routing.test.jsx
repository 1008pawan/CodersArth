import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";

import { SiteLink } from "@/components/site-shell";
import { resolveRoute } from "@/lib/routes";

describe("App routing", () => {
  it("shows the home page at /", () => {
    expect(resolveRoute("/")).toEqual({ type: "home" });
  });

  it("normalizes trailing slashes", () => {
    expect(resolveRoute("/blog/")).toEqual({ type: "page", slug: "blog" });
  });

  it("navigates internal links without reloading the page", async () => {
    const container = document.createElement("div");
    const root = createRoot(container);
    const onPopState = vi.fn();
    window.addEventListener("popstate", onPopState);

    try {
      await act(async () => {
        root.render(<SiteLink href="/blog">Blog</SiteLink>);
      });

      await act(async () => {
        container
          .querySelector("a")
          .dispatchEvent(new MouseEvent("click", { bubbles: true, button: 0 }));
      });

      expect(window.location.pathname).toBe("/blog");
      expect(onPopState).toHaveBeenCalledOnce();
    } finally {
      window.removeEventListener("popstate", onPopState);
      await act(async () => root.unmount());
      window.history.replaceState(null, "", "/");
    }
  });
});
