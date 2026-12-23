import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, CheckCircle2, ExternalLink } from 'lucide-react'
import { siteConfig } from '@/content/site'
import JsonLd from '@/components/seo/JsonLd'
import ContactSection from '@/components/sections/ContactSection'

interface ProjectCaseStudyProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return siteConfig.projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: ProjectCaseStudyProps): Promise<Metadata> {
  const { slug } = await params
  const project = siteConfig.projects.find((p) => p.slug === slug)
  if (!project) return {}

  return {
    title: `${project.title} — Case Study`,
    description: `${project.problem} ${project.solution}`,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} | Bachelor`,
      description: project.solution,
      url: `/projects/${project.slug}`,
      images: [project.image],
    },
  }
}

export default async function ProjectCaseStudyPage({ params }: ProjectCaseStudyProps) {
  const { slug } = await params
  const project = siteConfig.projects.find((p) => p.slug === slug)
  if (!project) notFound()

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.brand.url },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: `${siteConfig.brand.url}/projects` },
      { '@type': 'ListItem', position: 3, name: project.title, item: `${siteConfig.brand.url}/projects/${project.slug}` },
    ],
  }

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <section className="bg-[#F5E6D9] border-b border-[#E6D9D2] pb-16 pt-36 text-[#3E3A3C]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#716D71] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Projects</span>
          </Link>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[#716D71]">
            {project.type}
          </p>
          <h1 className="mt-2 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            {project.title}
          </h1>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/15 bg-[#F9F2E9]/[0.05] px-3.5 py-1 text-xs font-semibold text-white"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F9F2E9] py-20">
        <div className="mx-auto max-w-5xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-[#E6D9D2] bg-[#F9F2E9] shadow-sm">
            <div className="relative aspect-[16/9] w-full bg-[#3E3A3C]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E6D9D2] bg-[#F9F2E9] p-6">
              <h2 className="font-heading text-lg font-bold text-[#3E3A3C]">Problem</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#3E3A3C]/75">{project.problem}</p>
            </div>
            <div className="rounded-2xl border border-[#E6D9D2] bg-[#F9F2E9] p-6">
              <h2 className="font-heading text-lg font-bold text-[#3E3A3C]">Solution</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#3E3A3C]/75">{project.solution}</p>
            </div>
            <div className="rounded-2xl border border-[#3E3A3C]/30 bg-[#F9F2E9] p-6">
              <h2 className="font-heading text-lg font-bold text-[#3E3A3C]">Result</h2>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-[#3E3A3C]">{project.result}</p>
            </div>
          </div>

          <div className="rounded-3xl border border-[#E6D9D2] bg-[#F9F2E9] p-8">
            <h2 className="font-heading text-2xl font-bold text-[#3E3A3C]">Key Highlights</h2>
            <ul className="mt-4 space-y-3">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#3E3A3C]/80">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3E3A3C]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#3E3A3C] px-6 py-3 text-sm font-bold text-white hover:bg-[#2558DB]"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E6D9D2] px-6 py-3 text-sm font-bold text-[#3E3A3C] hover:bg-[#3E3A3C] hover:text-white"
              >
                <span>GitHub</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
