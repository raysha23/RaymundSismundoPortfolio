import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import Icon from './Icon'

interface ImageCarouselProps {
  images: string[]
  title: string
  className?: string
}

export default function ImageCarousel({ images, title, className = '' }: ImageCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{ startX: number; startScroll: number } | null>(null)
  const [active, setActive] = useState(0)
  const [dragging, setDragging] = useState(false)

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current
      if (!track) return
      const next = Math.max(0, Math.min(images.length - 1, index))
      track.scrollTo({ left: next * track.clientWidth, behavior: 'smooth' })
    },
    [images.length],
  )

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const updateActive = () => {
      if (!track.clientWidth) return
      setActive(Math.round(track.scrollLeft / track.clientWidth))
    }

    track.addEventListener('scroll', updateActive, { passive: true })
    return () => track.removeEventListener('scroll', updateActive)
  }, [])

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    const track = trackRef.current
    if (!track) return
    dragRef.current = { startX: event.clientX, startScroll: track.scrollLeft }
    setDragging(true)
    track.setPointerCapture(event.pointerId)
  }

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    const track = trackRef.current
    if (!drag || !track) return
    track.scrollLeft = drag.startScroll - (event.clientX - drag.startX)
  }

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current
    if (!track) return
    dragRef.current = null
    setDragging(false)
    if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId)
    goTo(Math.round(track.scrollLeft / track.clientWidth))
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goTo(active + 1)
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goTo(active - 1)
    }
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${title} screenshots`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={`group/carousel relative h-full w-full select-none overflow-hidden bg-[#0a1120] outline-none ${className}`}
    >
      <div
        ref={trackRef}
        className={`flex h-full w-full overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          dragging ? 'snap-none cursor-grabbing' : 'snap-x snap-mandatory cursor-grab'
        }`}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {images.map((src, index) => (
          <div
            key={src}
            className="relative h-full w-full shrink-0 snap-center overflow-hidden bg-[#0a1120]"
          >
            <img
              src={src}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
            />
            <img
              src={src}
              alt={`${title} — screenshot ${index + 1} of ${images.length}`}
              draggable={false}
              className="relative z-10 h-full w-full object-contain"
            />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <>
          <span className="pointer-events-none absolute left-2 top-2 flex items-center gap-1 rounded-md border border-line bg-ink/85 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-white/80">
            Swipe
            <Icon name="arrowRight" size={11} />
          </span>
          <span className="pointer-events-none absolute right-2 top-2 rounded-md border border-line bg-ink/85 px-2 py-1 text-[10px] font-medium text-white/80">
            {active + 1} / {images.length}
          </span>

          <button
            type="button"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Previous screenshot"
            className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-ink/80 text-white transition-opacity hover:border-accent/60 hover:text-accent disabled:pointer-events-none disabled:opacity-0 sm:opacity-0 sm:group-hover/carousel:opacity-100"
          >
            <Icon name="arrowLeft" size={16} />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            disabled={active === images.length - 1}
            aria-label="Next screenshot"
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-ink/80 text-white transition-opacity hover:border-accent/60 hover:text-accent disabled:pointer-events-none disabled:opacity-0 sm:opacity-0 sm:group-hover/carousel:opacity-100"
          >
            <Icon name="arrowRight" size={16} />
          </button>

          <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-line bg-ink/80 px-2.5 py-1.5 backdrop-blur">
            {images.map((src, index) => (
              <button
                key={src}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Show screenshot ${index + 1}`}
                aria-current={active === index}
                className={`h-1.5 rounded-full transition-all ${
                  active === index ? 'w-5 bg-accent' : 'w-1.5 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
