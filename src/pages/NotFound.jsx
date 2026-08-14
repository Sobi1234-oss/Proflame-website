import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container page-enter">
      <div className="nf-wrap">
        <div className="nf-code">404</div>
        <h2 className="section-title">This page has gone cold</h2>
        <p>The page you were looking for does not exist or has been moved.</p>
        <div className="sd-cta-btns">
          <Link to="/" className="btn btn-red">
            Back to home
          </Link>
          <Link to="/services" className="btn btn-ghost">
            Browse services
          </Link>
        </div>
      </div>
    </div>
  );
}
