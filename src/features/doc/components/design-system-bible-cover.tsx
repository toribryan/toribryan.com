"use client"

import { useEffect, useRef } from "react"

import { cn } from "@/lib/utils"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import { ScaledStage } from "@/features/portfolio/components/components/scaled-stage"

import { PIECE_CLASS, PIECES } from "./design-system-bible-pieces"
import REST from "./design-system-bible-rest.json"
import { useCoverSteps } from "./use-cover-steps"

/** Rest, then playing. The recording loops itself, so the steps never repeat. */
const STEP_AT = [0, 120]
const HOLD = 2 ** 30

const at = (x: number, y: number, turn: number) =>
  `translate(${x}px, ${y}px) rotate(${turn}deg)`
const restAt = (n: number) => at(REST[n][0], REST[n][1], REST[n][2])

/**
 * The Design System Bible as a heap of what it covers. Played, something
 * unseen shoves the pile across and back, the floor gives way and the pieces
 * drop in again as they were. The motion is a recording, made by
 * `scripts/record-bible-pile.mjs` and loaded the first time it plays.
 */
export function DesignSystemBibleCover({ loop = false }: { loop?: boolean }) {
  const frame = useRef<HTMLDivElement>(null)
  const step = useCoverSteps(frame, STEP_AT, { loop, hold: HOLD })
  const reduceMotion = usePrefersReducedMotion()
  const playing = step === 1 && !reduceMotion

  useEffect(() => {
    if (!playing || !frame.current) return
    const pieces = [
      ...frame.current.querySelectorAll<HTMLElement>("[data-piece]"),
    ]
    let stopped = false
    let running: Animation[] = []

    import("./design-system-bible-recording.json").then(
      ({ default: { duration, frames, tracks } }) => {
        if (stopped) return
        running = pieces.map((piece, n) => {
          const keyframes: Keyframe[] = []
          for (let k = 0; k < tracks[n].length; k += 4) {
            const [when, x, y, turn] = tracks[n].slice(k, k + 4)
            keyframes.push({
              offset: when / (frames - 1),
              transform: at(x, y, turn),
            })
          }
          return piece.animate(keyframes, { duration, iterations: Infinity })
        })
      },
      // Offline or blocked, the pile just stays put.
      () => {}
    )

    return () => {
      stopped = true
      // Read every pose before cancelling, then ease the pieces home.
      const from = running.map((_, n) => getComputedStyle(pieces[n]).transform)
      running.forEach((animation, n) => {
        animation.cancel()
        pieces[n].animate([{ transform: from[n] }, { transform: restAt(n) }], {
          duration: 500,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        })
      })
    }
  }, [playing])

  return (
    <div
      ref={frame}
      className="absolute inset-0 overflow-hidden bg-cover-plate"
    >
      <ScaledStage width={1200}>
        <div
          className="font-sans text-[32px] leading-none font-medium"
          aria-hidden
        >
          {PIECES.map(({ width, className, content }, n) => (
            <div
              key={n}
              data-piece
              className={cn(PIECE_CLASS, className)}
              style={{ width, transform: restAt(n) }}
            >
              {content}
            </div>
          ))}
        </div>
      </ScaledStage>
    </div>
  )
}
