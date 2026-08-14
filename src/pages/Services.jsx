import PageHero from '../components/ui/PageHero';
import ServicesSection from '../components/sections/ServicesSection';
import FeaturesStrip from '../components/sections/FeaturesStrip';
import PricingSection from '../components/sections/PricingSection';
import Brands from '../components/sections/Brands';
import CTABanner from '../components/layout/CTABanner';

export default function Services() {
  return (
    <div className="page-enter">
      <PageHero
        eyebrow="WHAT WE DO"
        title="Our Services"
        text="Gas, heating and plumbing work carried out by Gas Safe registered engineers — from a dripping tap to a full boiler installation."
        crumbs={[{ label: 'Services' }]}
      />
      <ServicesSection
        eyebrow="EVERYTHING WE COVER"
        title="Complete Gas, Heating & Plumbing Solutions"
        sub="Pick a service to see what is included, how long it takes and what it costs. Every job is quoted before we start."
        cols={3}
      />
      <FeaturesStrip />
      <PricingSection />
      <Brands />
      <CTABanner />
    </div>
  );
}
