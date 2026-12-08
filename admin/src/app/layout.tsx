import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RP Web Expert — Private Admin Panel',
  description: 'Private dashboard for chatbot lead summaries, enquiries, and live Google page rankings.',
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
