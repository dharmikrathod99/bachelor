import HeroSection from '@/components/sections/HeroSection'
import TrustMarquee from '@/components/sections/TrustMarquee'
import WorkedWithSection from '@/components/sections/WorkedWithSection'
import GrowthImpactSection from '@/components/sections/GrowthImpactSection'
import PlatformTrustSection from '@/components/sections/PlatformTrustSection'
import ServicesBento from '@/components/sections/ServicesBento'
import OurWorkSection from '@/components/sections/OurWorkSection'
import WhyWorkWithMeSection from '@/components/sections/WhyWorkWithMeSection'
import CustomerJourney from '@/components/sections/CustomerJourney'
import AboutSection from '@/components/sections/AboutSection'
import ResearchExpertiseSection from '@/components/sections/ResearchExpertiseSection'
import InsightsSection from '@/components/sections/InsightsSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import IndustryFaqSection from '@/components/sections/IndustryFaqSection'
import FaqSection from '@/components/sections/FaqSection'
import IndustriesSection from '@/components/sections/IndustriesSection'
import ContactSection from '@/components/sections/ContactSection'
import FreddyAssistant from '@/components/layout/FreddyAssistant'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesBento />
      <OurWorkSection />
      <PlatformTrustSection />
      <TrustMarquee />
      <WorkedWithSection />
      <GrowthImpactSection />
      <WhyWorkWithMeSection />
      <CustomerJourney />
      <AboutSection />
      <ResearchExpertiseSection />
      <InsightsSection />
      <TestimonialsSection />
      <IndustryFaqSection />
      <FaqSection />
      <IndustriesSection />
      <ContactSection />
      <FreddyAssistant />
    </>
  )
}
