import { Link } from 'react-router-dom';
import SmartImage from '../ui/SmartImage';
import Reveal from '../ui/Reveal';
import TiltCard from '../three/TiltCard';

/** One service tile. Used on the home page, the services page and detail pages. */
export default function ServiceCard({ service, delay = 0 }) {
  return (
    <Reveal delay={delay} variant="zoom">
      <TiltCard max={7} scale={1.01}>
        <Link to={`/services/${service.slug}`} className="service-card" style={{ display: 'flex' }}>
          <div className="service-img">
            <SmartImage src={service.image} seed={service.slug} alt={service.title} />
            <div className="service-icon">
              <i className={service.icon} />
            </div>
          </div>
          <div className="service-body">
            <h4>{service.title}</h4>
            <p>{service.short}</p>
            <span className="slink">
              Learn More <i className="fa-solid fa-arrow-right" />
            </span>
          </div>
        </Link>
      </TiltCard>
    </Reveal>
  );
}
