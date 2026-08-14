import Reveal from '../ui/Reveal';
import { features } from '../../data/site';

export default function FeaturesStrip() {
  return (
    <div className="features-strip">
      <div className="container">
        <div className="features-grid">
          {features.map((f, i) => (
            <Reveal className="feature-item" delay={i} key={f.label}>
              <i className={f.icon} />
              <span>{f.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
