import { describe, expect, it } from 'vitest'

import { CENTRE_FOCUS, DEFAULT_COVER_FOCUS, clampZoom, coverStyle, toFraming } from './focus'

describe('toFraming', () => {
  it('is null until the photo has actually been framed', () => {
    expect(toFraming(null, null)).toBeNull()
    expect(toFraming(undefined, undefined, null)).toBeNull()
  })

  it('treats a half-set point as unset, never as a half-chosen crop', () => {
    expect(toFraming(40, null)).toBeNull()
    expect(toFraming(null, 40)).toBeNull()
  })

  it('counts a zoom on its own as framing, centred', () => {
    expect(toFraming(null, null, 2)).toEqual({ x: 50, y: 50, zoom: 2 })
  })

  it('clamps the point so a bad value cannot push the photo out of the box', () => {
    expect(toFraming(-20, 150, 1)).toEqual({ x: 0, y: 100, zoom: 1 })
    expect(toFraming(12.4, 87.6, 1)).toEqual({ x: 12, y: 88, zoom: 1 })
  })
})

describe('clampZoom', () => {
  it('never zooms out past the natural fit, nor past the quality limit', () => {
    expect(clampZoom(0.2)).toBe(1)
    expect(clampZoom(99)).toBe(3)
    expect(clampZoom(null)).toBe(1)
    expect(clampZoom(1.567)).toBe(1.57)
  })
})

describe('coverStyle', () => {
  it('keeps the top by default, which is what stops heads being cropped', () => {
    expect(coverStyle(null, null)).toEqual({ objectPosition: DEFAULT_COVER_FOCUS })
    expect(DEFAULT_COVER_FOCUS).toBe('50% 0%')
  })

  it('uses the chosen point, with no transform while unzoomed', () => {
    expect(coverStyle(30, 70, 1)).toEqual({ objectPosition: '30% 70%' })
  })

  it('zooms about the chosen point, so pinching in keeps it in frame', () => {
    expect(coverStyle(30, 70, 2)).toEqual({
      objectPosition: '30% 70%',
      transform: 'scale(2)',
      transformOrigin: '30% 70%',
    })
  })

  it('honours a caller-supplied fallback', () => {
    expect(coverStyle(null, null, null, CENTRE_FOCUS)).toEqual({ objectPosition: CENTRE_FOCUS })
  })
})
