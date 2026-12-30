import { JOB_COLORS, PROJECT_COLOR, SKILL_COLORS } from './palette'

/**
 * Every scene is the same N points in a different arrangement.
 * A part is [weight, () => [x, y, z, color, flowX, flowY, flowZ]].
 * `color` is a palette index, 0 being the text color. `flow` is the path a point travels on repeat.
 */
/** Color indexes from here up fly along their flow instead of drifting. See field.js. */
const AIRCRAFT = 10

const rand = (a = 0, b = 1) => a + Math.random() * (b - a)
const pick = (list) => list[Math.floor(Math.random() * list.length)]

const segment = (a, b, hot = 0) => () => {
  const t = Math.random()
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, hot]
}

const packets = (a, b, color) => () => [...a.map((v) => v + rand(-0.05, 0.05)), color, b[0] - a[0], b[1] - a[1], b[2] - a[2]]

const box = (x, y, z, w, h, d, hot = 0) => () => {
  const p = [rand(-0.5, 0.5), rand(-0.5, 0.5), rand(-0.5, 0.5)]
  const free = Math.floor(Math.random() * 3)
  for (let i = 0; i < 3; i++) if (i !== free) p[i] = Math.random() < 0.5 ? -0.5 : 0.5
  return [x + p[0] * w, y + p[1] * h, z + p[2] * d, hot]
}

const panel = (x, y, z, w, h, hot = 0) => () => [x + rand(-w, w) / 2, y + rand(-h, h) / 2, z, hot]

const sphere = (x, y, z, r, hot = 0) => () => {
  const u = rand(-1, 1)
  const a = rand(0, Math.PI * 2)
  const s = Math.sqrt(1 - u * u)
  return [x + r * s * Math.cos(a), y + r * u, z + r * s * Math.sin(a), hot]
}

const ring = (x, y, z, r, hot = 0) => () => {
  const a = rand(0, Math.PI * 2)
  return [x + Math.cos(a) * r, y, z + Math.sin(a) * r, hot]
}

/** Points inside drawn text, centred on 0,0 and scaled to `width`. */
function textPoints(lines, font, width) {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  const size = 160
  const leading = size * 0.86
  ctx.font = font(size)
  canvas.width = Math.ceil(Math.max(...lines.map((l) => ctx.measureText(l).width))) + 20
  canvas.height = Math.ceil(leading * lines.length + size * 0.4)
  ctx.font = font(size)
  ctx.textBaseline = 'alphabetic'
  lines.forEach((line, i) => ctx.fillText(line, 10, size * 0.85 + i * leading))
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const found = []
  for (let y = 0; y < canvas.height; y += 2) {
    for (let x = 0; x < canvas.width; x += 2) {
      if (data[(y * canvas.width + x) * 4 + 3] > 128) found.push([x, y])
    }
  }
  const k = width / canvas.width
  return found.map(([x, y]) => [(x - canvas.width / 2) * k, (canvas.height / 2 - y) * k])
}

const fromText = (points, x, y, z, depth, hot = 0) => () => {
  const p = pick(points)
  return [x + p[0] + rand(-0.01, 0.01), y + p[1] + rand(-0.01, 0.01), z + rand(-depth, depth), hot]
}

function tidani() {
  const computers = [
    [-3.4, 1.9, 0.6],
    [-3.8, -1.5, -0.8],
    [0.2, 3.1, -1.4],
    [3.5, 1.7, 0.8],
    [3.2, -1.9, -0.6],
  ]
  const offline = [-0.2, -3.2, 0.9]
  const hub = [0, 0, 0]
  const asked = { 0: 1, 1: 3, 3: 4 }
  const computer = ([x, y, z], weight, color = 0) => [
    [weight, box(x, y, z, 1.5, 0.95, 0.12, color)],
    [weight * 0.7, panel(x, y, z, 1.35, 0.8, color)],
    [weight * 0.3, segment([x, y - 0.48, z], [x, y - 0.75, z])],
    [weight * 0.3, segment([x - 0.4, y - 0.75, z], [x + 0.4, y - 0.75, z])],
  ]
  return [
    ...computers.flatMap((c, i) => computer(c, 1, asked[i])),
    ...computer(offline, 0.4),
    [2.2, sphere(...hub, 0.62)],
    ...computers.map((c) => [0.45, segment(c, hub)]),
    ...Object.entries(asked).map(([i, color]) => [0.5, packets(computers[i], hub, color)]),
  ]
}

function password(font, color) {
  const prefix = textPoints(['5BAA6'], font.mono, 3.2)
  const rest = textPoints(['1E4C9B9', '3F3F068', '2250B6C', 'F8331B7', 'EE68FD8'], font.mono, 4.7)
  return [
    [3, fromText(prefix, -2.4, 2.6, 0.5, 0.1, color)],
    [9, fromText(rest, -1.7, -1.1, 0, 0.12)],
    [1.6, box(3.2, 2.6, 0, 1.7, 1.7, 1.7, 1)],
    [0.8, box(3.2, 2.6, 0, 0.9, 0.9, 0.9)],
    [0.9, packets([-0.7, 2.6, 0.3], [2.4, 2.6, 0], color)],
  ]
}

const tilt = (fn) => () => {
  const [x, y, z, hot = 0, fx = 0, fy = 0, fz = 0] = fn()
  const c = Math.cos(0.75)
  const s = Math.sin(0.75)
  return [x, y * c - z * s, y * s + z * c, hot, fx, fy * c - fz * s, fy * s + fz * c].map((v, i) => (i === 3 ? v : v * 0.86))
}

function rideshare(font, color) {
  const parts = []
  for (let i = -4; i <= 4; i += 2) {
    parts.push([0.7, tilt(segment([i, 0, -4], [i, 0, 4]))], [0.7, tilt(segment([-4, 0, i], [4, 0, i]))])
  }
  const heights = [0.6, 1.5, 0.4, 0.9, 1.1, 0.5, 1.8, 0.7, 0.4, 1.2, 0.8, 1.4, 0.7, 0.5, 1.3, 0.6]
  heights.forEach((h, i) => {
    parts.push([0.55, tilt(box(-3 + (i % 4) * 2, h / 2, -3 + Math.floor(i / 4) * 2, 1.1, h, 1.1, i % 3 ? 0 : 4))])
  })
  const route = [[-4, 0.1, 4], [-4, 0.1, 0], [0, 0.1, 0], [0, 0.1, -2], [4, 0.1, -2], [4, 0.1, -4]]
  route.slice(1).forEach((b, i) => {
    const a = route[i]
    const length = Math.hypot(b[0] - a[0], b[2] - a[2])
    parts.push([length * 0.32, tilt(segment(a, b, color))], [0.3, tilt(packets(a, b, color))])
  })
  parts.push([0.5, tilt(sphere(-4, 0.25, 4, 0.3, 1))], [0.5, tilt(sphere(4, 0.25, -4, 0.3, 2))])
  return parts
}

function alphalens(font, color) {
  // Illustrative curve, not market data.
  const curve = (x) => Math.sin(x * 1.7) * 0.7 + Math.sin(x * 4.1 + 1) * 0.28 + x * 0.42
  const bars = Array.from({ length: 16 }, (_, i) => 0.3 + Math.abs(Math.sin(i * 1.9)) * 1.1)
  return [
    [
      6,
      () => {
        const t = Math.random() ** 0.7
        const spread = (1 - t) * 3 + 0.08
        return [-4.6 + t * 4.2, rand(-spread, spread) - 0.2, rand(-spread, spread) * 0.7, Math.random() < 0.3 ? 1 : 0, 0.9, 0, 0]
      },
    ],
    [
      3.4,
      () => {
        const x = rand(-0.4, 4.4)
        return [x, curve(x) + rand(-0.03, 0.03), rand(-0.03, 0.03), color]
      },
    ],
    ...bars.map((h, i) => [h * 0.3, box(-0.2 + i * 0.3, -3 + h / 2, 0, 0.18, h, 0.18, i % 3 ? 3 : 2)]),
  ]
}

function roadmap() {
  // Six parts of three slides, one color per part.
  const streams = Array.from({ length: 10 }, (_, i) => [
    0.55,
    () => {
      const t = Math.random()
      const at = (k) => {
        const e = k * k * (3 - 2 * k)
        return [-4.6 + k * 4, (3.4 - i * 0.75) * (1 - e), Math.sin(i * 2.4) * (1 - e)]
      }
      const a = at(t)
      const b = at(Math.min(1, t + 0.08))
      return [...a, 1 + (i % 6), b[0] - a[0], b[1] - a[1], b[2] - a[2]]
    },
  ])
  const slides = Array.from({ length: 18 }, (_, i) => {
    const at = [1.4 + (i % 3) * 1.25, 2.9 - Math.floor(i / 3) * 1.15, (i % 3) * -0.25]
    const part = 1 + Math.floor(i / 3)
    return i % 3 ? [0.42, box(...at, 1, 0.75, 0.04, part)] : [0.8, panel(...at, 1, 0.75, part)]
  })
  return [...streams, [1.2, box(-0.35, 0, 0, 0.7, 1.4, 0.7)], ...slides]
}

function crawler(font, color) {
  const parts = [[1, sphere(0, 0, 0, 0.6)]]
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4
    const y = 1 - (i / 8) * 2
    const s = Math.sqrt(1 - y * y)
    const end = [Math.cos(a) * s * 3.4, y * 3.4, Math.sin(a) * s * 3.4]
    parts.push([0.5, segment([0, 0, 0], end)], [0.5, sphere(...end, 0.4, i % 3 ? color : 1)])
  }
  return parts
}

const hanger = (font, color) => [
  [2, segment([-3.6, -1.4, 0], [3.6, -1.4, 0], color)],
  [2, segment([-3.6, -1.4, 0], [0, 1, 0], color)],
  [2, segment([3.6, -1.4, 0], [0, 1, 0], color)],
  [1, segment([0, 1, 0], [0, 1.8, 0])],
  [
    1.4,
    () => {
      const a = rand(-Math.PI / 2, Math.PI)
      return [Math.cos(a) * 0.7, 2.5 + Math.sin(a) * 0.7, 0, 0]
    },
  ],
]

const cross = (font, color) => [
  [2, box(0, 0, 0, 2, 6, 1.6)],
  [2, box(0, 0, 0, 6, 2, 1.6)],
  [1.5, panel(0, 0, 0.8, 2, 6, color)],
  [1.5, panel(0, 0, 0.8, 6, 2, color)],
]

const RADIUS = 3.16
const unit = (v) => v.map((n) => n / Math.hypot(...v))
const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

/** A plane flies the dotted route from one pin to the other, on repeat. */
function globe(font, color) {
  const start = unit([-0.78, -0.3, 0.55])
  const end = unit([0.74, 0.42, 0.52])
  const angle = Math.acos(dot(start, end))
  const axis = unit(cross3(start, end))
  const ahead = cross3(axis, start)
  const onRoute = (t) => {
    const [a, b] = [Math.sin((1 - t) * angle) / Math.sin(angle), Math.sin(t * angle) / Math.sin(angle)]
    const r = RADIUS + 0.12 + Math.sin(Math.PI * t) * 0.8
    return start.map((v, k) => (v * a + end[k] * b) * r)
  }
  /** Aircraft points: nose along the route, wings along the axis. */
  const plane = (fn) => () => {
    const [along, across, up] = fn()
    const p = start.map((v, k) => v * (RADIUS + 0.12 + up) + ahead[k] * along + axis[k] * across)
    return [...p, AIRCRAFT, ...axis.map((v) => v * angle)]
  }
  const wing = (length, root, sweep, chord, up = 0) => () => {
    const t = rand(-1, 1)
    return [root - Math.abs(t) * sweep - rand(0, chord) * (1 - Math.abs(t) * 0.6), t * length, up]
  }
  return [
    ...[-2.4, -1.2, 0, 1.2, 2.4].map((y) => [0.7, ring(0, y, 0, Math.sqrt(RADIUS ** 2 - y * y), 3)]),
    [2.4, sphere(0, 0, 0, RADIUS, color)],
    [
      1,
      () => {
        const dash = (Math.floor(rand(0, 26)) + rand(0, 0.45)) / 26
        return [...onRoute(dash), 1]
      },
    ],
    [0.5, sphere(...start.map((v) => v * (RADIUS + 0.12)), 0.16, 1)],
    [0.5, sphere(...end.map((v) => v * (RADIUS + 0.12)), 0.16, 2)],
    [0.9, plane(() => [rand(-0.62, 0.62), rand(-0.07, 0.07), rand(-0.07, 0.07)])],
    [1.1, plane(wing(0.68, 0.22, 0.34, 0.3))],
    [0.35, plane(wing(0.28, -0.42, 0.14, 0.16))],
    [0.25, plane(() => [-0.62 + rand(0, 0.2), 0, rand(0, 0.28)])],
  ]
}

const die = (font, color) => [
  [4, box(0, 0, 0, 4.6, 4.6, 4.6)],
  ...[[-1.2, 1.2], [1.2, -1.2], [0, 0], [1.2, 1.2], [-1.2, -1.2]].map(([x, y]) => [0.7, sphere(x, y, 2.3, 0.35, color)]),
]

const triangle = (a, b, c, hot = 0) => () => {
  let u = Math.random()
  let v = Math.random()
  if (u + v > 1) [u, v] = [1 - u, 1 - v]
  return [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * u + (c[k] - a[k]) * v).concat(hot)
}

/** Draw more points where the prepared portrait is brighter. */
function portraitParts(image) {
  if (!image) return globe(null, 4)
  const canvas = document.createElement('canvas')
  const { naturalWidth: w, naturalHeight: h } = image
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(image, 0, 0)
  const { data } = ctx.getImageData(0, 0, w, h)
  const sums = new Float32Array(w * h)
  let total = 0
  for (let i = 0; i < w * h; i++) sums[i] = total += (data[i * 4] / 255) ** 1.5
  const unit = 10.4 / w
  return [
    [
      1,
      () => {
        const wanted = Math.random() * total
        let lo = 0
        let hi = w * h - 1
        while (lo < hi) {
          const mid = (lo + hi) >> 1
          if (sums[mid] < wanted) lo = mid + 1
          else hi = mid
        }
        const x = (lo % w) + Math.random()
        const y = Math.floor(lo / w) + Math.random()
        const nx = x / w - 0.56
        const ny = y / h - 0.25
        const neck = nx > -0.12 && nx < (y / h < 0.72 ? 0.12 : 0.03)
        const suit = y / h > 0.52 && !neck && data[lo * 4] < 150
        const head = Math.max(0, 1 - (nx * nx) / 0.035 - (ny * ny) / 0.07)
        return [(x - w / 2) * unit, (h / 2 - y) * unit, Math.sqrt(head) * 1.4 + rand(-0.06, 0.06), suit ? 4 : 0]
      },
    ],
  ]
}

/** Three jobs along one path, newest at the top. */
function path() {
  const at = (t) => [Math.sin(t * 5.2) * 2, -4 + t * 8, Math.cos(t * 5.2) * 1.4]
  const stops = [0.9, 0.52, 0.12]
  return [
    [
      5,
      () => {
        const t = Math.random()
        const a = at(t)
        const b = at(Math.min(1, t + 0.05))
        return [...a.map((v) => v + rand(-0.05, 0.05)), 0, b[0] - a[0], b[1] - a[1], b[2] - a[2]]
      },
    ],
    ...stops.flatMap((t, i) => {
      const p = at(t)
      const color = JOB_COLORS[i]
      return [[1.6, sphere(...p, 0.42, color)], [1, ring(...p, 1, color)], [0.6, ring(...p, 1.5, color)]]
    }),
  ]
}

/** One slab for each of the six skill groups. */
function stack() {
  const lean = (fn) => () => {
    const [x, y, z, hot, fx = 0, fy = 0, fz = 0] = fn()
    const [c, s] = [Math.cos(0.5), Math.sin(0.5)]
    const [cy, sy] = [Math.cos(0.6), Math.sin(0.6)]
    const turn = (a, b, d) => [a * cy + d * sy, b * c - (d * cy - a * sy) * s, b * s + (d * cy - a * sy) * c]
    return [...turn(x, y, z), hot, ...turn(fx, fy, fz)]
  }
  return [
    ...Array.from({ length: 6 }, (_, i) => 3.2 - i * 1.28).flatMap((y, i) => [
      [1.3, lean(box(0, y, 0, 5.4, 0.4, 3.6, SKILL_COLORS[i]))],
      [0.6, lean(() => [rand(-2.7, 2.7), y + 0.2, rand(-1.8, 1.8), SKILL_COLORS[i]])],
    ]),
    ...[[-1.8, 1], [0, -0.6], [1.8, 0.8]].map(([x, z]) => [0.5, lean(packets([x, -3.2, z], [x, 3.6, z], 0))]),
  ]
}

const envelope = () => [
  [4, box(0, 0, 0, 7.8, 5, 0.5)],
  [2.4, panel(0, 0, 0, 7.8, 5)],
  [2.2, segment([-3.9, 2.5, 0.25], [0, -0.5, 0.45], 1)],
  [2.2, segment([3.9, 2.5, 0.25], [0, -0.5, 0.45], 1)],
  [1, segment([-3.9, -2.5, 0.25], [-0.9, 0.2, 0.35])],
  [1, segment([3.9, -2.5, 0.25], [0.9, 0.2, 0.35])],
  [1.8, sphere(0, -0.5, 0.45, 0.5, 2)],
]

function paperPlane() {
  const nose = [3.9, 2.1, 0]
  const fold = [-2.2, 0.1, 0]
  const left = [-3.3, 1.7, 2.6]
  const right = [-3.1, 1.2, -2.6]
  const keel = [-1.7, -1.5, 0]
  return [
    [3, triangle(nose, fold, left, 1)],
    [3, triangle(nose, fold, right)],
    [2, triangle(nose, fold, keel, 4)],
    ...[left, right, keel, fold].map((p) => [0.9, segment(nose, p)]),
    [0.5, segment(fold, left)],
    [0.5, segment(fold, right)],
    [0.5, segment(fold, keel)],
    [
      1.6,
      () => {
        const t = Math.random()
        return [-2.4 - t * 2.4, -0.3 - t * t * 3.4, rand(-0.06, 0.06), 2, -0.5, -0.5, 0]
      },
    ],
  ]
}

const BUILDERS = {
  tidani,
  'password-manager': password,
  unirideshare: rideshare,
  alphalens,
  'political-roadmap': roadmap,
  crawlit: crawler,
  styleai: hanger,
  drai: cross,
  'travel-planner': globe,
  casino: die,
}

function sampler(parts) {
  const total = parts.reduce((sum, [w]) => sum + w, 0)
  return () => {
    let r = Math.random() * total
    for (const [w, fn] of parts) if ((r -= w) <= 0) return fn()
    return parts[parts.length - 1][1]()
  }
}

/** Every 12th point stays loose in the background. */
const isDust = (i) => i % 12 === 0

function fill(count, view, sample) {
  const pos = new Float32Array(count * 4)
  const flow = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const p = isDust(i)
      ? [rand(-1, 1) * view.w, rand(-1, 1) * view.h, rand(-12, 3), i % 36 ? 0 : 1 + ((i / 36) % 6)]
      : sample(i)
    pos.set([p[0], p[1], p[2], p[3] || 0], i * 4)
    flow.set([p[4] || 0, p[5] || 0, p[6] || 0], i * 3)
  }
  return { pos, flow }
}

/** Where each project sits on the map, in world units. */
export function mapLayout(count, view) {
  const portrait = view.w < view.h
  const columns = portrait ? 2 : 5
  const rows = Math.ceil(count / columns)
  return Array.from({ length: count }, (_, i) => {
    const col = i % columns
    const row = Math.floor(i / columns)
    const drift = portrait ? (col ? -0.15 : 0.1) : [0.35, -0.2, 0.25, -0.3, 0.2][col]
    return {
      x: ((col + 0.5) / columns - 0.5) * view.w * 0.92,
      y: (0.5 - (row + 0.5) / rows) * view.h * (portrait ? 0.7 : 0.74) + drift + (portrait ? 0.2 : 0.45),
      z: portrait ? 0 : [-0.6, 0.4, -0.3, 0.5, -0.5][(col + row * 2) % 5],
      scale: portrait ? 0.1 : i < 5 ? 0.215 : 0.18,
    }
  })
}

export function buildScenes({ slugs, count, view, font, portrait: portraitImage }) {
  const portrait = view.w < view.h
  const samplers = slugs.map((slug) => sampler(BUILDERS[slug](font, PROJECT_COLOR[slug])))
  const layout = mapLayout(slugs.length, view)
  const name = portrait
    ? textPoints(['Swayam', 'Dani'], font.display, view.w * 0.9)
    : textPoints(['Swayam Dani'], font.display, view.w * 0.88)

  return {
    layout,
    name: fill(count, view, sampler([[1, fromText(name, 0, 0.3, 0, 0.12)]])),
    map: fill(count, view, (i) => {
      const k = i % slugs.length
      const { x, y, z, scale } = layout[k]
      const p = samplers[k]()
      const at = [x + p[0] * scale, y + p[1] * scale, z + p[2] * scale]
      // Too small to fly here, so the plane waits at its first stop.
      if (p[3] >= AIRCRAFT) return [...at, p[3] - AIRCRAFT]
      return [...at, p[3], ...[4, 5, 6].map((n) => (p[n] || 0) * scale)]
    }),
    ...Object.fromEntries(slugs.map((slug, i) => [slug, fill(count, view, samplers[i])])),
    about: fill(count, view, sampler(portraitParts(portraitImage))),
    path: fill(count, view, sampler(path())),
    stack: fill(count, view, sampler(stack())),
    contact: fill(count, view, sampler(envelope())),
    sent: fill(count, view, sampler(paperPlane())),
  }
}
