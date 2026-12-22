import { useEffect, useMemo, useState } from "react";

import { SiteChrome } from "./components/site-shell";
import { getPageHead } from "./components/page-content";
import { homeMeta, HomePage } from "./pages/home";
import { SitePage } from "./pages/site-page";
import { resolveRoute } from "./lib/routes";

function usePathname() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const updatePathname = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", updatePathname);
    return () => window.removeEventListener("popstate", updatePathname);
  }, []);

  return pathname;
}

function PageMetadata({ meta }) {
  useEffect(() => {
    for (const entry of meta) {
      if ("title" in entry) {
        document.title = entry.title;
        continue;
      }

      const attribute = entry.name ? "name" : "property";
      const value = entry.name ?? entry.property;
      const selector = `meta[${attribute}="${value}"]`;
      let tag = document.head.querySelector(selector);

      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, value);
        document.head.append(tag);
      }

      tag.setAttribute("content", entry.content);
    }
  }, [meta]);

  return null;
}

export default function App() {
  const pathname = usePathname();
  const route = useMemo(() => resolveRoute(pathname), [pathname]);
  const meta = useMemo(
    () => (route.type === "home" ? homeMeta : getPageHead(route.slug).meta),
    [route],
  );

  return (
    <SiteChrome>
      <PageMetadata meta={meta} />
      {route.type === "home" ? <HomePage /> : <SitePage slug={route.slug} />}
    </SiteChrome>
  );
}
