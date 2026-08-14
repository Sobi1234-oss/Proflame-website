import { Link } from 'react-router-dom';
import SectionHead from '../ui/SectionHead';
import ResponseGauge from '../ui/ResponseGauge';
import pricing from '../../data/pricing';

/** Response-time tiers. Numbering is kept because these really are a sequence
 *  from most urgent to least. */
export default function PricingSection() {
  return (
    <section className="section bg-off">
      <div className="container">
        <SectionHead
          eyebrow="PICK YOUR RESPONSE TIME"
          title="Fast, Transparent & Guaranteed"
          sub="Choose the response speed that fits the job. Every price is fixed before we start, with no hidden call-out fees."
        />
        <div className="pricing-layout">
          <div className="pricing-side-card">
            <ResponseGauge />
          </div>
          <div className="pricing-grid">
            {pricing.map((p) => (
              <div className="price-card" key={p.tier}>
                <div className="price-tag">{p.price}</div>
                <div className="price-step">{p.step}</div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <Link to={`/booking?tier=${p.tier}`} className="plink">
                  {p.cta} <i className="fa-solid fa-arrow-right" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
