import PagePreloader from '@/components/layout/PagePreloader'
import HeroSection from '@/components/sections/HeroSection'
import ServicesBento from '@/components/sections/ServicesBento'
import CaseResultsSection from '@/components/sections/CaseResultsSection'
import TrustMarquee from '@/components/sections/TrustMarquee'
import StatsSection from '@/components/sections/StatsSection'
import FrameworkSection from '@/components/sections/FrameworkSection'
import WhyWorkWithMeSection from '@/components/sections/WhyWorkWithMeSection'
import WorkedWithSection from '@/components/sections/WorkedWithSection'
import AboutSection from '@/components/sections/AboutSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import IndustriesSection from '@/components/sections/IndustriesSection'
import FaqSection from '@/components/sections/FaqSection'
import InsightsSection from '@/components/sections/InsightsSection'
import ContactSection from '@/components/sections/ContactSection'

export default function HomePage() {
  return (
    <>
      <PagePreloader />
      <HeroSection />
      <ServicesBento />
      <CaseResultsSection />
      <TrustMarquee />
      <StatsSection />
      <FrameworkSection />
      <WhyWorkWithMeSection />
      <WorkedWithSection />
      <AboutSection />
      <TestimonialsSection />
      <IndustriesSection />
      <FaqSection />
      <InsightsSection />
      <ContactSection />
    </>
  )
}
