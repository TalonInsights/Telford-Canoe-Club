import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
/** Two page renders, each allowed to wait on a sluggish EA. Comfortably clear of the worst case. */
export const maxDuration = 60

/**
 * Keeping the live readings live (Simon, Nov 2026).
 *
 * The pages that carry a river level are cached and, left alone, Next only
 * regenerates a cached page when somebody asks for it. On a quiet club site
 * that means the first visitor after a lull is served the stale copy and their
 * request pays for the refresh — the fresh numbers then appear for the person
 * after them. This job removes that: it refreshes the pages on a timer, so
 * every visitor including the first gets a current reading at full static speed.
 *
 * It also moves the waiting to the right place. The Environment Agency endpoint
 * has been measured at anywhere from 4 to 26 seconds; the page render guards
 * against that with a short timeout and a last-known-good fallback, but the
 * freshest data comes from actually letting the request finish. Here, a cron
 * run is what waits, never a member loading the page.
 */

/** Pages whose whole point is the live reading on them. */
const LIVE_PAGES = ['/', '/venue/river-levels'] as const

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://telfordcanoeclub.co.uk'

/** Generous: the render has its own EA timeout, so this only catches a hang. */
const WARM_TIMEOUT_MS = 20_000

type Warmed = { path: string; status?: number; ms: number; error?: string }

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'unauthorised' }, { status: 401 })
  }

  const warmed: Warmed[] = []

  for (const path of LIVE_PAGES) {
    // Invalidate, then pull the page so THIS request pays for the regeneration.
    // Invalidating on its own would simply hand that cost to whoever visits
    // next, which is the very thing this job exists to prevent.
    revalidatePath(path)

    const startedAt = Date.now()
    try {
      const res = await fetch(`${SITE}${path}`, {
        cache: 'no-store',
        headers: { 'user-agent': 'tcc-cron/refresh-live-data' },
        signal: AbortSignal.timeout(WARM_TIMEOUT_MS),
      })
      warmed.push({ path, status: res.status, ms: Date.now() - startedAt })
    } catch (error) {
      // One slow page must not stop the other being refreshed.
      warmed.push({
        path,
        ms: Date.now() - startedAt,
        error: error instanceof Error ? error.message : 'could not reach the page',
      })
    }
  }

  const failed = warmed.filter((w) => w.error || (w.status ?? 500) >= 400)
  return NextResponse.json(
    { ok: failed.length === 0, warmed },
    // A failed warm is not an emergency: the pages still serve their cached
    // copy and the next run tries again. Report it honestly all the same.
    { status: failed.length === warmed.length ? 502 : 200 }
  )
}
