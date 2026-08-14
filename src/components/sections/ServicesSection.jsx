import SectionHead from '../ui/SectionHead';
import ServiceCard from './ServiceCard';
import services from '../../data/services';

/** Grid of services. `limit` trims it for the home page. */
export default function ServicesSection({
  limit,
  eyebrow = 'OUR SERVICES',
  title = 'Complete Gas, Heating & Plumbing Solutions',
  sub,
  exclude,
  cols = 4,
}) {
  const list = services
    .filter((s) => s.slug !== exclude)
    .slice(0, limit || services.length);

  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow={eyebrow} title={title} sub={sub} />
        <div className={`services-grid ${cols === 3 ? 'cols-3' : ''}`}>
          {list.map((s, i) => (
            <ServiceCard key={s.slug} service={s} delay={i % 4} />
          ))}
        </div>
      </div>
    </section>
  );
}
