export interface GalleryProject {
  id: string
  number: string
  title: string
  displayLines: string[]
  category: string
  summary: string
  href: string
  bgColor: string
  glowColor: string
  textColor: string
  mutedTextColor: string
}

export const galleryProjects: GalleryProject[] = [
  {
    id: 'website-development',
    number: '01',
    title: 'Website Development',
    displayLines: ['Website', 'Dev'],
    category: 'DEVELOPMENT',
    summary: 'Fast, conversion-focused WordPress, Elementor & Next.js websites built for enquiries.',
    href: '/services#website-strategy',
    bgColor: '#D9381E',
    glowColor: '#EA4D33',
    textColor: '#FFFFFF',
    mutedTextColor: 'rgba(255, 255, 255, 0.78)',
  },
  {
    id: 'seo',
    number: '02',
    title: 'SEO',
    displayLines: ['Local', 'SEO'],
    category: 'SEARCH',
    summary: 'Search architecture built to capture high-intent local and national buyers.',
    href: '/services#local-seo',
    bgColor: '#D9922B',
    glowColor: '#E8A543',
    textColor: '#141116',
    mutedTextColor: 'rgba(20, 17, 22, 0.72)',
  },
  {
    id: 'digital-marketing',
    number: '03',
    title: 'Digital Marketing',
    displayLines: ['Digital', 'Marketing'],
    category: 'GROWTH',
    summary: 'Full-funnel digital positioning that turns attention into qualified enquiries.',
    href: '/services',
    bgColor: '#46C48A',
    glowColor: '#60D69F',
    textColor: '#141116',
    mutedTextColor: 'rgba(20, 17, 22, 0.72)',
  },
  {
    id: 'google-business',
    number: '04',
    title: 'Google Business Optimised',
    displayLines: ['Google', 'Business'],
    category: 'GOOGLE MAPS',
    summary: 'Google Business Profile optimisation for Google Maps top-3 visibility & calls.',
    href: '/services#gbp',
    bgColor: '#CF5C78',
    glowColor: '#DF728D',
    textColor: '#141116',
    mutedTextColor: 'rgba(20, 17, 22, 0.74)',
  },
  {
    id: 'google-ads',
    number: '05',
    title: 'Google Ads',
    displayLines: ['Google', 'Ads'],
    category: 'PAID SEARCH',
    summary: 'High-intent search campaigns engineered for immediate calls and ROI.',
    href: '/services',
    bgColor: '#0D47B8',
    glowColor: '#1E5CD4',
    textColor: '#FFFFFF',
    mutedTextColor: 'rgba(255, 255, 255, 0.78)',
  },
  {
    id: 'meta-ads',
    number: '06',
    title: 'Meta Ads',
    displayLines: ['Meta', 'Ads'],
    category: 'SOCIAL ADS',
    summary: 'Targeted Instagram & Facebook campaigns that build demand and capture leads.',
    href: '/services',
    bgColor: '#5E1929',
    glowColor: '#7A2438',
    textColor: '#FFFFFF',
    mutedTextColor: 'rgba(255, 255, 255, 0.78)',
  },
  {
    id: 'ai-automation',
    number: '07',
    title: 'AI Automation',
    displayLines: ['AI', 'Automation'],
    category: 'AI SYSTEMS',
    summary: 'AI search visibility, smart lead routing & automated follow-up workflows.',
    href: '/services#ai-search',
    bgColor: '#23595D',
    glowColor: '#307277',
    textColor: '#FFFFFF',
    mutedTextColor: 'rgba(255, 255, 255, 0.78)',
  },
  {
    id: 'lead-generation',
    number: '08',
    title: 'Lead Generation',
    displayLines: ['Lead', 'Generation'],
    category: 'CONVERSION',
    summary: 'Predictable enquiry funnels combining SEO, landing pages & call tracking.',
    href: '/services',
    bgColor: '#2B4D6F',
    glowColor: '#3B658E',
    textColor: '#FFFFFF',
    mutedTextColor: 'rgba(255, 255, 255, 0.78)',
  },
]
