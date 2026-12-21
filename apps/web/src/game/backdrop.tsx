import { type CSSProperties, memo, useLayoutEffect, useRef, useState } from 'react'

/**
 * The room behind the table: a projector floor spreading from the stage's foot with no edge. It
 * measures the stage, so it follows every width; `stage` selects it where the table is not the
 * game's.
 */
export const HoloBackdrop = memo(function HoloBackdrop({ stage = '.stage' }: { stage?: string }) {
  const own = useRef<HTMLDivElement>(null)
  // Where the stage's foot meets the table: the floor's horizon.
  const [foot, setFoot] = useState<number | null>(null)

  useLayoutEffect(() => {
    const root = own.current?.parentElement
    // Without layout (tests) there is nothing to measure.
    if (!root || typeof ResizeObserver === 'undefined') return
    const measure = () => {
      const box = root.querySelector(stage)?.getBoundingClientRect()
      setFoot(box?.height ? Math.round(box.bottom) : null)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    const measured = root.querySelector(stage)
    if (measured) observer.observe(measured)
    return () => observer.disconnect()
  }, [stage])

  return (
    <div className="holo-backdrop" ref={own} aria-hidden="true">
      {foot === null ? null : (
        <>
          <div className="holo-floor" style={{ top: foot } as CSSProperties}>
            <div className="holo-grid" />
          </div>
          <div className="holo-horizon" style={{ top: foot - 1 } as CSSProperties} />
        </>
      )}
    </div>
  )
})
