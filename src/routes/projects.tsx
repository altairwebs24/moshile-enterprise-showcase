import { createFileRoute } from "@tanstack/react-router";

import { SiteShell } from "@/components/site-shell";
import { media } from "@/data/moshile";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Site Work & Safety | Moshile Enterprises" },
      {
        name: "description",
        content: "A look at on-site construction work and safety equipment used in Moshile Enterprise projects.",
      },
      { property: "og:title", content: "Site Work & Safety | Moshile Enterprises" },
      {
        property: "og:description",
        content: "A look at on-site construction work and safety equipment used in Moshile Enterprise projects.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-6xl px-5 py-16">
        <p className="text-sm font-bold uppercase tracking-widest text-primary">On-site work</p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl font-semibold uppercase leading-none text-foreground">
          Care in the details. Safety at every stage.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
          A glimpse of the people and preparation behind construction, installation, and finishing work.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <figure className="m-0">
            <img
              src={media.workSite}
              alt="A construction worker installing services at an interior site"
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="mt-3 text-sm text-muted-foreground">Installation work in progress</figcaption>
          </figure>
          <figure className="m-0 md:mt-16">
            <img
              src={media.safetyGear}
              alt="Protective helmet and high-visibility safety gear"
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="mt-3 text-sm text-muted-foreground">Safety equipment on site</figcaption>
          </figure>
        </div>
      </div>
    </SiteShell>
  );
}