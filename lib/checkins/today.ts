/**
 * Which of the posted sessions count as "on site today".
 *
 * Today means today at Jackfield, not today wherever the server happens to be
 * running, so the day ends at midnight in Europe/London — the same timezone
 * every date on the site is rendered in (lib/format.ts).
 *
 * A session counts as today when it starts by the end of today and has not
 * already finished, which means one running right now is included rather than
 * treated as past. That is the question a member is actually asking: is anyone
 * down there, or going down, before the day is out.
 *
 * Deliberately pure and client-safe: it takes the list it is given, so the
 * "today" view costs no extra database round trip on top of the week's.
 */

/** Only the two fields the filter needs, so this never has to import a server type. */
type Session = { startsAt: string; endsAt: string }

/**
 * Midnight tonight, London.
 *
 * Shifting by the offset is accurate except across the two nights a year the
 * clocks change, where the boundary can land an hour out. The clocks move at
 * 1am, so the only cost is a session posted in that hour being counted as the
 * wrong side of midnight, which is not worth a date library.
 */
export function endOfTodayInLondon(now: Date = new Date()): Date {
  const londonNow = new Date(now.toLocaleString('en-US', { timeZone: 'Europe/London' }))
  const offset = londonNow.getTime() - now.getTime()
  const endOfDay = new Date(londonNow)
  endOfDay.setHours(23, 59, 59, 999)
  return new Date(endOfDay.getTime() - offset)
}

/** Does this session put somebody on site at some point today? */
export function isOnSiteToday(session: Session, now: Date = new Date()): boolean {
  const starts = Date.parse(session.startsAt)
  const ends = Date.parse(session.endsAt)
  if (Number.isNaN(starts) || Number.isNaN(ends)) return false
  return starts <= endOfTodayInLondon(now).getTime() && ends > now.getTime()
}

/** The subset of a week's sessions that are happening today, order preserved. */
export function onSiteToday<T extends Session>(sessions: T[], now: Date = new Date()): T[] {
  return sessions.filter((session) => isOnSiteToday(session, now))
}
