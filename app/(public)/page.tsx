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

/** Static with 15-minute revalidation — the EA level refreshes on the same cycle. */
export const revalidate = 300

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
