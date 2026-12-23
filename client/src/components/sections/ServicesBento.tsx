import Link from 'next/link'
import BuntoRingSection from '@/components/sections/BuntoRingSection'
import { siteConfig } from '@/content/site'

export default function ServicesBento() {
  return (
    <>
      <BuntoRingSection />
      {/* SEO crawlable fallback links */}
      <ul className="sr-only">
        {siteConfig.services.map((service) => (
          <li key={service.id}>
            <Link href={`/services/${service.slug}`}>{service.title}</Link>: {service.shortDescription}
          </li>
        ))}
      </ul>
    </>
  )
}
