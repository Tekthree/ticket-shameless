import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'

export const dynamic = 'force-dynamic'
// Next 14 caches fetch POSTs by default, which would collapse repeat clicks
// into one database write.
export const fetchCache = 'force-no-store'

const eventPath = '/events/the-breakfast-club-new-years-day-2027-2027-01-01'

// Artist share link: count the click (slug + time only), then forward to the
// event page tagged with the artist so PostHog can attribute the visit.
export async function GET(request: NextRequest, { params }: { params: { slug: string } }) {
  const slug = params.slug
  if (!/^[a-z0-9-]{1,80}$/.test(slug)) return new NextResponse('Not found', { status: 404 })

  if (request.cookies.get('shameless_optout')?.value !== '1') {
    try {
      await sql`INSERT INTO artist_link_clicks (slug) VALUES (${slug})`
    } catch (error) {
      console.error('artist link click not recorded', error)
    }
  }

  const target = new URL(eventPath, request.url)
  target.search = new URLSearchParams({
    utm_source: 'artist',
    utm_medium: 'social',
    utm_campaign: 'breakfast_club_2027',
    utm_content: slug,
  }).toString()
  return NextResponse.redirect(target, 307)
}
