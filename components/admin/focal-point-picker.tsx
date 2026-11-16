'use client'

import { useCallback, useRef } from 'react'
import { Crosshair, RotateCcw } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  CENTRE_FOCUS,
  DEFAULT_COVER_FOCUS,
  focusPosition,
  type FocalPoint,
} from '@/lib/images/focus'
import { cn } from '@/lib/utils'

/**
 * Choosing how a photo is framed, without anybody needing to crop a file first.
 *
 * The whole photo is shown at its natural shape and you drag a marker onto the
 * part that matters — a face, the paddler, the wave. Beside it sit live
 * previews in the real shapes the photo will appear in, so what you set is
 * exactly what members see. One point drives every shape, so a photo never
 * needs cropping twice.
 *
 * `value` is null until a point is chosen, which keeps the site's default crop.
 */

export type PreviewShape = { label: string; className: string }

/** The two shapes a cover actually appears in: the card, and the page hero. */
export const COVER_SHAPES: PreviewShape[] = [
  { label: 'Card', className: 'aspect-[3/2]' },
  { label: 'Page top', className: 'aspect-[16/5]' },
]

export function FocalPointPicker({
  src,
  value,
  onChange,
  shapes = COVER_SHAPES,
  fallback = DEFAULT_COVER_FOCUS,
  className,
}: {
  src: string
  value: FocalPoint | null
  onChange: (value: FocalPoint | null) => void
  shapes?: PreviewShape[]
  /** Position used while no point is chosen. */
  fallback?: string
  className?: string
}) {
  const boxRef = useRef<HTMLDivElement | null>(null)
  const dragging = useRef(false)

  const setFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const box = boxRef.current
      if (!box) return
      const rect = box.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      const x = Math.min(100, Math.max(0, Math.round(((clientX - rect.left) / rect.width) * 100)))
      const y = Math.min(100, Math.max(0, Math.round(((clientY - rect.top) / rect.height) * 100)))
      onChange({ x, y })
    },
    [onChange]
  )

  const position = focusPosition(value?.x, value?.y, fallback)
  // Where to draw the marker while nothing is chosen: on the fallback itself,
  // so the handle never sits somewhere the crop is not actually using.
  const markerX = value ? value.x : Number.parseInt(fallback, 10) || 50
  const markerY = value ? value.y : Number.parseInt(fallback.split(' ')[1] ?? '0', 10) || 0

  return (
    <div className={cn('grid gap-4', className)}>
      <div>
        <p className="text-sm font-medium">Choose what stays in frame</p>
        <p className="mt-0.5 text-micro text-ink-muted">
          Drag the marker onto the part that matters. The previews show exactly how it will be
          cropped on the site.
        </p>
      </div>

      <div
        ref={boxRef}
        role="application"
        aria-label="Drag to set the focal point of the photo"
        className="relative cursor-crosshair touch-none overflow-hidden rounded-lg border border-stone select-none"
        onPointerDown={(e) => {
          dragging.current = true
          e.currentTarget.setPointerCapture(e.pointerId)
          setFromPointer(e.clientX, e.clientY)
        }}
        onPointerMove={(e) => {
          if (dragging.current) setFromPointer(e.clientX, e.clientY)
        }}
        onPointerUp={(e) => {
          dragging.current = false
          e.currentTarget.releasePointerCapture(e.pointerId)
        }}
        onPointerCancel={() => {
          dragging.current = false
        }}
      >
        {/* The whole photo, natural shape — plain img so the admin preview never
            waits on the image optimiser. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" draggable={false} className="block h-auto w-full select-none" />
        <span
          aria-hidden="true"
          style={{ left: `${markerX}%`, top: `${markerY}%` }}
          className={cn(
            'pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-river/80 shadow-[0_0_0_2px_rgba(0,0,0,0.35)]',
            'flex size-7 items-center justify-center text-white'
          )}
        >
          <Crosshair className="size-4" />
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {shapes.map((shape) => (
          <div key={shape.label}>
            <p className="text-micro font-medium text-ink-muted">{shape.label}</p>
            <div
              className={cn(
                'relative mt-1 overflow-hidden rounded-lg border border-stone',
                shape.className
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                style={{ objectPosition: position }}
                className="absolute inset-0 size-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => onChange(null)}>
          <RotateCcw aria-hidden="true" /> Use the default
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => onChange({ x: 50, y: 50 })}
        >
          Centre
        </Button>
        <span className="text-micro text-ink-muted">
          {value ? `Focus ${value.x}% / ${value.y}%` : `Default (${fallback === CENTRE_FOCUS ? 'centre' : 'keeps the top'})`}
        </span>
      </div>
    </div>
  )
}
