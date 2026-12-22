import pageRecords from "../data/page-content.json";

function displaySlug(slug) {
  const finalPart = slug.split("/").at(-1) ?? "Page";
  return finalPart
    .replaceAll("-", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}
export function getPageHead(slug) {
  const page = pageRecords[slug];
  const title = page?.missing
    ? `${displaySlug(slug)} | Page Not Found — CodersArth`
    : (page?.title ?? `${displaySlug(slug)} — CodersArth Technologies`);
  const description = page?.missing
    ? `${displaySlug(slug)} is not available on CodersArth Technologies right now.`
    : (page?.description ??
      `Explore ${displaySlug(slug)} from CodersArth Technologies.`);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      {
        property: "og:type",
        content: page?.kind === "article" ? "article" : "website",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
