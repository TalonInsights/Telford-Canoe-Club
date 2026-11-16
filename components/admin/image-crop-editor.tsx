'use client'

import { useCallback, useRef, useState } from 'react'
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  DEFAULT_COVER_FOCUS,
  MAX_ZOOM,
  clampZoom,
  coverStyle,
  type Framing,
} from '@/lib/images/focus'
import { cn } from '@/lib/utils'

/**
 * Cropping a photo the way a phone does it.
 *
 * The frame stays still and the photo moves behind it: drag to slide it about,
 * zoom to pinch in. What you see inside the frame is precisely what members
 * will see, because the frame renders with the very same function the site
 * uses — there is no second code path that could disagree with it.
 *
 * Nothing is done to the uploaded file. Only the framing is saved, so the
 * original survives untouched and the crop can be redone later as often as
 * you like without any loss of quality.
 */

export type PreviewShape = { label: string; className: string }

/** The shapes a cover actually appears in: the card, and the top of its page. */
export const COVER_SHAPES: PreviewShape[] = [
  { label: 'Card', className: 'aspect-[3/2]' },
  { label: 'Top of the event page', className: 'aspect-[16/5]' },
]

const DEFAULT_FRAMING: Framing = { x: 50, y: 0, zoom: 1 }

export function ImageCropEditor({
  src,
  value,
  onChange,
  shape = COVER_SHAPES[0],
  previews = COVER_SHAPES.slice(1),
  fallback = DEFAULT_COVER_FOCUS,
  className,
}: {
  src: string
  value: Framing | null
  onChange: (value: Framing | null) => void
  /** The shape you crop in — the one the photo is seen in most. */
  shape?: PreviewShape
  /** Other shapes shown small, so the same crop can be checked in each. */
  previews?: PreviewShape[]
  fallback?: string
  className?: string
}) {
  const frameRef = useRef<HTMLDivElement | null>(null)
  const drag = useRef<{ pointerId: number; startX: number; startY: number; from: Framing } | null>(
    null
  )
  const [grabbing, setGrabbing] = useState(false)

  // What the editor is actually manipulating. Until something is set this is
  // the site default, so the first drag continues from what is on screen
  // rather than jumping somewhere else.
  const framing: Framing = value ?? DEFAULT_FRAMING

  const commit = useCallback(
    (next: Framing) => {
      onChange({
        x: Math.min(100, Math.max(0, Math.round(next.x))),
        y: Math.min(100, Math.max(0, Math.round(next.y))),
        zoom: clampZoom(next.zoom),
      })
    },
    [onChange]
  )

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    drag.current = { pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, from: framing }
    e.currentTarget.setPointerCapture(e.pointerId)
    setGrabbing(true)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    const frame = frameRef.current
    if (!d || !frame || d.pointerId !== e.pointerId) return
    const rect = frame.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    // Dragging right should slide the photo right, which means showing more of
    // its left-hand side — so the point moves the opposite way to the finger.
    // Dividing by the zoom keeps the movement feeling the same once pinched in.
    const dx = ((e.clientX - d.startX) / rect.width) * 100
    const dy = ((e.clientY - d.startY) / rect.height) * 100
    commit({
      x: d.from.x - dx / d.from.zoom,
      y: d.from.y - dy / d.from.zoom,
      zoom: d.from.zoom,
    })
  }

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (drag.current?.pointerId === e.pointerId) {
      e.currentTarget.releasePointerCapture(e.pointerId)
      drag.current = null
    }
    setGrabbing(false)
  }

  const setZoom = (zoom: number) => commit({ ...framing, zoom })

  const style = coverStyle(value?.x, value?.y, value?.zoom, fallback)

  return (
    <div className={cn('grid gap-4', className)}>
      <div>
        <p className="text-sm font-medium">Position the photo</p>
        <p className="mt-0.5 text-micro text-ink-muted">
          Drag the photo to move it, and zoom to crop in closer. The frame is exactly what members
          see. Your original photo is kept, so you can change this whenever you like.
        </p>
      </div>

      <div
        ref={frameRef}
        role="application"
        aria-label="Drag to position the photo inside the frame"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={cn(
          'relative touch-none overflow-hidden rounded-lg border border-stone select-none',
          shape.className,
          grabbing ? 'cursor-grabbing' : 'cursor-grab'
        )}
      >
        {/* Plain img: the admin preview should never wait on the optimiser. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          draggable={false}
          style={style}
          className="absolute inset-0 size-full object-cover select-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Zoom out"
          disabled={framing.zoom <= 1}
          onClick={() => setZoom(framing.zoom - 0.1)}
        >
          <ZoomOut aria-hidden="true" />
        </Button>
        <input
          type="range"
          min={1}
          max={MAX_ZOOM}
          step={0.01}
          value={framing.zoom}
          aria-label="Zoom"
          onChange={(e) => setZoom(Number(e.target.value))}
          className="h-1.5 min-w-40 flex-1 cursor-pointer appearance-none rounded-full bg-stone accent-[var(--tcc-river)]"
        />
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Zoom in"
          disabled={framing.zoom >= MAX_ZOOM}
          onClick={() => setZoom(framing.zoom + 0.1)}
        >
          <ZoomIn aria-hidden="true" />
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => onChange(null)}>
          <RotateCcw aria-hidden="true" /> Reset
        </Button>
      </div>

      {previews.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {previews.map((preview) => (
            <div key={preview.label}>
              <p className="text-micro font-medium text-ink-muted">{preview.label}</p>
              <div
                className={cn(
                  'relative mt-1 overflow-hidden rounded-lg border border-stone',
                  preview.className
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt=""
                  style={style}
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
