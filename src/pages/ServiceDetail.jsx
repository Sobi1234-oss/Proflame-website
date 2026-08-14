import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import PageHero from '../components/ui/PageHero';
import SectionHead from '../components/ui/SectionHead';
import Reveal from '../components/ui/Reveal';
import SmartImage from '../components/ui/SmartImage';
import ServiceCard from '../components/sections/ServiceCard';
import FeaturesStrip from '../components/sections/FeaturesStrip';
import CTABanner from '../components/layout/CTABanner';
import services, { getService } from '../data/services';
import { site } from '../data/site';

function Faq({ item, index }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <Reveal delay={index} className={`faq-item ${open ? 'open' : ''}`}>
      <button className="faq-q" onClick={() => setOpen((v) => !v)} aria-expanded={open} type="button">
        {item.q}
        <i className="fa-solid fa-chevron-down" />
      </button>
      <div className="faq-a">
        <p>{item.a}</p>
      </div>
    </Reveal>
  );
}

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) return <Navigate to="/404" replace />;

  const related = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <div className="page-enter" key={slug}>
      <PageHero
        eyebrow={service.tagline}
        title={service.title}
        text={service.short}
        crumbs={[{ label: 'Services', to: '/services' }, { label: service.title }]}
      />

      <section className="section">
        <div className="container">
          {/* Heading */}
          <Reveal className="sd-head">
            <div className="eyebrow">{service.title}</div>
            <h2>{service.tagline}</h2>
            <p>{service.intro}</p>
          </Reveal>

          {/* Centred image */}
          <Reveal className="sd-figure" variant="zoom" delay={1}>
            <SmartImage src={service.image} seed={service.slug} alt={service.title} />
            <div className="sd-ribbon">
              <i className={service.icon} /> {service.title}
            </div>
          </Reveal>

          {/* Key facts */}
          <Reveal className="sd-meta" delay={1}>
            <div className="sd-chip">
              <i className="fa-solid fa-tag" />
              <div>
                <span>Price</span>
                <b>{service.priceFrom}</b>
              </div>
            </div>
            <div className="sd-chip">
              <i className="fa-solid fa-clock" />
              <div>
                <span>Typical time</span>
                <b>{service.duration}</b>
              </div>
            </div>
            <div className="sd-chip">
              <i className="fa-solid fa-shield-halved" />
              <div>
                <span>Cover</span>
                <b>Gas Safe registered</b>
              </div>
            </div>
          </Reveal>

          {/* Description */}
          <div className="sd-body">
            {service.body.map((para, i) => (
              <Reveal key={i} delay={i} as="p">
                {para}
              </Reveal>
            ))}

            <Reveal>
              <h3 style={{ fontSize: 22, marginTop: 34 }}>What the job includes</h3>
            </Reveal>
            <ul className="sd-includes">
              {service.includes.map((inc, i) => (
                <Reveal as="li" key={inc} delay={i % 3}>
                  <i className="fa-solid fa-circle-check" />
                  <span>{inc}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      {service.faqs?.length > 0 && (
        <section className="section bg-off">
          <div className="container">
            <SectionHead eyebrow="COMMON QUESTIONS" title={`${service.title} — good to know`} />
            <div className="faq-list">
              {service.faqs.map((f, i) => (
                <Faq key={f.q} item={f} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Book now */}
      <section className="section">
        <div className="container">
          <Reveal className="sd-cta" variant="zoom">
            <h3>Ready to book {service.title.toLowerCase()}?</h3>
            <p>
              Pick a time that suits you and we will confirm it straight away. Prefer to talk it
              through first? Call {site.phoneDisplay} — we answer 24/7.
            </p>
            <div className="sd-cta-btns">
              <Link to={`/booking?service=${service.slug}`} className="btn btn-red">
                <i className="fa-regular fa-calendar-check" /> Book Now
              </Link>
              <a href={`tel:${site.phone}`} className="btn btn-outline">
                <i className="fa-solid fa-phone" /> {site.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <FeaturesStrip />

      {/* Related */}
      <section className="section bg-off">
        <div className="container">
          <SectionHead eyebrow="YOU MIGHT ALSO NEED" title="Other services we cover" />
          <div className="services-grid cols-3">
            {related.map((s, i) => (
              <ServiceCard key={s.slug} service={s} delay={i} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
