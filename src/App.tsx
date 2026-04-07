import { useReducedMotion } from "./hooks/useReducedMotion";
import { WalkingHero } from "./components/WalkingHero";
import { StaticHeroFallback } from "./components/StaticHeroFallback";
import { aboutCopy, featuredProjects, timelineEntries } from "./data/portfolio";

export default function App() {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <a className="skip-link" href="#featured">
        Skip to featured projects
      </a>

      {reducedMotion ? <StaticHeroFallback /> : <WalkingHero />}

      <main id="main">
        <section id="featured" className="section section--featured" aria-labelledby="featured-heading">
          <div className="section-inner">
            <h2 id="featured-heading" className="section-title">
              Featured projects
            </h2>
            <p className="section-lead">
              Deeper dives into selected work — the hero above is the map; this is the territory.
            </p>
            <ul className="featured-list">
              {featuredProjects.map((p) => (
                <li key={p.id} className="featured-card">
                  <h3 className="featured-card-title">{p.title}</h3>
                  <p className="featured-card-role">{p.role}</p>
                  <p className="featured-card-summary">{p.summary}</p>
                  <ul className="featured-tags">
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="section section--about" aria-labelledby="about-heading">
          <div className="section-inner section-inner--narrow">
            <h2 id="about-heading" className="section-title">
              {aboutCopy.headline}
            </h2>
            {aboutCopy.body.map((p, i) => (
              <p key={i} className="section-prose">
                {p}
              </p>
            ))}
          </div>
        </section>

        <section id="places" className="section section--timeline" aria-labelledby="timeline-heading">
          <div className="section-inner">
            <h2 id="timeline-heading" className="section-title">
              Places &amp; experiences
            </h2>
            <p className="section-lead">A thin slice of timeline — expand in your CMS later.</p>
            <ol className="timeline">
              {timelineEntries.map((e) => (
                <li key={e.year + e.title} className="timeline-item">
                  <span className="timeline-year">{e.year}</span>
                  <div>
                    <h3 className="timeline-item-title">{e.title}</h3>
                    <p className="timeline-item-detail">{e.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="section section--contact" aria-labelledby="contact-heading">
          <div className="section-inner section-inner--narrow">
            <h2 id="contact-heading" className="section-title">
              Contact
            </h2>
            <p className="section-prose">
              Replace with your form or mail link. For now, this anchors the page the way your spec described.
            </p>
            <a className="contact-link" href="mailto:hello@example.com">
              hello@example.com
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>Portfolio concept — journey as bubbles.</p>
      </footer>
    </>
  );
}
