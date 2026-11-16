/**
 * Where a photo should be anchored when it is cropped to fit a box.
 *
 * One stored point serves every shape. A cover appears in a 3:2 card and in a
 * wide page hero; both use `object-fit: cover`, so the same object-position
 * re-crops correctly in each rather than needing a crop per shape.
 *
 * Client-safe: no server imports, because the admin picker uses it too.
 */

/** Used when nobody has chosen a point: keep the top, so heads survive a 3:2 crop. */
export const DEFAULT_COVER_FOCUS = '50% 0%'

/** Dead centre — the browser default, and what "no opinion" looks like for square-ish art. */
export const CENTRE_FOCUS = '50% 50%'

export type FocalPoint = { x: number; y: number }

function clampPercent(n: number): number {
  if (!Number.isFinite(n)) return 50
  return Math.min(100, Math.max(0, Math.round(n)))
}

/** Normalise a stored pair into a point, or null when it has never been set. */
export function toFocalPoint(
  x: number | null | undefined,
  y: number | null | undefined
): FocalPoint | null {
  if (typeof x !== 'number' || typeof y !== 'number') return null
  return { x: clampPercent(x), y: clampPercent(y) }
}

/**
 * The CSS object-position value for a photo. Falls back to the default crop
 * when the uploader has not chosen a point, so existing photos are unchanged.
 */
export function focusPosition(
  x: number | null | undefined,
  y: number | null | undefined,
  fallback: string = DEFAULT_COVER_FOCUS
): string {
  const point = toFocalPoint(x, y)
  return point ? `${point.x}% ${point.y}%` : fallback
}
