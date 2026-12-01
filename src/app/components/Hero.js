'use client'

/**
 * Editorial / cinematic hero — Palomino-scale type, Benjamin energy,
 * ball as living mark through the name (not a sidebar widget).
 */
import React, { useEffect, useState } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { FiArrowDownRight } from 'react-icons/fi'
import HeroObject from './HeroObject'
import { easeOut } from './motion/Reveal'

export default function Hero() {
  const reduce = useReducedMotion()
  const [intro, setIntro] = useState('pending')
  const { scrollYProgress } = useScroll()
  const ballScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.35])
  const ballOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0])
  const typeY = useTransform(scrollYProgress, [0, 0.15], [0, -120])
  const typeOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0])
  const play = intro === 'play'

  useEffect(() => {
    if (reduce) {
      setIntro('skip')
      return
    }
    let seen = false
    try {
      seen = sessionStorage.getItem('sd-hero-intro') === '1'
    } catch {
      seen = false
    }
    if (seen) {
      setIntro('skip')
      return
    }
    try {
      sessionStorage.setItem('sd-hero-intro', '1')
    } catch {
      /* private mode */
    }
    setIntro('play')
  }, [reduce])

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-[#0a0a0b] text-[#f3f2ef]">
      {/* Cinematic wash */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_70%_45%,rgba(29,78,216,0.35),transparent_58%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_15%_80%,rgba(147,180,255,0.12),transparent_50%)]" />

      {/* Ball sits in the composition — behind / through type */}
      <motion.div
        className="pointer-events-none absolute right-[-8%] top-[8%] z-[1] h-[min(90vw,720px)] w-[min(90vw,720px)] md:right-[-4%] md:top-[2%]"
        style={reduce ? undefined : { scale: ballScale, opacity: ballOpacity }}
      >
        <HeroObject chapter={0} morphBoost={0.2} scrub={scrollYProgress} />
      </motion.div>

      <motion.div
        className="relative z-10 flex min-h-[100svh] flex-col justify-between px-5 pb-8 pt-24 sm:px-8 lg:px-12"
        style={reduce ? undefined : { y: typeY, opacity: typeOpacity }}
      >
        <div className="flex items-start justify-between gap-4">
          <motion.p
            className="max-w-[14rem] text-[11px] uppercase leading-relaxed tracking-[0.18em] text-white/55"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
            key={`kicker-${intro}`}
            initial={play ? { opacity: 0, y: 12 } : false}
            animate={{ opacity: intro === 'pending' ? 0 : 1, y: 0 }}
            transition={play ? { delay: 0.2, duration: 0.7 } : { duration: 0 }}
          >
            Systems · AI · products
            <br />
            that hold in production
          </motion.p>
          <motion.p
            className="text-[11px] uppercase tracking-[0.2em] text-white/45"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
            key={`year-${intro}`}
            initial={play ? { opacity: 0 } : false}
            animate={{ opacity: intro === 'pending' ? 0 : 1 }}
            transition={play ? { delay: 0.35 } : { duration: 0 }}
          >
            / 2026 /
          </motion.p>
        </div>

        {/* Staggered wordmark — Palomino diagonal energy */}
        <div className="my-auto py-10">
          <motion.h1
            className="select-none font-medium leading-[0.82] tracking-[-0.06em]"
            initial={false}
          >
            <motion.span
              className="block text-[clamp(3.8rem,16vw,11rem)] text-white"
              key={`first-${intro}`}
              initial={play ? { opacity: 0, x: -40, filter: 'blur(12px)' } : false}
              animate={{ opacity: intro === 'pending' ? 0 : 1, x: 0, filter: 'blur(0px)' }}
              transition={play ? { delay: 0.15, duration: 1, ease: easeOut } : { duration: 0 }}
            >
              SWAYAM
            </motion.span>
            <motion.span
              className="mt-[-0.08em] block text-right text-[clamp(3.8rem,16vw,11rem)] text-[#93b4ff]"
              key={`last-${intro}`}
              initial={play ? { opacity: 0, x: 40, filter: 'blur(12px)' } : false}
              animate={{ opacity: intro === 'pending' ? 0 : 1, x: 0, filter: 'blur(0px)' }}
              transition={play ? { delay: 0.32, duration: 1, ease: easeOut } : { duration: 0 }}
            >
              DANI
            </motion.span>
          </motion.h1>

          <motion.p
            className="mt-8 max-w-md text-[15px] leading-relaxed text-white/60 sm:ml-auto sm:text-right"
            key={`lede-${intro}`}
            initial={play ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: intro === 'pending' ? 0 : 1, y: 0 }}
            transition={play ? { delay: 0.55, duration: 0.8 } : { duration: 0 }}
          >
            CS @ UC San Diego. I turn model capability into shipped systems —
            live demos, deep case studies, real infra.
          </motion.p>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-6">
          <motion.a
            href="#work"
            className="group inline-flex items-center gap-3 text-[12px] uppercase tracking-[0.22em] text-white"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
            key={`work-${intro}`}
            initial={play ? { opacity: 0 } : false}
            animate={{ opacity: intro === 'pending' ? 0 : 1 }}
            transition={play ? { delay: 0.75 } : { duration: 0 }}
          >
            Selected work
            <FiArrowDownRight className="transition group-hover:translate-x-0.5 group-hover:translate-y-0.5" size={16} />
          </motion.a>
          <motion.div
            className="flex flex-wrap gap-5 text-[12px] uppercase tracking-[0.16em] text-white/45"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
            key={`links-${intro}`}
            initial={play ? { opacity: 0 } : false}
            animate={{ opacity: intro === 'pending' ? 0 : 1 }}
            transition={play ? { delay: 0.85 } : { duration: 0 }}
          >
            <a href="/resume" className="transition hover:text-white">Resume</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
            <a href="https://tutorials.swayamdani.com" target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
              Tutorials ↗
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
