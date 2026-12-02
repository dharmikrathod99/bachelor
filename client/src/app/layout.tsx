import type { Metadata } from 'next'
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import LenisProvider from '@/components/layout/LenisProvider'
import { siteConfig } from '@/content/site'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.brand.url),
  title: {
    default: 'Ranu Patel Web Expert | Local SEO, Website Strategy & GBP Consultant',
    template: '%s | Ranu Patel Web Expert',
  },
  description:
    '16+ years helping consultants, doctors, lawyers, CA firms, manufacturers and service businesses in India and internationally improve visibility and get more enquiries.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteConfig.brand.url,
    siteName: siteConfig.brand.name,
    title: 'Ranu Patel Web Expert | Local SEO, Website Strategy & GBP Consultant',
    description:
      'Easier to find. Easier to trust. Easier to choose. Local SEO, Google Business Profile, and Website Strategy for service businesses.',
    images: [
      {
        url: '/images/founder.png',
        width: 800,
        height: 800,
        alt: 'Ranu Patel — Local SEO & Website Strategy Expert',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ranu Patel Web Expert | Local SEO & Website Strategy',
    description:
      'Easier to find. Easier to trust. Easier to choose. 16+ years helping service businesses get more enquiries.',
    images: ['/images/founder.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    name: siteConfig.brand.name,
    url: siteConfig.brand.url,
    email: siteConfig.brand.email,
    image: `${siteConfig.brand.url}/images/founder.png`,
    description: siteConfig.hero.subtext,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ahmedabad',
      addressRegion: 'Gujarat',
      addressCountry: 'IN',
    },
    areaServed: ['India', 'United States', 'United Kingdom', 'Canada', 'Australia', 'UAE'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Ranu Patel',
    jobTitle: 'Local SEO, Website Strategy & Google Business Profile Expert',
    url: siteConfig.brand.url,
    worksFor: {
      '@type': 'Organization',
      name: siteConfig.brand.name,
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: siteConfig.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  },
]

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="bg-[#F1F1F1] text-[#1A3548] antialiased selection:bg-[#91C63A] selection:text-[#0F2230]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LenisProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  )
}
