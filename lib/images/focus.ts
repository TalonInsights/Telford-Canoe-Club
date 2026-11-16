import type { CSSProperties } from 'react'

/**
 * How a photo is framed when it has to fill a box.
 *
 * The uploaded file is never altered — we keep the original and store only how
 * to frame it, so a photo can be re-cropped later, as many times as you like,
 * without any loss and without re-uploading.
 *
 * Two numbers do the work, exactly like cropping on a phone:
 *   - a point (x, y) you drag to, which is what stays in the middle of frame
 *   - a zoom, which is how far you have pinched in
 *
 * The same pair is applied in every shape the photo appears in — a 3:2 card and
 * a wide page top — so one crop serves them all rather than needing one each.
 *
 * Client-safe: no server imports, because the admin editor uses it too.
 */

/** Used when nobody has framed the photo: keep the top, so heads survive a 3:2 crop. */
export const DEFAULT_COVER_FOCUS = '50% 0%'

/** Dead centre — the browser default, right for art that is already composed. */
export const CENTRE_FOCUS = '50% 50%'

/** Pinching in further than this turns any club photo to mush. */
export const MAX_ZOOM = 3

export type Framing = { x: number; y: number; zoom: number }

function clampPercent(n: number): number {
  if (!Number.isFinite(n)) return 50
  return Math.min(100, Math.max(0, Math.round(n)))
}

export function clampZoom(n: number | null | undefined): number {
  if (typeof n !== 'number' || !Number.isFinite(n)) return 1
  return Math.min(MAX_ZOOM, Math.max(1, Math.round(n * 100) / 100))
}

/** Normalise stored values into a framing, or null when nothing has been set. */
export function toFraming(
  x: number | null | undefined,
  y: number | null | undefined,
  zoom?: number | null
): Framing | null {
  const zoomed = clampZoom(zoom)
  if (typeof x !== 'number' || typeof y !== 'number') {
    // A zoom with no point still means somebody framed it; centre the point.
    return zoomed > 1 ? { x: 50, y: 50, zoom: zoomed } : null
  }
  return { x: clampPercent(x), y: clampPercent(y), zoom: zoomed }
}

/**
 * The CSS that frames a cover. Zoom scales about the chosen point rather than
 * the middle of the box, so pinching in keeps whatever you aimed at in frame
 * instead of drifting away from it.
 *
 * The editor renders with this exact function, which is what makes the preview
 * truthful: there is no second code path that could disagree with the site.
 */
export function coverStyle(
  x: number | null | undefined,
  y: number | null | undefined,
  zoom?: number | null,
  fallback: string = DEFAULT_COVER_FOCUS
): CSSProperties {
  const framing = toFraming(x, y, zoom)
  if (!framing) return { objectPosition: fallback }

  const position = `${framing.x}% ${framing.y}%`
  if (framing.zoom <= 1) return { objectPosition: position }
  return {
    objectPosition: position,
    transform: `scale(${framing.zoom})`,
    transformOrigin: position,
  }
}
