import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { siteConfig } from '@/content/site'
import JsonLd from '@/components/seo/JsonLd'
import ContactSection from '@/components/sections/ContactSection'

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return siteConfig.blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = siteConfig.blogPosts.find((p) => p.slug === slug)
  if (!post) return {}

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: ['Bachelor'],
      images: [post.image],
    },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = siteConfig.blogPosts.find((p) => p.slug === slug)
  if (!post) notFound()

  const articleJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.excerpt,
      image: `${siteConfig.brand.url}${post.image}`,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      author: {
        '@type': 'Person',
        name: 'Bachelor',
        url: siteConfig.brand.url,
      },
      publisher: {
        '@type': 'Person',
        name: 'Bachelor',
      },
      mainEntityOfPage: `${siteConfig.brand.url}/blog/${post.slug}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.brand.url },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteConfig.brand.url}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: `${siteConfig.brand.url}/blog/${post.slug}` },
      ],
    },
  ]

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <section className="bg-[#F5E6D9] border-b border-[#E6D9D2] pb-16 pt-36 text-[#3E3A3C]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#716D71] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Blog</span>
          </Link>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[#716D71]">
            {post.category} • {post.readTime}
          </p>
          <h1 className="mt-2 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-xs text-white/65">
            Published: {post.publishedAt} • Updated: {post.updatedAt}
          </p>
        </div>
      </section>

      <article className="bg-[#F9F2E9] py-16">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-[#E6D9D2] bg-[#3E3A3C]">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="space-y-5 rounded-3xl border border-[#E6D9D2] bg-[#F9F2E9] p-8 sm:p-10">
            {post.content.map((para, idx) => (
              <p key={idx} className="text-base leading-relaxed text-[#3E3A3C]/85">
                {para}
              </p>
            ))}
          </div>

          {/* Author Bio */}
          <div className="flex flex-col gap-4 rounded-3xl border border-[#E6D9D2] bg-[#F9F2E9] p-6 sm:flex-row sm:items-center">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#3E3A3C]">
              <Image
                src="/images/founder.jpg"
                alt="Bachelor, freelance full-stack developer"
                fill
                sizes="64px"
                className="object-cover object-top"
              />
            </div>
            <div>
              <h2 className="font-heading text-lg font-bold text-[#3E3A3C]">Written by Bachelor</h2>
              <p className="mt-1 text-sm text-[#3E3A3C]/75">
                {siteConfig.about.bio} {siteConfig.about.secondaryBio}
              </p>
            </div>
          </div>
        </div>
      </article>

      <ContactSection />
    </>
  )
}
