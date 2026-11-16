import { describe, expect, it } from 'vitest'

import {
  CENTRE_FOCUS,
  DEFAULT_COVER_FOCUS,
  focusPosition,
  toFocalPoint,
} from './focus'

describe('toFocalPoint', () => {
  it('is null until a point has actually been chosen', () => {
    expect(toFocalPoint(null, null)).toBeNull()
    expect(toFocalPoint(undefined, undefined)).toBeNull()
  })

  it('treats a half-set pair as unset, never as a half-chosen crop', () => {
    expect(toFocalPoint(40, null)).toBeNull()
    expect(toFocalPoint(null, 40)).toBeNull()
  })

  it('clamps to the 0-100 range so a bad value cannot push the photo off the box', () => {
    expect(toFocalPoint(-20, 150)).toEqual({ x: 0, y: 100 })
    expect(toFocalPoint(12.4, 87.6)).toEqual({ x: 12, y: 88 })
  })
})

describe('focusPosition', () => {
  it('keeps the top by default, which is what stops heads being cropped', () => {
    expect(focusPosition(null, null)).toBe(DEFAULT_COVER_FOCUS)
    expect(DEFAULT_COVER_FOCUS).toBe('50% 0%')
  })

  it('uses the chosen point once set', () => {
    expect(focusPosition(30, 70)).toBe('30% 70%')
  })

  it('honours a caller-supplied fallback', () => {
    expect(focusPosition(null, null, CENTRE_FOCUS)).toBe('50% 50%')
  })
})
