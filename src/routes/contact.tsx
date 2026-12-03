import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import { SiteShell } from "@/components/site-shell";
import { business, serviceAreas } from "@/data/moshile";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Moshile Enterprises | Pretoria" },
      {
        name: "description",
        content: "Contact Moshile Enterprises in Pretoria for construction, supply, and project enquiries.",
      },
      { property: "og:title", content: "Contact Moshile Enterprises | Pretoria" },
      {
        property: "og:description",
        content: "Contact Moshile Enterprises in Pretoria for construction, supply, and project enquiries.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteShell>
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-primary">Contact</p>
          <h1 className="mt-4 max-w-xl font-display text-5xl font-semibold uppercase leading-none text-foreground">
            Let’s talk about your project
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground">
            Get in touch for construction, maintenance, and building-material enquiries.
          </p>
          <p className="mt-8 text-sm text-muted-foreground">Registration number: {business.registration}</p>
        </div>
        <div>
          <dl className="space-y-0">
            <div className="flex gap-4 border-t border-border py-5">
              <Phone aria-hidden="true" className="mt-1 size-5 text-primary" />
              <div>
                <dt className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Phone</dt>
                <dd className="mt-1"><a href={business.phoneHref}>{business.phone}</a></dd>
              </div>
            </div>
            <div className="flex gap-4 border-t border-border py-5">
              <Mail aria-hidden="true" className="mt-1 size-5 text-primary" />
              <div>
                <dt className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Email</dt>
                <dd className="mt-1"><a href={`mailto:${business.email}`}>{business.email}</a></dd>
              </div>
            </div>
            <div className="flex gap-4 border-t border-border py-5">
              <MapPin aria-hidden="true" className="mt-1 size-5 text-primary" />
              <div>
                <dt className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Based in</dt>
                <dd className="mt-1">{business.location}</dd>
              </div>
            </div>
          </dl>
          <h2 className="mt-5 font-display text-2xl font-semibold uppercase text-foreground">Service areas</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {serviceAreas.map((area) => (
              <li key={area} className="border border-border px-3 py-2 text-sm text-muted-foreground">{area}</li>
            ))}
          </ul>
        </div>
      </div>
    </SiteShell>
  );
}