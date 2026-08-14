import { Link } from 'react-router-dom';
import SmartImage from '../ui/SmartImage';
import Reveal from '../ui/Reveal';

/** About block with the company van photo and intro copy. */
export default function AboutSection({ showButtons = true }) {
  return (
    <section className="section bg-off">
      <div className="container">
        <div className="about-grid">
          <Reveal className="about-img" variant="from-left">
            <SmartImage
              src="/images/van.jpeg"
              fallback="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80"
              seed="proflame-van"
              alt="Pro Flame Gas Services van"
              className="about-photo"
            />
            <img src="/images/safety.jpeg" alt="OFTEC Registered Business" className="about-badge" />
          </Reveal>

          <Reveal className="about-content" delay={1}>
            <div className="eyebrow">ABOUT US</div>
            <h2>Your Local Gas &amp; Plumbing Experts</h2>
            <p>
              Pro Flame Gas Services is a trusted local business with years of experience in the
              heating, plumbing and gas industry. We pride ourselves on delivering safe, reliable and
              high-quality workmanship.
            </p>
            <ul className="about-checklist">
              <li>
                <i className="fa-solid fa-check" /> Fully Qualified &amp; Insured Engineers
              </li>
              <li>
                <i className="fa-solid fa-check" /> Workmanship Guaranteed
              </li>
              <li>
                <i className="fa-solid fa-check" /> Customer Satisfaction Our Priority
              </li>
            </ul>
            {showButtons && (
              <div className="about-btns">
                <Link to="/about" className="btn btn-red">
                  Learn More About Us
                </Link>
                <Link to="/our-work" className="btn btn-navy">
                  View Our Work
                </Link>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
