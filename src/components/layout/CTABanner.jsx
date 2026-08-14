import { Link } from 'react-router-dom';
import { site } from '../../data/site';

/**
 * Red emergency banner. The Book Now button is placed *before* the
 * emergency call button so booking is always the first option offered.
 */
export default function CTABanner({
  title = 'Need an Emergency Gas or Plumbing Engineer?',
  text = "We're available 24/7 for all your emergency gas and plumbing needs.",
}) {
  return (
    <div className="cta-banner">
      <div className="container">
        <div>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
        <div className="cta-actions">
          <Link to="/booking" className="btn btn-outline">
            <i className="fa-regular fa-calendar-check" /> Book Now
          </Link>
          <a href={`tel:${site.phone}`} className="cta-call">
            <div className="pulse-icon">
              <i className="fa-solid fa-phone" />
            </div>
            <div>
              <b>{site.phoneDisplay}</b>
              <span>Call / WhatsApp 24/7</span>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
