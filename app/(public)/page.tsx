import type { Metadata } from 'next'
import { Hero } from '@/components/home/hero'
import {
  Anomaly,
  InsideTheGate,
  JoinBand,
  KeepingSiteOpen,
  LatestNews,
  PaddleYourWay,
  Sessions,
  TheRapid,
  WhatsOn,
} from '@/components/home/sections'
import { StatusStrip } from '@/components/home/status-strip'
import { BlocksView } from '@/components/site/blocks-view'
import { Container } from '@/components/layout/container'
import { getContentBlock } from '@/lib/queries/content'
import { eventImageUrl } from '@/lib/events/images'
import { coverStyle } from '@/lib/images/focus'
import { getUpcomingEvents } from '@/lib/queries/events'
import { getClubSettings } from '@/lib/queries/settings'
import { getFacilities, getLatestPosts, getSportCards } from '@/lib/site-data'
import { StructuredData } from '@/components/site/structured-data'
import { CLUB_DESCRIPTION, clubStructuredData } from '@/lib/seo/structured-data'

/** Static with 5-minute revalidation — the EA level refreshes on the same cycle. */
export const revalidate = 300

/**
 * The home page is the one page that should not wear the title template: every
 * other page reads "Thing · Telford Canoe Club", but the front door needs to
 * say what the club actually offers, not just repeat its name. Someone
 * searching "kayaking Ironbridge" has to recognise this result as the answer.
 */
const HOME_TITLE = 'Telford Canoe Club | Kayaking and paddleboarding at Jackfield'

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: CLUB_DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    title: HOME_TITLE,
    description: CLUB_DESCRIPTION,
    url: '/',
    type: 'website',
  },
}

export default async function HomePage() {
  const [settings, rawEvents] = await Promise.all([getClubSettings(), getUpcomingEvents(3)])
  const facilities = getFacilities()
  const notice = await getContentBlock('home.notice')
  const sports = getSportCards()
  const posts = getLatestPosts(3)
  const events = rawEvents.map((e) => ({
    slug: e.slug,
    title: e.title,
    category: e.category,
    startsAt: e.starts_at,
    endsAt: e.ends_at,
    location: e.location_name,
    summary: e.summary,
    image: eventImageUrl(e.cover_image_path),
    imageStyle: coverStyle(e.cover_focus_x, e.cover_focus_y, e.cover_zoom),
    kind: e.kind,
  }))

  return (
    <>
      <StructuredData data={clubStructuredData()} />
      <Hero />
      <StatusStrip />
      {notice.length > 0 && (
        <div className="border-b border-stone bg-foam">
          <Container className="py-6">
            <BlocksView body={notice} tone="ink" />
          </Container>
        </div>
      )}
      <Anomaly />
      <InsideTheGate facilities={facilities} settings={settings} />
      <TheRapid />
      <PaddleYourWay sports={sports} />
      <Sessions />
      <WhatsOn events={events} />
      <KeepingSiteOpen />
      <LatestNews posts={posts} />
      <JoinBand settings={settings} />
    </>
  )
}
