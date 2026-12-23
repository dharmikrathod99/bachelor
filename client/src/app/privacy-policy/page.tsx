import type { Metadata } from 'next'
import { siteConfig } from '@/content/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy Policy for ${siteConfig.brand.name}. How contact and enquiry information is handled.`,
  alternates: { canonical: '/privacy-policy' },
}

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[#F9F2E9] pb-24 pt-36 text-[#3E3A3C]">
      <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-8">
        <h1 className="font-heading text-4xl font-extrabold tracking-tight">Privacy Policy</h1>
        <p className="text-sm text-[#3E3A3C]/65">Last updated: December 2026</p>
        <div className="space-y-4 rounded-3xl border border-[#E6D9D2] bg-[#F9F2E9] p-8 text-base leading-relaxed text-[#3E3A3C]/85">
          <p>
            I respect your privacy. When you submit a contact enquiry or chat message on {siteConfig.brand.name}, I collect only the details you provide—such as your name, email address, project type, budget range, and message—solely to respond to your request.
          </p>
          <p>
            I never sell, rent, or share your contact information with third-party marketers or lead brokers. If you would like your enquiry details removed, email me at{' '}
            <a href={`mailto:${siteConfig.brand.email}`} className="font-semibold text-[#3E3A3C] underline">
              {siteConfig.brand.email}
            </a>.
          </p>
        </div>
      </div>
    </section>
  )
}
