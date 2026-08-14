import Reveal from '../ui/Reveal';
import work from '../../data/work';

/** Every completed job, alternating image left/right down the page. */
export default function WorkShowcase() {
  return (
    <>
      {work.map((w, i) => {
        const reverse = i % 2 === 1;
        return (
          <section key={w.title} className={`section ${i % 2 ? 'bg-off' : ''}`}>
            <div className="container">
              <div className={`wshow-grid ${reverse ? 'reverse' : ''}`}>
                <Reveal className="wshow-content" variant={reverse ? 'from-right' : 'from-left'}>
                  <div className="eyebrow">{w.tag}</div>
                  <h2>{w.title}</h2>
                  <p>{w.desc}</p>
                  <ul className="wshow-tags">
                    <li>
                      <i className="fa-solid fa-wrench" /> {w.tag}
                    </li>
                    <li>
                      <i className="fa-solid fa-shield-halved" /> Gas Safe Registered
                    </li>
                    <li>
                      <i className="fa-solid fa-circle-check" /> Completed
                    </li>
                  </ul>
                </Reveal>

                <Reveal className="wshow-img" variant={reverse ? 'from-left' : 'from-right'} delay={1}>
                  <img src={w.image} alt={w.title} loading="lazy" decoding="async" />
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
