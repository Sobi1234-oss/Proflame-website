import Reveal from './Reveal';

/** The eyebrow + title + optional subtitle block used on every section. */
export default function SectionHead({ eyebrow, title, sub, center = true }) {
  return (
    <Reveal className={`section-head ${center ? 'center' : ''}`}>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      {title && <h2 className="section-title">{title}</h2>}
      {sub && <p className="section-sub">{sub}</p>}
    </Reveal>
  );
}
