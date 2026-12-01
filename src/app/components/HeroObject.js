'use client'

/**
 * Story orb — soft ball that can be scrubbed by sticky scroll (Apple-style).
 */
import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'
import { onMotionFrame } from '@/lib/motionFrame'

const VERT = /* glsl */ `
uniform float uTime;
uniform float uMorph;
uniform float uChapter;
varying vec3 vNormal;
varying vec3 vWorld;
varying float vDisplace;

void main() {
  vNormal = normalize(normalMatrix * normal);
  vec3 pos = position;
  float ch = uChapter;

  float n1 = sin(pos.y * 3.2 + uTime * 0.9 + ch) * cos(pos.x * 2.8 - uTime * 0.6);
  float n2 = sin(pos.z * 4.0 + uTime * 0.5 + uMorph * 4.0);
  float displace = n1 * (0.1 + ch * 0.02) * (0.45 + uMorph) + n2 * 0.07 * uMorph;

  float grow = 1.0 + sin(ch * 1.1) * 0.08 * uMorph;
  pos.y *= mix(1.0, 1.0 + uMorph * 0.4, smoothstep(0.0, 2.0, ch));
  pos.xz *= mix(1.0, 1.0 - uMorph * 0.14, smoothstep(0.0, 3.0, ch));
  pos *= grow;
  pos += normal * displace;

  float ang = pos.y * uMorph * (0.6 + ch * 0.25);
  float c = cos(ang);
  float s = sin(ang);
  pos.xz = mat2(c, -s, s, c) * pos.xz;

  vDisplace = displace;
  vec4 world = modelMatrix * vec4(pos, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`

const FRAG = /* glsl */ `
uniform vec3 uAccent;
uniform vec3 uDeep;
uniform float uDark;
uniform float uChapter;
varying vec3 vNormal;
varying vec3 vWorld;
varying float vDisplace;

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 L = normalize(vec3(0.45, 0.9, 0.35));

  float diff = max(dot(N, L), 0.0);
  float fres = pow(1.0 - max(dot(N, V), 0.0), 2.4);
  float spec = pow(max(dot(reflect(-L, N), V), 0.0), 40.0);

  vec3 col = mix(uDeep, uAccent, 0.42 + fres * 0.35 + uChapter * 0.02);
  col *= 0.4 + diff * 0.7;
  col += uAccent * fres * 0.55;
  col += vec3(1.0) * spec * 0.28;
  col += uAccent * abs(vDisplace) * 1.5;

  float alpha = mix(0.9, 0.8, uDark);
  gl_FragColor = vec4(col, alpha);
}
`

export default function HeroObject({
  chapter = 0,
  morphBoost = 0,
  /** 0–1 scroll scrub from sticky story (drives real 3D spin, not CSS) */
  scrub = null,
}) {
  const reduce = useReducedMotion()
  const mountRef = useRef(null)
  const chapterRef = useRef(chapter)
  const boostRef = useRef(morphBoost)
  const scrubRef = useRef(0)

  useEffect(() => {
    chapterRef.current = chapter
  }, [chapter])

  useEffect(() => {
    boostRef.current = morphBoost
  }, [morphBoost])

  useEffect(() => {
    if (!scrub || typeof scrub.on !== 'function') return undefined
    scrubRef.current = scrub.get()
    return scrub.on('change', (v) => {
      scrubRef.current = v
    })
  }, [scrub])

  useEffect(() => {
    if (reduce) return undefined
    const mount = mountRef.current
    if (!mount) return undefined

    let disposed = false
    const dark = () => document.documentElement.classList.contains('dark')
    const mobile = () => window.matchMedia('(max-width: 768px)').matches

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile() ? 1.5 : 2))
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 40)
    camera.position.set(0, 0.1, 4.4)

    const geo = new THREE.IcosahedronGeometry(1.15, mobile() ? 36 : 56)
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: {
        uTime: { value: 0 },
        uMorph: { value: 0 },
        uChapter: { value: 0 },
        uAccent: { value: new THREE.Color(dark() ? '#93b4ff' : '#1d4ed8') },
        uDeep: { value: new THREE.Color(dark() ? '#1a2744' : '#0c2d6b') },
        uDark: { value: dark() ? 1 : 0 },
      },
      transparent: true,
      depthWrite: true,
    })
    const mesh = new THREE.Mesh(geo, mat)
    scene.add(mesh)

    const mouse = { x: 0, y: 0 }
    let chapterSmooth = 0

    const resize = () => {
      const w = mount.clientWidth || mount.offsetWidth
      const h = mount.clientHeight || mount.offsetHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }

    const onPointer = (e) => {
      const rect = mount.getBoundingClientRect()
      if (rect.width < 1) return
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      mouse.y = ((e.clientY - rect.top) / rect.height) * 2 - 1
    }

    const themeObs = new MutationObserver(() => {
      const d = dark()
      mat.uniforms.uAccent.value.set(d ? '#93b4ff' : '#1d4ed8')
      mat.uniforms.uDeep.value.set(d ? '#1a2744' : '#0c2d6b')
      mat.uniforms.uDark.value = d ? 1 : 0
    })
    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    const ro = new ResizeObserver(resize)
    ro.observe(mount)

    let t0 = performance.now()
    const tick = (now) => {
      if (disposed) return
      const t = (now - t0) / 1000
      chapterSmooth += (chapterRef.current - chapterSmooth) * 0.06
      const scrubV = scrubRef.current
      const morph = Math.min(1, Math.max(scrubV, chapterSmooth / 5 + boostRef.current))

      mat.uniforms.uTime.value = t
      mat.uniforms.uMorph.value = morph
      mat.uniforms.uChapter.value = chapterSmooth

      // Idle drift, plus scroll from the shared frame loop
      const spin = scrub ? scrubV : 0
      mesh.rotation.y = t * 0.2 + mouse.x * 0.35 + chapterSmooth * 0.15 + spin * Math.PI * 1.5
      mesh.rotation.x = 0.18 + Math.sin(t * 0.35) * 0.1 + mouse.y * 0.22 + Math.sin(spin * Math.PI) * 0.28
      mesh.rotation.z = Math.sin(t * 0.2 + chapterSmooth) * 0.1 + Math.sin(spin * Math.PI * 2) * 0.08

      renderer.render(scene, camera)
    }

    resize()
    const unsub = onMotionFrame(tick)
    mount.addEventListener('pointermove', onPointer, { passive: true })

    return () => {
      disposed = true
      unsub()
      mount.removeEventListener('pointermove', onPointer)
      themeObs.disconnect()
      ro.disconnect()
      geo.dispose()
      mat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [reduce, scrub])

  if (reduce) return null

  return <div ref={mountRef} aria-hidden className="absolute inset-0" />
}
