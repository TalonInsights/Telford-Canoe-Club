import { describe, expect, it } from 'vitest'

import { isOnSiteToday, onSiteToday } from './today'

/** A fixed afternoon so the tests do not drift with the real clock. */
const NOW = new Date('2026-07-15T14:00:00Z')

const session = (startsAt: string, endsAt: string) => ({ startsAt, endsAt })

describe('isOnSiteToday', () => {
  it('counts a session still to come this evening', () => {
    expect(isOnSiteToday(session('2026-07-15T17:30:00Z', '2026-07-15T20:00:00Z'), NOW)).toBe(true)
  })

  it('counts one happening right now, rather than calling it past', () => {
    expect(isOnSiteToday(session('2026-07-15T13:00:00Z', '2026-07-15T16:00:00Z'), NOW)).toBe(true)
  })

  it('drops one that has already finished', () => {
    expect(isOnSiteToday(session('2026-07-15T08:00:00Z', '2026-07-15T11:00:00Z'), NOW)).toBe(false)
  })

  it('drops tomorrow, even though it is within the week', () => {
    expect(isOnSiteToday(session('2026-07-16T17:30:00Z', '2026-07-16T20:00:00Z'), NOW)).toBe(false)
  })

  it('ignores a malformed date instead of throwing', () => {
    expect(isOnSiteToday(session('not a date', 'also not'), NOW)).toBe(false)
  })

  it('uses the London day, not UTC: 11pm BST is still today', () => {
    // 22:30Z is 23:30 British Summer Time, so it belongs to the 15th locally.
    expect(isOnSiteToday(session('2026-07-15T22:30:00Z', '2026-07-15T23:30:00Z'), NOW)).toBe(true)
    // 23:30Z is 00:30 on the 16th locally, so it does not.
    expect(isOnSiteToday(session('2026-07-15T23:30:00Z', '2026-07-16T01:00:00Z'), NOW)).toBe(false)
  })
})

describe('onSiteToday', () => {
  it('keeps only today and preserves the order it was given', () => {
    const week = [
      session('2026-07-15T13:00:00Z', '2026-07-15T16:00:00Z'), // now
      session('2026-07-16T17:00:00Z', '2026-07-16T19:00:00Z'), // tomorrow
      session('2026-07-15T18:00:00Z', '2026-07-15T20:00:00Z'), // later today
    ]
    expect(onSiteToday(week, NOW)).toEqual([week[0], week[2]])
  })

  it('is empty when nobody is down today', () => {
    expect(onSiteToday([session('2026-07-18T10:00:00Z', '2026-07-18T12:00:00Z')], NOW)).toEqual([])
  })
})
