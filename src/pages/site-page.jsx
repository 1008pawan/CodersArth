import { DesignedPage } from "../components/designed-page";
import { useReveal } from "../components/fx";
import { SiteLink } from "../components/site-shell";
import pageRecords from "../data/page-content.json";

export function SitePage({ slug }) {
  useReveal(slug);
  const page = pageRecords[slug];

  if (!page) {
    return (
      <main className="relative grid min-h-[70vh] place-items-center overflow-hidden px-6 pb-24 pt-36">
        <div aria-hidden="true" className="grid-lines absolute inset-0" />
        <div className="glass relative w-full max-w-xl rounded-[2rem] p-10 text-center sm:p-14">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            404 · Page not found
          </p>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            This page isn’t here.
          </h1>
          <p className="mt-4 text-muted-foreground">
            The page may have moved, or the link may be incorrect.
          </p>
          <SiteLink
            href="/"
            className="mt-8 inline-flex rounded-xl bg-brand px-6 py-3 font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
          >
            Back to home
          </SiteLink>
        </div>
      </main>
    );
  }

  return <DesignedPage page={page} slug={slug} />;
}
