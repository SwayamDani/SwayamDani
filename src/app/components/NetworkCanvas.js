'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Hero network field — morphs constellation density/shape with page scroll.
 */
export default function NetworkCanvas({ className = '' }) {
  const canvasRef = useRef(null)
  const reduce = useReducedMotion()
  const progressRef = useRef(0)

  useEffect(() => {
    if (reduce) return undefined
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      progressRef.current = window.scrollY / max
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [reduce])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || reduce) return undefined

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return undefined

    let raf = 0
    let w = 0
    let h = 0
    let dpr = 1
    const mouse = { x: -9999, y: -9999 }
    const COUNT = Math.min(90, Math.floor((window.innerWidth * window.innerHeight) / 18000))
    const points = Array.from({ length: COUNT }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0003,
      vy: (Math.random() - 0.5) * 0.0003,
      // Home positions for morph targets
      homeX: Math.random(),
      homeY: Math.random(),
      ring: i / COUNT,
    }))

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const isDark = () => document.documentElement.classList.contains('dark')

    const morphTarget = (p, progress) => {
      // 0: scattered field → 0.5: arc on the right → 1: tighter cluster
      const a = p.ring * Math.PI * 2
      const arcX = 0.62 + Math.cos(a) * 0.22
      const arcY = 0.42 + Math.sin(a) * 0.32
      const clusterX = 0.72 + (p.homeX - 0.5) * 0.2
      const clusterY = 0.35 + (p.homeY - 0.5) * 0.25

      const t1 = Math.min(1, progress * 2)
      const t2 = Math.max(0, progress * 2 - 1)
      const x = p.homeX * (1 - t1) + arcX * t1
      const y = p.homeY * (1 - t1) + arcY * t1
      return {
        x: x * (1 - t2) + clusterX * t2,
        y: y * (1 - t2) + clusterY * t2,
      }
    }

    const draw = () => {
      raf = requestAnimationFrame(draw)
      const dark = isDark()
      const accent = dark ? [147, 180, 255] : [29, 78, 216]
      const progress = progressRef.current
      const connect = 120 + progress * 50
      const pointAlpha = (dark ? 0.7 : 0.5) * (1 - progress * 0.35)

      ctx.clearRect(0, 0, w, h)

      for (const p of points) {
        const target = morphTarget(p, progress)
        p.x += (target.x - p.x) * 0.04 + p.vx
        p.y += (target.y - p.y) * 0.04 + p.vy
        p.vx *= 0.98
        p.vy *= 0.98
      }

      for (let i = 0; i < COUNT; i++) {
        const a = points[i]
        const ax = a.x * w
        const ay = a.y * h
        for (let j = i + 1; j < COUNT; j++) {
          const b = points[j]
          const bx = b.x * w
          const by = b.y * h
          const dx = ax - bx
          const dy = ay - by
          const dist = Math.hypot(dx, dy)
          if (dist < connect) {
            const alpha = (1 - dist / connect) * (dark ? 0.26 : 0.16) * (1 - progress * 0.3)
            ctx.strokeStyle = `rgba(${accent[0]},${accent[1]},${accent[2]},${alpha})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(ax, ay)
            ctx.lineTo(bx, by)
            ctx.stroke()
          }
        }

        const mdx = ax - mouse.x
        const mdy = ay - mouse.y
        const md = Math.hypot(mdx, mdy)
        if (md < 150) {
          const pull = (1 - md / 150) * 0.3
          a.vx += (mdx / (md || 1)) * pull * 0.0005
          a.vy += (mdy / (md || 1)) * pull * 0.0005
        }

        ctx.fillStyle = `rgba(${accent[0]},${accent[1]},${accent[2]},${pointAlpha})`
        ctx.beginPath()
        ctx.arc(ax, ay, md < 110 ? 2.2 : 1.4, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [reduce])

  if (reduce) return null

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 ${className}`}
      aria-hidden
    />
  )
}
