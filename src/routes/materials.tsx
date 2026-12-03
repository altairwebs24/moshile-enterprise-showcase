import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { SiteShell } from "@/components/site-shell";
import { materials } from "@/data/moshile";

export const Route = createFileRoute("/materials")({
  head: () => ({
    meta: [
      { title: "Building Materials & Supply | Moshile Enterprises" },
      {
        name: "description",
        content: "Building sand, plaster and river sand, and B-Mix concrete supplied by Moshile Enterprises.",
      },
      { property: "og:title", content: "Building Materials & Supply | Moshile Enterprises" },
      {
        property: "og:description",
        content: "Building sand, plaster and river sand, and B-Mix concrete supplied by Moshile Enterprises.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MaterialsPage,
});

function MaterialsPage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-6xl px-5 py-16">
        <p className="text-sm font-bold uppercase tracking-widest text-primary">Materials &amp; Supply</p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl font-semibold uppercase leading-none text-foreground">
          Essential materials for the work ahead
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
          Supplied rates shown below are taken from the Moshile Enterprises flyer.
        </p>
        <dl className="mx-auto mt-12 max-w-4xl">
          {materials.map((material) => (
            <div key={material.name} className="grid grid-cols-[1fr_auto] items-center gap-6 border-t border-border py-6 last:border-b">
              <div>
                <dt className="font-display text-2xl font-semibold uppercase text-foreground">{material.name}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{material.quantity}</dd>
              </div>
              <div className="font-display text-2xl font-semibold text-primary">{material.price}</div>
            </div>
          ))}
        </dl>
        <Link to="/contact" className="mt-10 inline-flex items-center gap-2 font-semibold text-primary">
          Enquire about supply <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </SiteShell>
  );
}