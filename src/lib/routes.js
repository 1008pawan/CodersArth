export function resolveRoute(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === "/") {
    return { type: "home" };
  }

  if (path === "/blog") {
    return { type: "page", slug: "blog" };
  }

  return { type: "page", slug: path.slice(1) };
}
