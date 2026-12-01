'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const [on, setOn] = useState(false)
  const [hot, setHot] = useState(false)
  const x = useMotionValue(-40)
  const y = useMotionValue(-40)
  const sx = useSpring(x, { stiffness: 550, damping: 42, mass: 0.35 })
  const sy = useSpring(y, { stiffness: 550, damping: 42, mass: 0.35 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return undefined

    setOn(true)
    document.documentElement.classList.add('has-cross')
    let wasHot = false

    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const target = e.target
      const next = target instanceof Element && Boolean(target.closest('a, button'))
      if (next !== wasHot) {
        wasHot = next
        setHot(next)
      }
    }

    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.classList.remove('has-cross')
    }
  }, [x, y])

  if (!on) return null

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] mix-blend-difference"
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
    >
      <motion.div
        className="relative h-3.5 w-3.5"
        animate={{ scale: hot ? 1.7 : 1 }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      >
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white" />
        <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-white" />
      </motion.div>
    </motion.div>
  )
}
