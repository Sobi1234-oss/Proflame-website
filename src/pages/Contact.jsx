import PageHero from '../components/ui/PageHero';
import Reveal from '../components/ui/Reveal';
import QueryForm from '../components/sections/QueryForm';
import FeaturesStrip from '../components/sections/FeaturesStrip';
import CTABanner from '../components/layout/CTABanner';
import { site } from '../data/site';

export default function Contact() {
  return (
    <div className="page-enter">
      <PageHero
        eyebrow="GET IN TOUCH"
        title="Contact Us"
        text="Call, email or send the form below. Emergencies are answered around the clock."
        crumbs={[{ label: 'Contact' }]}
      />

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <Reveal variant="zoom">
              <div className="contact-card">
                <div className="c-ico">
                  <i className="fa-solid fa-phone" />
                </div>
                <h4>Call us</h4>
                <p>24 hours a day, 7 days a week — including bank holidays.</p>
                <a className="big" href={`tel:${site.phone}`}>
                  {site.phoneDisplay}
                </a>
              </div>
            </Reveal>

            <Reveal variant="zoom" delay={1}>
              <div className="contact-card">
                <div className="c-ico">
                  <i className="fa-solid fa-envelope" />
                </div>
                <h4>Email us</h4>
                <p>For quotes, invoices and landlord portfolios.</p>
                <a className="big" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </div>
            </Reveal>

            <Reveal variant="zoom" delay={2}>
              <div className="contact-card">
                <div className="c-ico">
                  <i className="fa-solid fa-location-dot" />
                </div>
                <h4>Where we are</h4>
                <p>
                  Filton, Bristol — on the M4/M5 interchange, covering the South West.
                </p>
                <span className="big">{site.hours}</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <QueryForm withHead />
      <FeaturesStrip />
      <CTABanner />
    </div>
  );
}
