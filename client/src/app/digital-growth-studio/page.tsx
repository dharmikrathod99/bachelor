import type { Metadata } from 'next'
import DigitalGrowthStudioClient from '@/components/studio/DigitalGrowthStudioClient'

export const metadata: Metadata = {
  title: 'Fit Studio — Digital Growth Studio',
  description:
    'Interactive single-screen Digital Growth Studio by Ranu Patel Web Expert. Choose your growth specialist mascot.',
  alternates: {
    canonical: '/digital-growth-studio',
  },
}

export default function DigitalGrowthStudioPage() {
  return <DigitalGrowthStudioClient />
}
