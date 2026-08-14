import PageHero from '../components/ui/PageHero';
import Counter from '../components/ui/Counter';
import WorkShowcase from '../components/sections/WorkShowcase';
import CTABanner from '../components/layout/CTABanner';

export default function OurWork() {
  return (
    <div className="page-enter">
      <PageHero
        eyebrow="SEE THE PROOF"
        title="Our Work"
        text="A look at real jobs completed across the South West — installs, repairs, servicing and safety checks carried out by our own Gas Safe registered engineers."
        crumbs={[{ label: 'Our Work' }]}
      />

      <div className="work-stats-band">
        <div className="container">
          <div className="work-stats-row">
            <div className="ws-stat">
              <Counter to={100} suffix="+" />
              <span>Jobs Completed</span>
            </div>
            <div className="ws-stat">
              <Counter to={10} suffix=" Yrs" />
              <span>Experience</span>
            </div>
            <div className="ws-stat">
              <Counter to={1} suffix=" Yr" />
              <span>Warranty On All Work</span>
            </div>
          </div>
        </div>
      </div>

      <WorkShowcase />
      <CTABanner />
    </div>
  );
}
