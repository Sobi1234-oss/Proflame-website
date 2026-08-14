import PageHero from '../components/ui/PageHero';
import SectionHead from '../components/ui/SectionHead';
import Reveal from '../components/ui/Reveal';
import CTABanner from '../components/layout/CTABanner';
import InfoStrip from '../components/sections/InfoStrip';
import FeaturesStrip from '../components/sections/FeaturesStrip';
import { primaryAreas, postcodes } from '../data/areas';

export default function Areas() {
  return (
    <div className="page-enter">
      <PageHero
        eyebrow="COVERAGE"
        title="Areas We Cover"
        text="Based at the M4/M5 interchange in Filton, we reach most of the South West quickly — and the emergency team runs around the clock."
        crumbs={[{ label: 'Areas We Cover' }]}
      />
      <InfoStrip />

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="TOWNS & CITIES"
            title="Where our engineers work"
            sub="Not on the list? Call us anyway — if we cover your postcode we will tell you straight away."
          />
          <div className="areas-grid">
            {primaryAreas.map((a, i) => (
              <Reveal key={a.name} delay={i % 4} variant="zoom">
                <div className="area-card">
                  <i className="fa-solid fa-location-dot" />
                  <div>
                    <b>{a.name}</b>
                    <span>{a.note}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-off">
        <div className="container">
          <SectionHead eyebrow="POSTCODES" title="Postcode areas we serve" />
          <Reveal className="pc-cloud">
            {postcodes.map((p) => (
              <span className="pc-chip" key={p}>
                {p}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      <FeaturesStrip />
      <CTABanner
        title="Not sure if we cover you?"
        text="Give us your postcode and we will confirm in seconds."
      />
    </div>
  );
}
