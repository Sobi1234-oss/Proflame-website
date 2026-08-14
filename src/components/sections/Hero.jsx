import { Link } from 'react-router-dom';
import SmartImage from '../ui/SmartImage';
import InfoStrip from './InfoStrip';

/** Home page hero. */
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-top">
        <div className="container hero-container">
          <div className="hero-text">
            <div className="eyebrow">SAFE. RELIABLE. PROFESSIONAL.</div>
            <h1>
              Professional Gas and Plumbing Services
              <span>You Can Trust</span>
            </h1>
            <p>
              Gas Safe registered engineers providing expert heating, plumbing and gas solutions for
              homes and businesses across the UK.
            </p>
            <ul className="hero-checklist">
              <li>
                <i className="fa-solid fa-check" /> Gas Safe Registered Engineers
              </li>
              <li>
                <i className="fa-solid fa-check" /> Fast, Reliable &amp; Affordable
              </li>
              <li>
                <i className="fa-solid fa-check" /> 24/7 Emergency Call Out
              </li>
            </ul>
            <div className="hero-btns">
              <Link to="/services" className="btn btn-red">
                Our Services
              </Link>
              <Link to="/booking" className="btn btn-white">
                Book Now
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-media-frame">
            <SmartImage
              src="/images/hero1.png"
              seed="proflame-hero"
              alt="Gas engineer servicing a boiler"
              loading="eager"
              className="hero-photo"
            />
          </div>
          <img className="gas-safe-badge" src="/images/safe.png" alt="Gas Safe Register" />
        </div>
      </div>

      <InfoStrip />
    </section>
  );
}
