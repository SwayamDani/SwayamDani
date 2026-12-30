import * as THREE from 'three'
import { PALETTE, PROJECT_COLOR } from './palette'
import { buildScenes } from './shapes'

const VERTEX = /* glsl */ `
attribute vec4 aFrom;
attribute vec4 aTo;
attribute vec3 aFlowFrom;
attribute vec3 aFlowTo;
attribute vec4 aSeed;
attribute float aCluster;
uniform float uT, uTime, uFlight, uBurst, uSize, uHover, uHoverColor, uAspect, uQuiet, uPush;
uniform vec3 uPalette[7];
uniform vec2 uPointer;
varying vec3 vColor;
varying float vAlpha;

vec3 paint(float index) { return uPalette[int(mod(index, 10.0) + 0.5)]; }
float lit(float index) { return step(0.5, mod(index, 10.0)); }

/* Indexes from 10 up are aircraft: flow is an axis whose length is the angle to fly. */
vec3 place(vec4 point, vec3 flow, float phase) {
  if (point.w < 9.5) return point.xyz + flow * phase;
  vec3 axis = normalize(flow);
  float angle = length(flow) * uFlight;
  vec3 p = point.xyz;
  p = p * cos(angle) + cross(axis, p) * sin(angle) + axis * dot(axis, p) * (1.0 - cos(angle));
  return p + normalize(p) * sin(3.14159 * uFlight) * 0.8;
}
float shown(float index) {
  if (index < 9.5) return 1.0;
  return smoothstep(0.0, 0.015, uFlight) * (1.0 - smoothstep(0.985, 1.0, uFlight));
}

void main() {
  float t = smoothstep(0.0, 1.0, clamp(uT * 1.5 - aSeed.x * 0.5, 0.0, 1.0));
  float phase = fract(uTime * 0.16 + floor(aSeed.y * 4.0) * 0.25 + aSeed.z * 0.07);
  vec3 p = mix(place(aFrom, aFlowFrom, phase), place(aTo, aFlowTo, phase), t);

  float mid = sin(3.14159 * t);
  float turn = mid * (aSeed.w - 0.3) * 1.4;
  p.xy = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xy;
  p += (aSeed.yzw - 0.5) * mid * uBurst;
  p += 0.02 * sin(uTime * 0.9 + aSeed.xyz * 40.0);

  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;

  vec2 ndc = gl_Position.xy / gl_Position.w;
  vec2 away = (ndc - uPointer) * vec2(uAspect, 1.0);
  float push = smoothstep(0.24, 0.0, length(away)) * 0.07 * uPush;
  gl_Position.xy += normalize(away + 0.0001) / vec2(uAspect, 1.0) * push * gl_Position.w;

  float hover = step(abs(aCluster - uHover), 0.1);
  vColor = mix(mix(paint(aFrom.w), paint(aTo.w), t), paint(uHoverColor), hover);
  float hot = max(mix(lit(aFrom.w), lit(aTo.w), t), hover);
  vAlpha = clamp(1.6 + view.z * 0.05, 0.15, 1.0) * mix(shown(aFrom.w), shown(aTo.w), t);
  // Keep points out from behind the text column.
  vAlpha *= mix(1.0, smoothstep(0.1, 0.24, ndc.x), uQuiet);
  gl_PointSize = uSize * (1.0 + hot * 0.35) * (0.7 + aSeed.w * 0.7) / -view.z;
}
`

const FRAGMENT = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;

void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  gl_FragColor = vec4(vColor, vAlpha * smoothstep(0.5, 0.36, d));
  #include <colorspace_fragment>
}
`

const CAMERA_Z = 14
const JUMP_MS = 1300
const NO_HOVER = -5
const smooth = (t) => t * t * (3 - 2 * t)
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const lerp = (a, b, t) => a + (b - a) * t
const blend = (a, b, t) => Object.fromEntries(Object.keys(a).map((k) => [k, lerp(a[k], b[k], t)]))

/**
 * `stops` lists the scenes in page order: { scene, place }.
 * Scrolling sets a position such as 3.4, meaning 40% of the way from stop 3 to stop 4.
 */
export function createField({ canvas, slugs, stops, font, portrait, still, onFrame }) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, powerPreference: 'high-performance' })
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60)
  camera.position.z = CAMERA_Z
  const world = new THREE.Scene()
  const group = new THREE.Group()
  world.add(group)

  const count = window.innerWidth < 768 ? 9000 : 22000
  const geometry = new THREE.BufferGeometry()
  const seeds = Float32Array.from({ length: count * 4 }, Math.random)
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3))
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4))
  geometry.setAttribute(
    'aCluster',
    new THREE.BufferAttribute(Float32Array.from({ length: count }, (_, i) => (i % 12 ? i % slugs.length : -9)), 1)
  )
  const uniforms = {
    uT: { value: 0 },
    uTime: { value: 0 },
    uFlight: { value: 0.5 },
    uBurst: { value: 0 },
    uSize: { value: 1 },
    uHover: { value: NO_HOVER },
    uHoverColor: { value: 1 },
    uAspect: { value: 1 },
    uQuiet: { value: 0 },
    uPush: { value: 1 },
    uPointer: { value: new THREE.Vector2(9, 9) },
    uPalette: { value: PALETTE.map((hex) => new THREE.Color(hex)) },
  }
  const material = new THREE.ShaderMaterial({
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    uniforms,
    transparent: true,
    depthWrite: false,
    depthTest: false,
  })
  const points = new THREE.Points(geometry, material)
  points.frustumCulled = false
  group.add(points)

  const order = stops.map((stop) => ({ ...stop }))
  const mapStop = order.findIndex((stop) => stop.scene === 'map')
  let scenes
  let view
  let size = { width: 0, height: 0 }
  let pointSize = 1
  let position = 0
  let wanted = 0
  let jump = null
  let pose
  let beside = 0
  let reading = false
  let pair = ''
  let frame = 0
  let last = 0
  let resizeTimer = 0
  const spin = { x: 0, y: 0, tx: 0, ty: 0, scroll: 0 }
  const label = new THREE.Vector3()

  const bind = (slot, { pos, flow }) => {
    geometry.setAttribute(`a${slot}`, pos)
    geometry.setAttribute(`aFlow${slot}`, flow)
  }

  function placeFor({ scene, place }) {
    // The portrait needs finer points to keep its features.
    const grain = scene === 'about' ? 0.72 : 1
    // The pointer parts the points, which would erase the face.
    const push = scene === 'about' ? 0 : 1
    if (place === 'center') return { x: 0, y: 0, scale: 1, grain, push, quiet: 0 }
    const side = place === 'side'
    if (view.w < view.h) {
      // Beside text, the scene fills the window between the header and the text below it.
      return side
        ? { x: 0, y: view.h * 0.24, scale: Math.min(view.w * 0.8, view.h * 0.36) / 10, grain, push, quiet: 0 }
        : { x: 0, y: view.h * 0.2, scale: (view.w * 0.88) / 10, grain, push, quiet: 0 }
    }
    const scale = Math.min(1, (view.w * 0.56) / 10)
    const besideText = Math.min((view.w * 0.37) / 10, view.h * 0.085)
    return side
      ? { x: view.w * 0.3, y: 0, scale: besideText, grain, push, quiet: 1 }
      : { x: view.w * 0.2, y: 0.1, scale, grain, push, quiet: 0 }
  }

  /** Freeze the points where they are, so a jump can start mid-morph. */
  function snapshot() {
    const from = geometry.getAttribute('aFrom').array
    const to = geometry.getAttribute('aTo').array
    const pos = new Float32Array(from.length)
    for (let i = 0; i < count; i++) {
      const t = smooth(clamp(uniforms.uT.value * 1.5 - seeds[i * 4] * 0.5, 0, 1))
      for (let k = 0; k < 3; k++) pos[i * 4 + k] = lerp(from[i * 4 + k], to[i * 4 + k], t)
      // A color index cannot be blended, so take the nearer one.
      pos[i * 4 + 3] = t < 0.5 ? from[i * 4 + 3] : to[i * 4 + 3]
    }
    const flow = geometry.getAttribute(uniforms.uT.value < 0.5 ? 'aFlowFrom' : 'aFlowTo')
    return { pos: new THREE.BufferAttribute(pos, 4), flow }
  }

  function showPosition() {
    const i = Math.min(Math.floor(position), order.length - 2)
    const t = position - i
    const key = `${order[i].scene}>${order[i + 1].scene}`
    if (key !== pair) {
      bind('From', scenes[order[i].scene])
      bind('To', scenes[order[i + 1].scene])
      pair = key
    }
    uniforms.uT.value = t
    uniforms.uBurst.value = i === 0 ? 12 : 3
    pose = blend(placeFor(order[i]), placeFor(order[i + 1]), smooth(t))
  }

  /** Morph straight to a stop, without passing through the ones between. */
  function jumpTo(index) {
    wanted = index
    spin.tx = 0
    spin.ty = 0
    if (still) {
      position = index
      render()
      return
    }
    const from = snapshot()
    bind('From', from)
    bind('To', scenes[order[index].scene])
    pair = ''
    uniforms.uT.value = 0
    uniforms.uBurst.value = 4
    jump = { start: performance.now(), index, pose: { ...pose } }
  }

  function measure() {
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    const h = 2 * CAMERA_Z * Math.tan((camera.fov * Math.PI) / 360)
    view = { w: h * camera.aspect, h }
    uniforms.uAspect.value = camera.aspect
    pointSize = renderer.getPixelRatio() * (width < 768 ? 24 : 32) * clamp(height / 900, 0.8, 1.8)
    // An on-screen keyboard only changes the height, which does not need new shapes.
    if (width === size.width && scenes) return
    size = { width, height }
    const built = buildScenes({ slugs, count, view, font, portrait })
    scenes = { layout: built.layout }
    for (const [name, data] of Object.entries(built)) {
      if (name === 'layout') continue
      scenes[name] = { pos: new THREE.BufferAttribute(data.pos, 4), flow: new THREE.BufferAttribute(data.flow, 3) }
    }
    jump = null
    pair = ''
  }

  function render(now = performance.now()) {
    const dt = clamp((now - last) / 1000, 0, 0.05)
    last = now
    if (!still) {
      uniforms.uTime.value += dt
      uniforms.uFlight.value = smooth((uniforms.uTime.value * 0.13) % 1)
    }

    if (jump) {
      const raw = clamp((now - jump.start) / JUMP_MS, 0, 1)
      uniforms.uT.value = raw
      pose = blend(jump.pose, placeFor(order[jump.index]), smooth(raw))
      if (raw === 1) {
        position = jump.index
        jump = null
      }
    } else {
      position = still ? Math.round(wanted) : lerp(position, wanted, 1 - Math.exp(-dt * 9))
      if (Math.abs(position - wanted) < 0.0005) position = wanted
      showPosition()
    }

    const follow = still ? 1 : 1 - Math.exp(-dt * 7)
    beside = lerp(beside, reading ? 1 : 0, follow)
    spin.x = lerp(spin.x, spin.tx, follow)
    spin.y = lerp(spin.y, spin.ty + spin.scroll, follow)
    const here = blend(pose, placeFor({ ...order[Math.round(position)], place: 'side' }), beside)
    const sway = still ? 0 : Math.sin(uniforms.uTime.value * 0.25) * 0.1 * clamp(position, 0, 1)
    group.rotation.set(spin.x, spin.y + sway, 0)
    group.position.set(here.x, here.y, 0)
    group.scale.setScalar(here.scale)
    uniforms.uSize.value = pointSize * here.grain
    uniforms.uQuiet.value = here.quiet
    uniforms.uPush.value = here.push
    renderer.render(world, camera)

    const nearMap = jump ? (jump.index === mapStop ? uniforms.uT.value * 3 - 2 : 0) : 1 - Math.abs(position - mapStop) * 4
    onFrame(
      clamp(nearMap, 0, 1),
      nearMap > 0 &&
        scenes.layout.map(({ x, y, z, scale }) => {
          label.set(x, y - scale * 4.4, z).applyMatrix4(group.matrixWorld).project(camera)
          return [((label.x + 1) / 2) * canvas.clientWidth, ((1 - label.y) / 2) * canvas.clientHeight]
        })
    )
  }

  const loop = (now) => {
    render(now)
    frame = requestAnimationFrame(loop)
  }
  const onVisibility = () => {
    cancelAnimationFrame(frame)
    if (!document.hidden && !still) frame = requestAnimationFrame(loop)
  }
  const onResize = () => {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(() => {
      measure()
      render()
    }, 120)
  }

  measure()
  render()
  if (!still) frame = requestAnimationFrame(loop)
  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('resize', onResize)

  return {
    jumpTo,
    scrollTo: (value) => {
      if (Math.round(value) !== Math.round(wanted)) {
        spin.tx = 0
        spin.ty = 0
      }
      wanted = value
      if (still) render()
    },
    setStopScene: (index, scene) => {
      if (order[index].scene === scene) return
      order[index].scene = scene
      if (Math.round(wanted) === index) jumpTo(index)
    },
    setReading: (on) => {
      reading = on
      spin.scroll = 0
      if (still) render()
    },
    setSpin: (progress) => {
      if (!still) spin.scroll = progress * Math.PI * 2
    },
    setHover: (i) => {
      uniforms.uHover.value = i ?? NO_HOVER
      uniforms.uHoverColor.value = PROJECT_COLOR[slugs[i]] || 1
      if (still) render()
    },
    setPointer: (x, y) => uniforms.uPointer.value.set(x, y),
    clearPointer: () => uniforms.uPointer.value.set(9, 9),
    drag: (dx, dy) => {
      spin.ty = clamp(spin.ty + dx * 0.005, -1.1, 1.1)
      spin.tx = clamp(spin.tx + dy * 0.004, -0.6, 0.6)
      if (still) render()
    },
    destroy: () => {
      cancelAnimationFrame(frame)
      clearTimeout(resizeTimer)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}
