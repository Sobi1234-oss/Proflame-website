import Reveal from '../ui/Reveal';
import Counter from '../ui/Counter';
import { stats } from '../../data/site';

export default function StatsStrip() {
  return (
    <div className="stats-strip">
      <div className="container">
        <div className="stats-grid">
          {stats.map((s, i) => (
            <Reveal className="stat-item" delay={i} key={s.label}>
              <i className={s.icon} />
              <Counter to={s.count} suffix={s.suffix} />
              <div className="lbl">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
