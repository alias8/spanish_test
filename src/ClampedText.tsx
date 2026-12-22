import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

const HOVER_DELAY_MS = 500

// A paragraph cut off with "…" after a few lines (set by the CSS class it's given). Hovering a cut-off
// one for half a second shows the full text in a box laid over the same spot, on top of everything else. The overlay
// is portalled to <body> so the verb boxes' own scrolling can't clip it.
export default function ClampedText({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const [rect, setRect] = useState<DOMRect | null>(null)
  const [top, setTop] = useState(0)
  const timer = useRef<number | undefined>(undefined)

  // only reveal after the pointer has rested on the paragraph for half a second, so passing over doesn't flash it
  function startTimer() {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(show, HOVER_DELAY_MS)
  }

  function cancelTimer() {
    window.clearTimeout(timer.current)
  }

  useEffect(() => cancelTimer, [])

  function show() {
    const el = ref.current
    if (!el || el.scrollHeight <= el.clientHeight + 1) return // not cut off, nothing more to show
    setRect(el.getBoundingClientRect())
  }

  // keep the overlay on screen: if the full text runs past the bottom, slide it up
  useLayoutEffect(() => {
    if (!rect || !overlayRef.current) return
    const height = overlayRef.current.offsetHeight
    setTop(Math.max(8, Math.min(rect.top - 8, window.innerHeight - height - 8)))
  }, [rect])

  // the overlay sits at a fixed position, so drop it if anything scrolls underneath
  useLayoutEffect(() => {
    if (!rect) return
    const hide = () => setRect(null)
    window.addEventListener('scroll', hide, true)
    return () => window.removeEventListener('scroll', hide, true)
  }, [rect])

  return (
    <>
      <p ref={ref} className={`${className} clamped`} onMouseEnter={startTimer} onMouseLeave={cancelTimer}>{children}</p>
      {rect && createPortal(
        // once open it covers the paragraph, so leaving the overlay (not the paragraph) closes it
        <div
          ref={overlayRef}
          className={`${className} clamped-overlay`}
          style={{ left: rect.left - 12, top, width: rect.width + 24 }}
          onMouseLeave={() => setRect(null)}
        >
          {children}
        </div>,
        document.body,
      )}
    </>
  )
}
