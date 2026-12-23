import type { Metadata } from 'next'
import { Bricolage_Grotesque, Plus_Jakarta_Sans, Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import LenisProvider from '@/components/layout/LenisProvider'
import JsonLd from '@/components/seo/JsonLd'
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

const inter = Inter({
  subsets: ['latin'],
  weight: ['200', '500', '600', '700'],
  variable: '--font-bunto-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.brand.url),
  title: {
    default: 'Bachelor Info Tech | Web Development & AI Automation Agency',
    template: '%s | Bachelor Info Tech',
  },
  description:
    'Bachelor Info Tech is a web development and AI automation agency in India building custom websites, React.js & Next.js web apps, AI agents, voice AI, and CRM software.',
  keywords: [
    'Web Development Agency',
    'Custom Web Development Services',
    'AI Automation Agency',
    'AI Automation Services',
    'Full-Stack Web Development',
    'Custom Software Development',
    'React.js Development',
    'Next.js Development',
    'Node.js Development',
    'AI Agent Development',
    'AI Voice Agent Development',
    'Business Process Automation',
    'CRM Development',
    'API Integration Services',
    'Technical SEO Services',
    'Web Development Company in India',
    'AI Automation Company in India',
    'Web Development Agency in Ahmedabad',
  ],
  authors: [{ name: 'Bachelor Info Tech', url: siteConfig.brand.url }],
  creator: 'Bachelor Info Tech',
  publisher: 'Bachelor Info Tech',
  alternates: {
    canonical: '/',
  },
  verification: {
    // TODO: replace with your real Google Search Console & Bing Webmaster verification tokens
    google: 'TODO_GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE',
    other: {
      'msvalidate.01': 'TODO_BING_WEBMASTER_VERIFICATION_CODE',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteConfig.brand.url,
    siteName: siteConfig.brand.name,
    title: 'Bachelor Info Tech | Web Development & AI Automation Agency',
    description:
      'Custom website development, full-stack React.js & Next.js web apps, AI agents, voice AI, and CRM automation for businesses in India and worldwide.',
    images: [
      {
        url: '/images/founder.jpg',
        width: 1200,
        height: 630,
        alt: 'Bachelor Info Tech — Web Development and AI Automation Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bachelor Info Tech | Web Development & AI Automation Agency',
    description:
      'Custom website development, full-stack React.js & Next.js web apps, AI agents, voice AI, and CRM automation.',
    images: ['/images/founder.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

const homeJsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'Organization'],
    name: siteConfig.brand.name,
    url: siteConfig.brand.url,
    email: siteConfig.brand.email,
    image: `${siteConfig.brand.url}/images/founder.jpg`,
    description:
      'Bachelor Info Tech is a web development and AI automation agency building custom websites, full-stack web applications, AI agents, voice AI, and CRM solutions for businesses in India and internationally.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ahmedabad',
      addressCountry: 'IN',
    },
    areaServed: ['India', 'United States', 'United Kingdom', 'Canada', 'Australia', 'UAE'],
    sameAs: [
      siteConfig.brand.social.github,
      siteConfig.brand.social.linkedin,
      siteConfig.brand.social.x,
    ],
    knowsAbout: [
      'Custom Website Development',
      'Full-Stack Web Development',
      'React.js',
      'Next.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'PostgreSQL',
      'AI Business Automation',
      'AI Agent Development',
      'AI Voice Calling Solutions',
      'CRM Development',
      'API Integrations',
      'Technical SEO',
    ],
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
    <html lang="en" className={`${bricolage.variable} ${jakarta.variable} ${inter.variable}`} suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="bg-[#F9F2E9] text-[#3E3A3C] antialiased selection:bg-[#3E3A3C] selection:text-[#F9F2E9]"
      >
        <JsonLd data={homeJsonLd} />
        <LenisProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  )
}
