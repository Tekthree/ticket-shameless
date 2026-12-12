import { getDJBySlug, getDJEvents, getDJs } from '@/lib/db'
import type { DJ, Event } from '@/lib/db'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import DJProfileClient from './DJProfileClient'

export const revalidate = 86400

const dragPerformerSlugs = new Set(['peach', 'maya-mem-saab', 'solana-solstice'])

export async function generateStaticParams() {
  try {
    const djs = await getDJs()
    return djs.map(dj => ({ slug: dj.slug }))
  } catch {
    return []
  }
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const dj = await getDJBySlug(slug).catch(() => null)
  if (!dj) return { title: 'DJ Not Found' }

  const description = dj.seo_description ?? dj.bio?.slice(0, 155) ?? `${dj.name} plays Simply Shameless events in Seattle.`

  const url = `https://www.simplyshameless.com/djs/${slug}`

  const rawImage = dj.profile_image_url ?? 'https://pub-d0e8a25adf7347f4aa8120dcaed15ac1.r2.dev/site/og-default.jpg'
  const imageUrl = rawImage.startsWith('http') ? rawImage : `https://www.simplyshameless.com${rawImage.startsWith('/') ? '' : '/'}${rawImage}`

  return {
    title: dj.name,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: 'Simply Shameless',
      title: `${dj.name} | Simply Shameless`,
      description,
      url,
      images: [{ url: imageUrl, alt: dj.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${dj.name} | Simply Shameless`,
      description,
      images: [{ url: imageUrl, alt: dj.name }],
    },
  }
}

export default async function DJProfilePage({ params }: Props) {
  const { slug } = await params
  const dj = await getDJBySlug(slug).catch(() => null)
  if (!dj) notFound()

  let events: Event[] = []
  try {
    events = await getDJEvents(dj.id)
  } catch {
    // no events or DB issue
  }

  const sameAs = [
    dj.instagram_url,
    dj.soundcloud_url,
    dj.spotify_url,
    dj.youtube_url,
    dj.mixcloud_url,
    dj.website_url,
    dj.beatport_url,
  ].filter(Boolean) as string[]

  const isDragPerformer = dragPerformerSlugs.has(dj.slug)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': isDragPerformer ? 'Person' : 'MusicGroup',
    name: dj.name,
    url: `https://www.simplyshameless.com/djs/${slug}`,
    description: dj.bio ?? undefined,
    ...(dj.profile_image_url ? { image: dj.profile_image_url } : {}),
    ...(!isDragPerformer && dj.location ? { location: { '@type': 'Place', name: dj.location } } : {}),
    ...(!isDragPerformer && dj.genres.length > 0 ? { genre: dj.genres } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <DJProfileClient dj={dj} events={events} />
    </>
  )
}
