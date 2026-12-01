'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { easeOut } from './motion/Reveal'

const STATS = [
  { end: 15, suffix: '+', label: 'Projects shipped' },
  { end: 3, suffix: '', label: 'Internships' },
  { end: 5, suffix: '+', label: 'Hackathons' },
  { end: 50, suffix: '+', label: 'GitHub contributions' },
]

function Counter({ end, suffix, active, duration = 1600 }) {
  const [count, setCount] = useState(0)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!active) return undefined
    if (reduce) {
      setCount(end)
      return undefined
    }
    let start
    let raf
    const tick = (now) => {
      if (!start) start = now
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - (1 - p) ** 3
      setCount(Math.floor(end * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, end, duration, reduce])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

export default function Achievements() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20% 0px' })
  const reduce = useReducedMotion()

  return (
    <section ref={ref} className="border-y border-black/8 py-16 dark:border-white/8">
      <div className="hub-shell grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-10">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="text-center lg:text-left"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.7, ease: easeOut }}
          >
            <div className="mb-2 text-4xl font-medium tracking-tight text-[#1d4ed8] tabular-nums dark:text-[#93b4ff] sm:text-5xl">
              <Counter end={stat.end} suffix={stat.suffix} active={inView} />
            </div>
            <p className="text-sm text-[#5c5c5c] dark:text-[#a3a3a3]">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
