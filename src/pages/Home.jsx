import Hero from '../components/sections/Hero';
import CTABanner from '../components/layout/CTABanner';
import PricingSection from '../components/sections/PricingSection';
import ServicesSection from '../components/sections/ServicesSection';
import FeaturesStrip from '../components/sections/FeaturesStrip';
import AboutSection from '../components/sections/AboutSection';
import WorkSection from '../components/sections/WorkSection';
import StatsStrip from '../components/sections/StatsStrip';
import Brands from '../components/sections/Brands';
import QueryForm from '../components/sections/QueryForm';

export default function Home() {
  return (
    <div className="page-enter">
      <Hero />
      <CTABanner />
      <PricingSection />
      <ServicesSection />
      <FeaturesStrip />
      <AboutSection />
      <WorkSection limit={5} />
      <StatsStrip />
      <Brands />
      <QueryForm />
      <CTABanner />
    </div>
  );
}
