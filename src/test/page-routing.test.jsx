import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { resolveRoute } from "@/lib/routes";
import { SitePage } from "@/pages/site-page";
import { packages } from "@/data/site";
import pageRecords from "../data/page-content.json";

describe("CodersArth source page routing", () => {
  it("resolves every sitemap page from its URL", () => {
    const slugs = Object.keys(pageRecords).filter((slug) => slug.length > 0);
    expect(slugs).toHaveLength(52);
    for (const slug of slugs) {
      expect(resolveRoute(`/${slug}`), `route for /${slug}`).toEqual({
        type: "page",
        slug,
      });
    }
  });

  it("has page content for every sitemap route", () => {
    const unavailable = Object.entries(pageRecords)
      .filter(([, page]) => page.missing || /^# 404\b/m.test(page.body))
      .map(([slug]) => slug);

    expect(unavailable).toEqual([]);
  });

  it("keeps blog posts under the blog content prefix", () => {
    expect(resolveRoute("/blog/sample-post")).toEqual({
      type: "page",
      slug: "blog/sample-post",
    });
  });

  it("creates section tabs from Markdown page headings", () => {
    const markup = renderToStaticMarkup(
      <SitePage slug="web-development-solutions" />,
    );

    expect(markup).toContain(
      'href="#page-section-1" class="page-tab',
    );
    expect(markup).toContain(
      "Professional Web Development Services for Modern Businesses",
    );
    expect(markup).toContain('id="page-section-1"');
  });

  it("routes every package menu item to a rendered package page", () => {
    for (const [, href] of packages) {
      const slug = href.slice(1);
      expect(resolveRoute(href)).toEqual({ type: "page", slug });
      expect(pageRecords[slug]).toBeDefined();
    }

    const markup = renderToStaticMarkup(
      <SitePage slug="packages/compare-plans" />,
    );
    expect(markup).toContain("₹49,999/project");
    expect(markup).toContain("₹1,49,999/project");
    expect(markup).toContain("Custom quote");
  });
});
