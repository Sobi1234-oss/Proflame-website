import PageHero from '../components/ui/PageHero';
import AboutSection from '../components/sections/AboutSection';
import StatsStrip from '../components/sections/StatsStrip';
import FeaturesStrip from '../components/sections/FeaturesStrip';
import CTABanner from '../components/layout/CTABanner';
import SectionHead from '../components/ui/SectionHead';
import Reveal from '../components/ui/Reveal';
import Cube3D from '../components/three/Cube3D';
import Brands from '../components/sections/Brands';

const VALUES = [
  {
    icon: 'fa-solid fa-shield-halved',
    title: 'Safety before anything',
    text: 'Every engineer is Gas Safe registered and every job is tested and certified before we leave. If something is unsafe we tell you, even when it costs us the sale.',
  },
  {
    icon: 'fa-solid fa-tags',
    title: 'The price we say',
    text: 'You get a fixed price before any work starts. No hourly creep, no parts markup surprises, no separate callout fee bolted on at the end.',
  },
  {
    icon: 'fa-solid fa-handshake-angle',
    title: 'Turn up when we say',
    text: 'A booked slot is a promise. If we are running late you get a call, not silence — and our average emergency response is under an hour.',
  },
];

const STORY = [
  {
    year: 'The beginning',
    title: 'One van, one engineer',
    text: 'Pro Flame started as a single Gas Safe engineer working across Bristol, taking on the emergency jobs other firms would not touch at 2am.',
  },
  {
    year: 'Growing',
    title: 'A team built on referrals',
    text: 'Word spread. We added engineers rather than subcontractors, so the person at your door is on our payroll and accountable for the work.',
  },
  {
    year: 'Today',
    title: 'Covering the South West',
    text: 'From our Filton base on the M4/M5 interchange we cover Bristol, Bath, Gloucestershire and North Somerset — 24 hours a day, 365 days a year.',
  },
  {
    year: 'Next',
    title: 'Online booking and payment',
    text: 'You can now pick your own appointment slot and pay online, so an emergency does not mean waiting on hold to arrange a visit.',
  },
];

export default function About() {
  return (
    <div className="page-enter">
      <PageHero
        eyebrow="WHO WE ARE"
        title="About Pro Flame Gas Services"
        text="A local, Gas Safe registered team that treats your home the way we would treat our own."
        crumbs={[{ label: 'About Us' }]}
      />

      <AboutSection showButtons={false} />

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="WHAT WE STAND FOR"
            title="Three things we never compromise on"
          />
          <div className="values-grid">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i} variant="zoom">
                <div className="value-card">
                  <div className="v-ico">
                    <i className={v.icon} />
                  </div>
                  <h4>{v.title}</h4>
                  <p>{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StatsStrip />

      <section className="section bg-off">
        <div className="container">
          <SectionHead eyebrow="OUR STORY" title="How we got here" />
          <Reveal>
            <Cube3D />
          </Reveal>
          <div className="timeline">
            {STORY.map((s, i) => (
              <Reveal className="tl-item" delay={i} variant="from-left" key={s.title}>
                <span className="tl-year">{s.year}</span>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FeaturesStrip />
      <Brands />
      <CTABanner />
    </div>
  );
}
