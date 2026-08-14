import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from '../ui/Logo';
import services from '../../data/services';
import { navLinks, site } from '../../data/site';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accOpen, setAccOpen] = useState(false);
  const ddRef = useRef(null);
  const closeTimer = useRef(null);
  const { pathname } = useLocation();

  // Shadow lift once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close everything on navigation.
  useEffect(() => {
    setDdOpen(false);
    setMobileOpen(false);
    setAccOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Click outside / Escape closes the dropdown.
  useEffect(() => {
    const onDown = (e) => {
      if (ddRef.current && !ddRef.current.contains(e.target)) setDdOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setDdOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const openDd = () => {
    clearTimeout(closeTimer.current);
    setDdOpen(true);
  };
  const closeDd = () => {
    closeTimer.current = setTimeout(() => setDdOpen(false), 160);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navwrap">
          <Logo />

          <nav className="mainnav" aria-label="Main">
            <ul>
              {navLinks.map((link) =>
                link.dropdown ? (
                  <li
                    key={link.to}
                    ref={ddRef}
                    className={`has-dropdown ${ddOpen ? 'open' : ''}`}
                    onMouseEnter={openDd}
                    onMouseLeave={closeDd}
                  >
                    <button
                      type="button"
                      className={`navlink ${pathname.startsWith('/services') ? 'active' : ''}`}
                      aria-expanded={ddOpen}
                      aria-haspopup="true"
                      onClick={() => setDdOpen((v) => !v)}
                    >
                      {link.label}
                      <i className="fa-solid fa-chevron-down caret" />
                    </button>

                    <div className="dropdown-panel" role="menu">
                      {services.map((s) => (
                        <Link key={s.slug} to={`/services/${s.slug}`} className="dd-item" role="menuitem">
                          <div className="dd-ico">
                            <i className={s.icon} />
                          </div>
                          <div className="dd-txt">
                            <b>{s.title}</b>
                            <span>{s.short}</span>
                          </div>
                        </Link>
                      ))}
                      <div className="dd-footer">
                        <Link to="/services" className="all-link">
                          View all services <i className="fa-solid fa-arrow-right" />
                        </Link>
                        <Link to="/booking" className="btn btn-red btn-sm">
                          Book Now
                        </Link>
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) => `navlink ${isActive ? 'active' : ''}`}
                    >
                      {link.label}
                    </NavLink>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="header-actions">
            <Link to="/booking" className="btn btn-navy btn-sm">
              <i className="fa-regular fa-calendar-check" /> Book Now
            </Link>

            <a href={`tel:${site.phone}`} className="header-cta">
              <div className="pulse-icon">
                <i className="fa-solid fa-phone" />
              </div>
              <div className="txt">
                <b>{site.phoneDisplay}</b>
                <span>Emergency: 24/7</span>
              </div>
            </a>

            <button
              className="menu-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              type="button"
            >
              <i className="fa-solid fa-bars" />
            </button>
          </div>
        </div>
      </header>

      {/* ---------- Mobile drawer ---------- */}
      <div
        className={`mobile-backdrop ${mobileOpen ? 'open' : ''}`}
        onClick={() => setMobileOpen(false)}
      />
      <aside className={`mobile-panel ${mobileOpen ? 'open' : ''}`} aria-hidden={!mobileOpen}>
        <div className="mp-head">
          <Logo variant="header" />
          <button className="mp-close" onClick={() => setMobileOpen(false)} aria-label="Close menu" type="button">
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <div className="mp-links">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div key={link.to}>
                <button className="mp-acc-btn" onClick={() => setAccOpen((v) => !v)} type="button" aria-expanded={accOpen}>
                  {link.label}
                  <i className={`fa-solid fa-chevron-${accOpen ? 'up' : 'down'}`} style={{ fontSize: 13 }} />
                </button>
                <div className={`mp-acc ${accOpen ? 'open' : ''}`}>
                  <Link to="/services">All services</Link>
                  {services.map((s) => (
                    <Link key={s.slug} to={`/services/${s.slug}`}>
                      {s.title}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
                {link.label}
              </NavLink>
            )
          )}
        </div>

        <div className="mp-cta">
          <Link to="/booking" className="btn btn-navy btn-block">
            <i className="fa-regular fa-calendar-check" /> Book Now
          </Link>
          <a href={`tel:${site.phone}`} className="btn btn-red btn-block">
            <i className="fa-solid fa-phone" /> {site.phoneDisplay}
          </a>
        </div>
      </aside>
    </>
  );
}
