import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { SiteShell } from "@/components/site-shell";
import { serviceGroups } from "@/data/moshile";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Construction & Maintenance Services | Moshile Enterprises" },
      {
        name: "description",
        content: "Explore construction, trade, renovation, maintenance, and site services from Moshile Enterprises.",
      },
      { property: "og:title", content: "Construction & Maintenance Services | Moshile Enterprises" },
      {
        property: "og:description",
        content: "Explore construction, trade, renovation, maintenance, and site services from Moshile Enterprises.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-6xl px-5 py-16">
        <p className="text-sm font-bold uppercase tracking-widest text-primary">Construction &amp; Supply</p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl font-semibold uppercase leading-none text-foreground">
          Services built around your project
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
          From new projects and foundation work to finishing trades, maintenance, and logistics, Moshile brings practical capabilities together.
        </p>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {serviceGroups.map((group) => (
            <section key={group.title} className="border-t-2 border-primary pt-4">
              <h2 className="font-display text-2xl font-semibold uppercase text-foreground">{group.title}</h2>
              <ul className="mt-4 space-y-3">
                {group.services.map((service) => (
                  <li key={service} className="border-b border-border pb-3 text-sm text-muted-foreground">
                    {service}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <Link to="/contact" className="mt-10 inline-flex items-center gap-2 font-semibold text-primary">
          Discuss a project <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </SiteShell>
  );
}