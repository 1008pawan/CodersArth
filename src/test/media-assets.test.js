import { existsSync } from "node:fs";
import { cwd } from "node:process";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import mediaRecords from "../data/media.json";
import pageRecords from "../data/page-content.json";

const markdownImageSources = new Set(
  Object.values(pageRecords).flatMap((page) =>
    [...page.body.matchAll(/!\[[^\]]*\]\((https?:\/\/[^)]+)\)/g)].map(
      ([, source]) => source,
    ),
  ),
);
const assetsDirectory = resolve(cwd(), "public", "assets");

describe("local image assets", () => {
  it("maps Markdown images to files in public/assets", () => {
    expect(markdownImageSources.size).toBeGreaterThan(0);

    for (const source of markdownImageSources) {
      expect(mediaRecords[source], source).toMatch(/^\/assets\//);
    }

    for (const localPath of Object.values(mediaRecords)) {
      expect(localPath).toMatch(/^\/assets\//);
      expect(
        existsSync(
          resolve(assetsDirectory, localPath.slice("/assets/".length)),
        ),
        localPath,
      ).toBe(true);
    }
  });
});
