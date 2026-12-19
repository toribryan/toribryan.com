"use client"

import { useRef } from "react"

import { cn } from "@/lib/utils"

import { useCoverSteps } from "./use-cover-steps"

/** Rest, folded to one dot, burst into the ring, the star, spokes and a turn. */
const STEP_AT = [0, 450, 1150, 1750, 2600]

const W = 1200
const H = 630
const CX = 850
const CY = 315
const SCALE = 2.1

/*
 * The book's loading constellation, as drawn on designsystembible.com: twelve
 * dots on a slightly uneven ring, sized like graph nodes, a star threaded
 * through them and spokes back to the hub.
 */
const N = 12
const R = 96
const DOT = 5.2
const JR = [
  0, 0.08, -0.06, 0.1, -0.04, 0.06, -0.09, 0.03, 0.07, -0.07, 0.05, -0.03,
]
const JA = [0, 3, -4, 2, -3, 4, -2, 3, -4, 2, 4, -3]
const SIZE = [0.8, 0.55, 0.7, 0.5, 0.65, 0.55]

const RING = Array.from({ length: N }, (_, i) => {
  const a = ((-90 + (360 / N) * i + JA[i]) * Math.PI) / 180
  const r = R * (1 + JR[i])
  return { x: Math.cos(a) * r, y: Math.sin(a) * r, r: DOT * SIZE[i % 6] }
})

/** The star visits every dot by stepping five at a time. */
const ORDER = Array.from({ length: N }, (_, k) => (k * 5) % N)
const CHORDS = ORDER.map((a, k) => [a, ORDER[(k + 1) % N]] as const)

const TOPICS = ["Foundations", "Components", "Processes", "Implementation"]

/**
 * The Design System Bible's home page in the site's own colors, so it follows
 * light and dark: the intro and topic list on the left, the book's loading
 * constellation on the right. Played, the constellation folds into one dot,
 * bursts back out to its ring, threads the star, reaches its spokes back to
 * the hub and turns one step.
 */
export function DesignSystemBibleCover({ loop = false }: { loop?: boolean }) {
  const frame = useRef<HTMLDivElement>(null)
  const step = useCoverSteps(frame, STEP_AT, { loop })
  const folded = step === 1
  const star = step === 0 || step >= 3
  const spokes = step === 0 || step >= 4
  const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]"
  const draw = (on: boolean, delay: number) => ({
    strokeDashoffset: on ? 0 : 1,
    opacity: on ? 1 : 0,
    transitionDelay: on ? `${delay}ms` : "0ms",
  })

  return (
    <div ref={frame} className="absolute inset-0 bg-cover-plate">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        className="size-full font-sans"
        aria-hidden
      >
        <g transform={`translate(${CX} ${CY}) scale(${SCALE})`}>
          <g
            className={cn("transition-transform duration-1000", ease)}
            style={{ transform: `rotate(${step >= 4 ? 30 : 0}deg)` }}
          >
            {RING.map((d, i) => (
              <line
                key={`spoke-${i}`}
                x2={d.x}
                y2={d.y}
                pathLength={1}
                strokeDasharray="1 2"
                vectorEffect="non-scaling-stroke"
                className={cn(
                  "stroke-muted-foreground/40 transition-[stroke-dashoffset,opacity] duration-500",
                  ease
                )}
                style={draw(spokes, i * 20)}
              />
            ))}
            {CHORDS.map(([a, b], k) => (
              <line
                key={`chord-${k}`}
                x1={RING[a].x}
                y1={RING[a].y}
                x2={RING[b].x}
                y2={RING[b].y}
                pathLength={1}
                strokeDasharray="1 2"
                vectorEffect="non-scaling-stroke"
                className="stroke-muted-foreground/40 transition-[stroke-dashoffset,opacity] duration-150 ease-linear"
                style={draw(star, k * 60)}
              />
            ))}
            <circle
              r={folded ? DOT * 1.3 : DOT}
              className={cn(
                "fill-foreground transition-[r] duration-500",
                ease
              )}
            />
            {RING.map((d, i) => (
              <circle
                key={`dot-${i}`}
                r={folded ? 0 : d.r}
                className={cn(
                  "fill-muted-foreground transition-[transform,r] duration-700",
                  ease
                )}
                style={{
                  transform: folded
                    ? "translate(0px, 0px)"
                    : `translate(${d.x}px, ${d.y}px)`,
                  transitionDelay: folded ? "0ms" : `${i * 25}ms`,
                }}
              />
            ))}
          </g>
        </g>

        <g transform="translate(64 96)">
          <text fontSize={17} className="fill-muted-foreground">
            The Design System Bible
          </text>
          <text
            y={62}
            fontSize={46}
            fontWeight={600}
            letterSpacing={-1.2}
            className="fill-foreground font-display"
          >
            A field guide to
          </text>
          <text
            y={116}
            fontSize={46}
            fontWeight={600}
            letterSpacing={-1.2}
            className="fill-foreground font-display"
          >
            design systems.
          </text>
          {TOPICS.map((topic, k) => (
            <g key={topic} transform={`translate(0 ${200 + k * 64})`}>
              <line x2={380} className="stroke-border" strokeWidth={1.5} />
              <rect
                x={0}
                y={22}
                width={16}
                height={16}
                rx={4}
                fill="none"
                strokeWidth={1.5}
                className="stroke-muted-foreground"
              />
              <text
                x={32}
                y={37}
                fontSize={22}
                fontWeight={500}
                className="fill-muted-foreground"
              >
                {topic}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}
