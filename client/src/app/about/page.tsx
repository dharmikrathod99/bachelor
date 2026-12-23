import type { Metadata } from 'next'
import AboutSection from '@/components/sections/AboutSection'
import FrameworkSection from '@/components/sections/FrameworkSection'
import ContactSection from '@/components/sections/ContactSection'

export const metadata: Metadata = {
  title: 'About Bachelor — Full-Stack Developer',
  description:
    'Bachelor is a full-stack developer in Ahmedabad, India building fast, scalable web apps with React.js, Next.js, Node.js, MongoDB, and clean system design.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#F5E6D9] border-b border-[#E6D9D2] pb-16 pt-36 text-[#3E3A3C]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#3E3A3C]">
            ABOUT BACHELOR • FULL-STACK DEVELOPER
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            Dream. Code. Build. Full-Stack Web Apps Engineered for Speed &amp; Scale
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#716D71] sm:text-lg">
            Based in Ahmedabad, Gujarat, India — building modern MERN &amp; Next.js applications for startups, founders, and businesses worldwide.
          </p>
        </div>
      </section>
      <AboutSection />
      <FrameworkSection />
      <ContactSection />
    </>
  )
}
