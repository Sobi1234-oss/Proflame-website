import { Link } from 'react-router-dom';
import Reveal from '../ui/Reveal';
import work from '../../data/work';

/** "Our Work" gallery — sticky intro on the left, scrollable job list on the right. */
export default function WorkSection({ showHeading = true, limit }) {
  const list = limit ? work.slice(0, limit) : work;

  return (
    <section className="section work-section">
      <div className="container">
        <div className="work-layout">
          <div className="work-sticky">
            <div className="work-sticky-inner">
              {showHeading && (
                <>
                  <div className="eyebrow">SEE THE PROOF</div>
                  <h2>Our Work</h2>
                </>
              )}
              <p>
                A look at real jobs completed across the South West — installs, repairs, servicing
                and safety checks carried out by our own Gas Safe registered engineers.
              </p>
              <div className="work-mini-stats">
                <div>
                  <b>1,000+</b>
                  <span>Jobs completed</span>
                </div>
                <div>
                  <b>25 Yrs</b>
                  <span>Combined experience</span>
                </div>
                <div>
                  <b>1 Yr</b>
                  <span>Warranty on all work</span>
                </div>
              </div>
              <ul className="work-highlights">
                <li>
                  <i className="fa-solid fa-check" /> No subcontractors — our own engineers, every job
                </li>
                <li>
                  <i className="fa-solid fa-check" /> Photographed and signed off on completion
                </li>
                <li>
                  <i className="fa-solid fa-check" /> Upfront pricing, agreed before any work starts
                </li>
                <li>
                  <i className="fa-solid fa-check" /> Same standard whether it's a hob or a full install
                </li>
              </ul>
              <Link to="/booking" className="btn btn-red">
                Get a Free Quote
              </Link>

              <blockquote className="work-quote">
                <div className="work-quote-stars">
                  <i className="fa-solid fa-star" />
                  <i className="fa-solid fa-star" />
                  <i className="fa-solid fa-star" />
                  <i className="fa-solid fa-star" />
                  <i className="fa-solid fa-star" />
                </div>
                <p>&ldquo;Great service, highly recommended.&rdquo;</p>
                <cite>Alan, Swindon</cite>
              </blockquote>

              <div className="work-sticky-badge">
                <i className="fa-solid fa-shield-halved" />
                <div>
                  <b>Gas Safe Registered</b>
                  <span>Every engineer, every job</span>
                </div>
              </div>
            </div>
          </div>

          <div className="work-list">
            {list.map((w, i) => (
              <Reveal key={w.title} delay={i % 4} className="work-card">
                <div className="work-card-img">
                  <img src={w.image} alt={w.title} loading="lazy" decoding="async" />
                  {w.tag && <span className="work-card-tag">{w.tag}</span>}
                </div>
                <div className="work-card-body">
                  <h4>
                    <i className="fa-solid fa-location-dot" /> {w.title}
                  </h4>
                  <p>{w.desc}</p>
                </div>
              </Reveal>
            ))}

            {limit && limit < work.length && (
              <Link to="/our-work" className="work-more-card">
                <i className="fa-solid fa-arrow-right-long" />
                <span>See More Work</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
