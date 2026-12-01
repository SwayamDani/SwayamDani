'use client'

import React, { useLayoutEffect, useRef, useSyncExternalStore } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiGithub,
  FiExternalLink,
} from 'react-icons/fi'
import { Reveal, RevealWords, Stagger, StaggerItem, easeOut } from './motion/Reveal'
import {
  getFlightSnapshot,
  getServerFlightSnapshot,
  setFlightLanding,
  subscribeFlight,
} from '@/lib/projectFlight'
import { jumpToTop } from '@/lib/motionFrame'

export default function CaseStudy({ project, nextProject }) {
  const reduce = useReducedMotion()
  const frameRef = useRef(null)
  const snap = useSyncExternalStore(
    subscribeFlight,
    getFlightSnapshot,
    getServerFlightSnapshot,
  )
  const flying = snap.flight?.slug === project.slug

  useLayoutEffect(() => {
    const el = frameRef.current
    if (!el) return undefined
    jumpToTop()
    return setFlightLanding(project.slug, el)
  }, [project.slug])

  return (
    <article className="pb-24 pt-28">
      <div className="hub-shell">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut }}
        >
          <Link href="/#work" className="link-quiet mb-10 inline-flex items-center gap-2 text-sm">
            <FiArrowLeft size={15} />
            All work
          </Link>

          <p className="kicker mb-4">Case study</p>
          <RevealWords
            as="h1"
            className="headline mb-5 max-w-4xl !text-[clamp(2.2rem,5vw,3.5rem)]"
            delay={0.08}
            text={project.title}
          />
          <motion.p
            className="body-lg mb-8 max-w-2xl"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: easeOut }}
          >
            {project.tagline}
          </motion.p>

          <motion.div
            className="mb-12 flex flex-wrap gap-3"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: easeOut }}
          >
            {project.demoUrl && (
              <motion.a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid"
                whileHover={reduce ? undefined : { y: -2, scale: 1.03 }}
              >
                Live product
                <FiExternalLink size={14} />
              </motion.a>
            )}
            {project.blogUrl && (
              <a href={project.blogUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                {project.blogLabel || 'Writeup'}
                <FiArrowUpRight size={14} />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <FiGithub size={15} />
                Source
              </a>
            )}
          </motion.div>

          <div className="mb-12 flex flex-wrap gap-2">
            {project.tech.map((t, i) => (
              <motion.span
                key={t}
                className="rounded-full border border-black/10 px-3 py-1 text-xs text-[#5c5c5c] dark:border-white/10 dark:text-[#a3a3a3]"
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 + i * 0.04, duration: 0.45, ease: easeOut }}
              >
                {t}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <div
          ref={frameRef}
          className="relative mb-16 aspect-[16/9] overflow-hidden rounded-2xl border border-black/8 bg-[#eceae4] dark:border-white/8 dark:bg-[#1a1a1c]"
          style={{ visibility: flying ? 'hidden' : 'visible' }}
        >
          {project.screenshot ? (
            <Image
              src={project.screenshot}
              alt={`${project.title} screenshot`}
              fill
              className="object-cover object-top"
              sizes="(max-width: 1080px) 100vw, 1080px"
              priority
            />
          ) : (
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(ellipse at 60% 40%, ${project.accent || '#1d4ed8'}88, #141416 72%)`,
              }}
            />
          )}
        </div>

        <div className="mb-16 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="mb-4 text-xl font-medium tracking-tight">{project.origin.title}</h2>
            <div className="space-y-4 text-[15px] leading-relaxed text-[#5c5c5c] dark:text-[#a3a3a3]">
              {project.origin.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="panel p-6 sm:p-8">
              <h2 className="mb-6 text-xl font-medium tracking-tight">{project.process.title}</h2>
              <ol className="space-y-6">
                {project.process.steps.map((step, i) => (
                  <motion.li
                    key={step.label}
                    className="grid grid-cols-[2rem_1fr] gap-3"
                    initial={reduce ? false : { opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6, ease: easeOut }}
                  >
                    <span className="pt-0.5 text-xs text-[#1d4ed8] dark:text-[#93b4ff]" style={{ fontFamily: '"JetBrains Mono", monospace' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="mb-1 font-medium">{step.label}</h3>
                      <p className="text-sm leading-relaxed text-[#5c5c5c] dark:text-[#a3a3a3]">
                        {step.detail}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>

        <section className="mb-16">
          <Reveal>
            <h2 className="mb-5 text-xl font-medium tracking-tight">{project.outcomes.title}</h2>
          </Reveal>
          <Stagger className="grid gap-3 sm:grid-cols-2" stagger={0.1}>
            {project.outcomes.items.map((item) => (
              <StaggerItem key={item}>
                <div className="panel p-5 text-sm leading-relaxed text-[#5c5c5c] dark:text-[#a3a3a3]">
                  {item}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        <Reveal>
          <div className="panel flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="kicker mb-2">Next</p>
              <p className="text-lg font-medium tracking-tight">
                {project.demoUrl ? 'Open the live product' : 'Product is private — case study only'}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                  {new URL(project.demoUrl).hostname}
                  <FiArrowUpRight size={14} />
                </a>
              )}
              {project.blogUrl && (
                <a href={project.blogUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  {project.blogLabel || 'Blog'}
                </a>
              )}
            </div>
          </div>
        </Reveal>

        {nextProject && (
          <Reveal delay={0.1}>
            <div className="mt-14 border-t border-black/10 pt-8 dark:border-white/10">
              <p className="mb-2 text-xs text-[#5c5c5c] dark:text-[#a3a3a3]" style={{ fontFamily: '"JetBrains Mono", monospace' }}>
                Next case study
              </p>
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group inline-flex items-center gap-2 text-2xl font-medium tracking-tight hover:text-[#1d4ed8] dark:hover:text-[#93b4ff]"
              >
                {nextProject.title}
                <FiArrowUpRight className="transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </article>
  )
}
