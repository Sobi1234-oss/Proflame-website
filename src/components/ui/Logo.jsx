import { Link } from 'react-router-dom';
import { site } from '../../data/site';

/** Brand mark. `variant="footer"` adds a white chip so the logo reads on a dark background. */
export default function Logo({ variant = 'header' }) {
  return (
    <Link to="/" className={`logo logo-${variant}`} aria-label={`${site.name} home`}>
      <img src="/images/logo-trimmed.png" alt={`${site.name} ${site.nameLine2}`} className="logo-mark" />
    </Link>
  );
}
