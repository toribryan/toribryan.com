// Records the pile on the Design System Bible's cover. A physics engine drops
// the pieces, shoves them one way and back, opens the floor and drops them
// again into the pile they started as, so the recording loops. Only the
// keyframes ship; the engine is needed just to run this:
//
//   npm i --no-save matter-js@0.20.0
//   node scripts/record-bible-pile.mjs
//
// Reads each piece's width from design-system-bible-pieces.tsx and writes
// design-system-bible-rest.json (the still pile, which the page ships) and
// design-system-bible-recording.json (loaded when the cover first plays).

import assert from "node:assert/strict"
import fs from "node:fs"
import Matter from "matter-js"

const { Bodies, Body, Composite, Engine } = Matter
const DIR = "src/features/doc/components"
const W = 1200
const H = 630
const HEIGHT = 74
const FPS = 60
const MAX_SPEED = 26

const source = fs.readFileSync(`${DIR}/design-system-bible-pieces.tsx`, "utf8")
const widths = [...source.matchAll(/\bwidth: (\d+)/g)].map((m) => Number(m[1]))
assert.ok(widths.length > 20, "found no piece widths")

// The same pile every time.
let seed = Number(process.argv[2] ?? 11)
const random = () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

const engine = Engine.create({
  gravity: { x: 0, y: 1.7 },
  positionIterations: 12,
  velocityIterations: 10,
})
const wall = (x, y, w, h) =>
  Bodies.rectangle(x, y, w, h, { isStatic: true, friction: 0.6 })
const floor = wall(W / 2, H + 100, W * 3, 200)
const ceiling = wall(W / 2, -100, W * 3, 200)
Composite.add(engine.world, [
  floor,
  wall(-100, -600, 200, 5000),
  wall(W + 100, -600, 200, 5000),
])
const pieces = widths.map((w) =>
  Bodies.rectangle(0, 0, w, HEIGHT, {
    chamfer: { radius: w <= HEIGHT ? 36 : 14 },
    friction: 0.35,
    frictionAir: 0.012,
    restitution: 0.12,
    density: 0.0012,
  })
)
Composite.add(engine.world, pieces)

const frames = []
function run(seconds, each) {
  for (let n = 0; n < seconds * FPS; n++) {
    each?.(n / (seconds * FPS))
    Engine.update(engine, 1000 / FPS)
    for (const piece of pieces) {
      const { x, y } = piece.velocity
      const speed = Math.hypot(x, y)
      if (speed > MAX_SPEED)
        Body.setVelocity(piece, {
          x: (x * MAX_SPEED) / speed,
          y: (y * MAX_SPEED) / speed,
        })
    }
    frames.push(
      pieces.map((p) => [p.position.x, p.position.y, p.angle, frames.length])
    )
  }
}

/** Lifts every piece above the cover, ready to fall. */
function lift() {
  const order = pieces.map((_, n) => n).sort(() => random() - 0.5)
  order.forEach((n, k) => {
    const piece = pieces[n]
    Body.setPosition(piece, {
      x: 120 + ((k * 263 + random() * 120) % 960),
      y: -90 - Math.floor(k / 4) * 105 - random() * 40,
    })
    Body.setAngle(piece, (random() - 0.5) * 1.6)
    Body.setVelocity(piece, { x: 0, y: 8 })
    Body.setAngularVelocity(piece, 0)
  })
}

// The drop is recorded first, since the loop has to end where it begins.
lift()
run(3.4)
const drop = frames.splice(0)

const hand = Bodies.circle(-300, 500, 92, { isStatic: true, restitution: 0.3 })
Composite.add(engine.world, [hand, ceiling])
function shove(from, to, lift) {
  return (t) => {
    const e = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2
    const next = {
      x: from + (to - from) * e,
      y: 500 - Math.sin(Math.PI * e) * lift,
    }
    Body.setVelocity(hand, {
      x: next.x - hand.position.x,
      y: next.y - hand.position.y,
    })
    Body.setPosition(hand, next)
  }
}
const away = (x) => {
  Body.setVelocity(hand, { x: 0, y: 0 })
  Body.setPosition(hand, { x, y: 2000 })
}
run(0.25)
Body.setPosition(hand, { x: -100, y: 500 })
run(1.25, shove(-100, 900, 130))
away(1300)
run(1.5)
Body.setPosition(hand, { x: W + 100, y: 500 })
run(1.25, shove(W + 100, 300, 150))
away(-300)
run(1.9)
Composite.remove(engine.world, [hand, ceiling, floor])
// Slick, or pieces wedge between the walls instead of falling.
for (const piece of pieces) piece.friction = piece.frictionStatic = 0
const inView = () => pieces.some((p) => p.position.y < H + 160)
for (let n = 0; inView(); n++) {
  assert.ok(n < 120, "a piece never fell out of view")
  run(1 / FPS)
}

const cut = frames.length
const all = [
  ...frames,
  ...drop.map((frame) => frame.map(([x, y, a], n) => [x, y, a, n])),
]
const duration = Math.round((all.length / FPS) * 1000)

// Keep only the frames a straight line between its neighbors can't stand in for.
const TOLERANCE = 3
const REACH = 70 // what a radian of turn moves near a piece's end
function simplify(points) {
  const keep = new Set([0, points.length - 1])
  const walk = (a, b) => {
    let worst = 0
    let at = -1
    for (let n = a + 1; n < b; n++) {
      const k = (n - a) / (b - a)
      const off = Math.hypot(
        ...[0, 1, 2].map(
          (c) =>
            (points[n][c] - points[a][c] - (points[b][c] - points[a][c]) * k) *
            (c === 2 ? REACH : 1)
        )
      )
      if (off > worst) [worst, at] = [off, n]
    }
    if (worst > TOLERANCE) {
      keep.add(at)
      walk(a, at)
      walk(at, b)
    }
  }
  walk(0, points.length - 1)
  return [...keep].sort((a, b) => a - b)
}

const degrees = (a) => Math.round((a * 1800) / Math.PI) / 10
const pose = ([x, y, a], w) => [
  Math.round(x - w / 2),
  Math.round(y - HEIGHT / 2),
  degrees(a),
]
const tracks = widths.map((w, n) => {
  const part = (from, to) => {
    const points = all.slice(from, to).map((frame) => frame[n])
    return simplify(points).flatMap((k) => [from + k, ...pose(points[k], w)])
  }
  return [...part(0, cut), ...part(cut, all.length)]
})
const rest = widths.map((w, n) => pose(drop.at(-1)[n], w))

const write = (name, data) =>
  fs.writeFileSync(`${DIR}/${name}.json`, `${JSON.stringify(data)}\n`)
write("design-system-bible-rest", rest)
write("design-system-bible-recording", {
  duration,
  frames: all.length,
  tracks,
})
console.log(
  `${widths.length} pieces, ${duration}ms, ${tracks.flat().length / 4} keyframes`
)
