import { Link } from 'react-router-dom';
import Logo from '../ui/Logo';
import services from '../../data/services';
import { navLinks, site } from '../../data/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo variant="footer" />
            <p>
              Providing professional gas, heating and plumbing services that you can rely on, day or
              night.
            </p>
            <div className="socials">
              <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noreferrer">
                <i className="fa-brands fa-facebook-f" />
              </a>
              <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer">
                <i className="fa-brands fa-instagram" />
              </a>
              <a href="https://google.com" aria-label="Google" target="_blank" rel="noreferrer">
                <i className="fa-brands fa-google" />
              </a>
            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/booking">Book an Appointment</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Our Services</h4>
            <ul>
              {services.slice(1, 7).map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Contact Us</h4>
            <ul className="footer-contact">
              <li>
                <i className="fa-solid fa-phone" />
                <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
              </li>
              <li>
                <i className="fa-solid fa-envelope" />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <i className="fa-solid fa-location-dot" /> Serving all local areas
              </li>
              <li>
                <i className="fa-solid fa-clock" /> {site.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Pro Flame Gas Services. All Rights Reserved.</span>
          <span>Gas Safe Reg No: {site.gasSafeReg}</span>
        </div>
      </div>
    </footer>
  );
}
