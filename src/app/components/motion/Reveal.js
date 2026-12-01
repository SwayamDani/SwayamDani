'use client'

import { useRef, useEffect, useState } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'

export const easeOut = [0.22, 1, 0.36, 1]
export const easeInOut = [0.65, 0, 0.35, 1]

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 36,
  once = true,
  as = 'div',
  blur = false,
}) {
  const reduce = useReducedMotion()
  const Comp = motion[as] || motion.div

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y, ...(blur ? { filter: 'blur(10px)' } : {}) }}
      whileInView={{ opacity: 1, y: 0, ...(blur ? { filter: 'blur(0px)' } : {}) }}
      viewport={{ once, margin: '-12% 0px' }}
      transition={{ duration: 0.95, delay, ease: easeOut }}
    >
      {children}
    </Comp>
  )
}

export function RevealWords({
  text,
  className = '',
  delay = 0,
  as = 'h1',
  inView = false,
}) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  const Tag = motion[as] || motion.h1

  if (reduce) {
    const Static = as
    return <Static className={className}>{text}</Static>
  }

  const motionProps = inView
    ? {
        initial: 'hidden',
        whileInView: 'show',
        viewport: { once: true, margin: '-10% 0px' },
        variants: {
          hidden: {},
          show: {},
        },
      }
    : {
        initial: 'hidden',
        animate: 'show',
        variants: {
          hidden: {},
          show: {},
        },
      }

  return (
    <Tag className={className} aria-label={text} {...motionProps}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="mr-[0.28em] inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em] last:mr-0"
        >
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: { y: '115%', rotate: 6, opacity: 0 },
              show: {
                y: 0,
                rotate: 0,
                opacity: 1,
                transition: {
                  duration: 0.95,
                  delay: delay + i * 0.06,
                  ease: easeOut,
                },
              },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export function RevealChars({ text, className = '', delay = 0, as = 'p' }) {
  const reduce = useReducedMotion()
  const chars = text.split('')
  const Tag = motion[as] || motion.p

  if (reduce) {
    const Static = as
    return <Static className={className}>{text}</Static>
  }

  return (
    <Tag className={className} aria-label={text}>
      {chars.map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          className="inline-block"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.35,
            delay: delay + i * 0.012,
            ease: easeOut,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </Tag>
  )
}

export function RevealLine({ className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={`h-px w-full bg-black/10 dark:bg-white/10 ${className}`} />

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        className="h-px w-full origin-left bg-black/15 dark:bg-white/15"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay, ease: easeOut }}
      />
    </div>
  )
}

export function Stagger({ children, className = '', delay = 0, stagger = 0.08 }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-8% 0px' }}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = '', y = 28 }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y, filter: 'blur(8px)' },
        show: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: { duration: 0.8, ease: easeOut },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

export function Magnetic({ children, className = '', strength = 18 }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })
  const [fine, setFine] = useState(false)

  useEffect(() => {
    setFine(window.matchMedia('(pointer: fine)').matches)
  }, [])

  const onMove = (e) => {
    if (reduce || !fine) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const dx = e.clientX - (rect.left + rect.width / 2)
    const dy = e.clientY - (rect.top + rect.height / 2)
    x.set((dx / rect.width) * strength)
    y.set((dy / rect.height) * strength)
  }

  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduce || !fine ? undefined : { x: springX, y: springY }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </motion.div>
  )
}

export function Parallax({ children, className = '', offset = 80 }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset])

  if (reduce) return <div className={className}>{children}</div>

  return (
    <motion.div ref={ref} className={className} style={{ y }}>
      {children}
    </motion.div>
  )
}

export function TiltCard({ children, className = '' }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, { stiffness: 200, damping: 20 })
  const springY = useSpring(rotateY, { stiffness: 200, damping: 20 })
  const [fine, setFine] = useState(false)

  useEffect(() => {
    setFine(window.matchMedia('(pointer: fine)').matches)
  }, [])

  const onMove = (e) => {
    if (reduce || !fine) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    rotateY.set((px - 0.5) * 10)
    rotateX.set((0.5 - py) * 10)
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={
        reduce || !fine
          ? undefined
          : {
              rotateX: springX,
              rotateY: springY,
              transformPerspective: 900,
            }
      }
      onPointerMove={onMove}
      onPointerLeave={() => {
        rotateX.set(0)
        rotateY.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Scroll-driven 3D morph for existing page blocks.
 * Enters tilted → settles flat → exits into the next section.
 */
export function MorphBlock({
  children,
  className = '',
  as = 'div',
  intensity = 1,
}) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    mass: 0.35,
  })

  const i = intensity
  const rotateX = useTransform(
    smooth,
    [0, 0.22, 0.5, 0.78, 1],
    [14 * i, 0, 0, 0, -10 * i],
  )
  const scale = useTransform(
    smooth,
    [0, 0.22, 0.5, 0.78, 1],
    [0.94, 1, 1, 1, 0.97],
  )
  const y = useTransform(
    smooth,
    [0, 0.22, 0.78, 1],
    [48 * i, 0, 0, -36 * i],
  )
  const opacity = useTransform(
    smooth,
    [0, 0.12, 0.88, 1],
    [0.45, 1, 1, 0.65],
  )

  const Comp = motion[as] || motion.div

  if (reduce) {
    return <div ref={ref} className={className}>{children}</div>
  }

  return (
    <div ref={ref} className={className} style={{ perspective: `${1400}px` }}>
      <Comp
        style={{
          rotateX,
          scale,
          y,
          opacity,
          transformPerspective: 1400,
          transformOrigin: '50% 50%',
          transformStyle: 'preserve-3d',
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </Comp>
    </div>
  )
}

/**
 * Card-level morph — tiles fold toward / away from you as they scroll through.
 * `side` leans left or right so adjacent cards feel like they hand off.
 */
export function MorphCard({ children, className = '', side = 0 }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const smooth = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    mass: 0.3,
  })

  const rotateX = useTransform(smooth, [0, 0.3, 0.5, 0.7, 1], [18, 0, 0, 0, -14])
  const rotateY = useTransform(
    smooth,
    [0, 0.3, 0.5, 0.7, 1],
    [side * 8, side * 2, 0, side * -2, side * -6],
  )
  const scale = useTransform(smooth, [0, 0.3, 0.5, 0.7, 1], [0.9, 1, 1, 1, 0.94])
  const z = useTransform(smooth, [0, 0.3, 0.5, 0.7, 1], [-80, 0, 24, 0, -40])
  const opacity = useTransform(smooth, [0, 0.18, 0.82, 1], [0.4, 1, 1, 0.55])

  if (reduce) {
    return <div ref={ref} className={className}>{children}</div>
  }

  return (
    <div ref={ref} className={className} style={{ perspective: '1600px' }}>
      <motion.div
        style={{
          rotateX,
          rotateY,
          scale,
          z,
          opacity,
          transformPerspective: 1600,
          transformOrigin: '50% 60%',
          transformStyle: 'preserve-3d',
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}

