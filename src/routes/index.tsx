import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteShell } from "@/components/site-shell";
import { business, media, serviceAreas } from "@/data/moshile";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Moshile Enterprises | Construction & Supply in Pretoria" },
      {
        name: "description",
        content: "Construction, renovations, maintenance, and building supplies from Moshile Enterprises in Pretoria.",
      },
      { property: "og:title", content: "Moshile Enterprises | Construction & Supply in Pretoria" },
      {
        property: "og:description",
        content: "Construction, renovations, maintenance, and building supplies from Moshile Enterprises in Pretoria.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteShell>
      <section className="hero-zone" aria-labelledby="home-title">
        <video
          className="hero-media"
          autoPlay
          muted
          loop
          playsInline
          controls={false}
          controlsList="nodownload noplaybackrate nofullscreen noremoteplayback"
          disablePictureInPicture
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={media.apartmentRenovation} type="video/mp4" />
        </video>
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow">Construction &amp; Supply · Pretoria</p>
          <h1 id="home-title" className="hero-title">
            Building better <em>from the ground up.</em>
          </h1>
          <p className="hero-lede">
            {business.name} brings construction, finishing trades, maintenance, and essential supplies together for your next project.
          </p>
          <div className="hero-actions">
            <Button asChild size="lg" className="hero-primary-action">
              <Link to="/services">
                Explore our services <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="hero-secondary-action">
              <a href={business.phoneHref}>
                <Phone aria-hidden="true" /> Call {business.phone}
              </a>
            </Button>
          </div>
          <p className="hero-footnote">
            Industrial <span>·</span> Commercial <span>·</span> Residential
          </p>
        </div>
      </section>

      <section className="section-dark" aria-labelledby="home-capabilities">
        <div className="shell-wrap">
          <div className="intro-grid">
            <div className="intro-stamp">One team for a better build.</div>
            <div>
              <p className="eyebrow">From groundwork to finishing</p>
              <h2 id="home-capabilities" className="section-title">
                Practical capability. <em>Thoughtful finish.</em>
              </h2>
              <p className="section-copy">
                Whether it is a new project, a renovation, or ongoing maintenance, Moshile supports the work with skilled trades and building supplies.
              </p>
            </div>
          </div>
          <div className="capability-grid">
            <div className="capability-item">
              <span className="capability-index">01 / BUILD</span>
              <h3 className="capability-title">Start with a strong foundation</h3>
              <p>New projects, building, rough foundation slabs, and scaffolding hire.</p>
            </div>
            <div className="capability-item">
              <span className="capability-index">02 / FINISH</span>
              <h3 className="capability-title">Bring every detail together</h3>
              <p>Electrical, plumbing, painting, tiling, roofing, alterations, and renovations.</p>
            </div>
            <div className="capability-item">
              <span className="capability-index">03 / SUPPLY</span>
              <h3 className="capability-title">Keep the work moving</h3>
              <p>Building materials, ready-mix concrete, PPE, logistics, and site support.</p>
            </div>
          </div>
          <Link to="/services" className="section-action mt-8 inline-flex items-center gap-2">
            View all services <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="video-feature" aria-labelledby="inspiration-title">
        <video
          className="video-feature-media"
          autoPlay
          muted
          loop
          playsInline
          controls={false}
          controlsList="nodownload noplaybackrate nofullscreen noremoteplayback"
          disablePictureInPicture
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={media.garageUpgrades} type="video/mp4" />
        </video>
        <div className="video-feature-shade" aria-hidden="true" />
        <div className="video-feature-content">
          <p className="eyebrow">Renovation inspiration</p>
          <h2 id="inspiration-title" className="video-feature-title">
            Make room for <em>what’s possible.</em>
          </h2>
          <p className="video-feature-note">Ideas for your next transformation.</p>
        </div>
      </section>

      <section className="section-light" aria-labelledby="site-photos-title">
        <div className="shell-wrap">
          <div className="section-head">
            <p className="eyebrow">On site</p>
            <h2 id="site-photos-title" className="section-title">
              Good work starts with <em>good people.</em>
            </h2>
            <p className="section-copy">
              A glimpse of installation work and the protective gear that belongs on every job.
            </p>
          </div>
          <div className="photo-grid">
            <figure className="photo-figure">
              <div className="photo-image-wrap">
                <img src={media.workSite} alt="A worker installing services at an interior construction site" loading="lazy" />
              </div>
              <figcaption className="photo-caption">
                <span>Installation work in progress</span>
                <span>Pretoria</span>
              </figcaption>
            </figure>
            <figure className="photo-figure">
              <div className="photo-image-wrap">
                <img src={media.safetyGear} alt="Protective helmet and high-visibility safety gear" loading="lazy" />
              </div>
              <figcaption className="photo-caption">
                <span>Safety on site</span>
                <span>Ready for the work</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section-dark" aria-labelledby="service-area-title">
        <div className="shell-wrap">
          <div className="wide-cta">
            <div>
              <p className="eyebrow">Serving Pretoria and beyond</p>
              <h2 id="service-area-title" className="section-title">Local reach. Reliable support.</h2>
              <p className="section-copy">
                Pretoria East, Pretoria North, Centurion, East Lynne, Rustenburg, Montana, North West, Pretoria West, and Mamelodi.
              </p>
            </div>
            <Button asChild size="lg" className="hero-primary-action">
              <Link to="/contact">Talk to Moshile <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
          <ul className="area-list" aria-label="Service areas">
            {serviceAreas.map((area) => <li key={area}>{area}</li>)}
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}
