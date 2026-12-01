'use client'

import { getFeaturedProjects } from '@/lib/projects'
import { onMotionFrame } from '@/lib/motionFrame'
import Link from 'next/link'
import { useLayoutEffect, useMemo, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import {
  FiActivity,
  FiAlertTriangle,
  FiArrowUpRight,
  FiBox,
  FiCheck,
  FiCpu,
  FiDatabase,
  FiKey,
  FiLayers,
  FiLayout,
  FiLock,
  FiMap,
  FiMessageSquare,
  FiSearch,
  FiSend,
  FiServer,
  FiShare2,
  FiShield,
  FiUsers,
  FiZap,
} from 'react-icons/fi'
import {
  SiFastapi,
  SiFirebase,
  SiGooglemaps,
  SiMeta,
  SiNextdotjs,
  SiOllama,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiTailscale,
  SiTimescale,
} from 'react-icons/si'

const STEP_ICONS = {
  Architecture: FiLayers,
  'Federated retrieval': FiShare2,
  'Networking & auth': FiShield,
  'Threat model first': FiAlertTriangle,
  'API & auth': FiKey,
  'Product surface': FiLayout,
  'Real-time core': FiZap,
  'Maps & filtering': FiMap,
  'Trust UX': FiUsers,
  'Ingest & embed': FiDatabase,
  'Signal layer': FiActivity,
  Ops: FiServer,
  'Parallel intelligence': FiCpu,
  'Domain LLM': FiMessageSquare,
  Delivery: FiSend,
}

const TECH_ICONS = {
  Python: SiPython,
  FastAPI: SiFastapi,
  Ollama: SiOllama,
  RAG: FiSearch,
  MCP: FiShare2,
  Tailscale: SiTailscale,
  React: SiReact,
  Redis: SiRedis,
  JWT: FiKey,
  Argon2: FiLock,
  Firebase: SiFirebase,
  Firestore: SiFirebase,
  'Google Maps': SiGooglemaps,
  'Next.js': SiNextdotjs,
  TimescaleDB: SiTimescale,
  pgvector: SiPostgresql,
  'LLaMA 3.1': SiMeta,
}

function slidesFor(project) {
  const slides = []
  for (const step of project.process?.steps ?? []) {
    slides.push({
      id: `step-${step.label}`,
      kind: 'note',
      kicker: 'Highlight',
      title: step.label,
      body: step.detail,
      icon: STEP_ICONS[step.label] || FiLayers,
    })
  }
  if (project.outcomes?.items?.length) {
    slides.push({
      id: 'shipped',
      kind: 'list',
      kicker: 'Shipped',
      title: 'What landed',
      items: project.outcomes.items,
      icon: FiCheck,
    })
  }
  if (project.tech?.length) {
    slides.push({
      id: 'stack',
      kind: 'stack',
      kicker: 'Stack',
      title: 'Built with',
      tech: project.tech,
      icon: FiBox,
    })
  }
  return slides
}

function Kicker({ children, accent }) {
  return (
    <p
      className="text-[11px] uppercase tracking-[0.18em]"
      style={{ fontFamily: '"JetBrains Mono", monospace', color: accent }}
    >
      {children}
    </p>
  )
}

function Slide({ slide, accent, index }) {
  const Icon = slide.icon
  const n = String(index + 1).padStart(2, '0')

  if (slide.kind === 'stack') {
    return (
      <article className="flex w-[min(28rem,84vw)] shrink-0 flex-col border border-white/10 bg-[#101218] p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className="grid size-9 place-items-center"
              style={{ background: `${accent}22`, color: accent }}
            >
              <Icon size={16} />
            </span>
            <Kicker accent={accent}>Stack</Kicker>
          </div>
          <span className="text-[13px] tabular-nums" style={{ color: accent, fontFamily: '"JetBrains Mono", monospace' }}>
            {n}
          </span>
        </div>
        <h4 className="mt-4 text-[1.25rem] font-medium tracking-[-0.03em] text-white">{slide.title}</h4>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {slide.tech.map((tech) => {
            const TechIcon = TECH_ICONS[tech] || FiBox
            return (
              <span
                key={tech}
                className="flex items-center gap-2.5 border border-white/10 bg-white/[0.03] px-3 py-2.5 text-[13px] text-white/90"
              >
                <TechIcon size={16} style={{ color: accent }} />
                {tech}
              </span>
            )
          })}
        </div>
      </article>
    )
  }

  return (
    <article className="flex w-[min(26rem,84vw)] shrink-0 flex-col border border-white/10 bg-[#101218] p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className="grid size-9 place-items-center"
            style={{ background: `${accent}22`, color: accent }}
          >
            <Icon size={16} />
          </span>
          <Kicker accent={accent}>{slide.kicker}</Kicker>
        </div>
        <span className="text-[13px] tabular-nums" style={{ color: accent, fontFamily: '"JetBrains Mono", monospace' }}>
          {n}
        </span>
      </div>
      <h4 className="mt-4 text-[1.35rem] font-medium leading-tight tracking-[-0.03em] text-white">
        {slide.title}
      </h4>
      {slide.body && (
        <p className="mt-2 text-[14px] leading-relaxed text-white/70">{slide.body}</p>
      )}
      {slide.items && (
        <ul className="mt-3 space-y-2.5">
          {slide.items.map((item) => (
            <li key={item} className="flex gap-2.5 text-[14px] leading-snug text-white/75">
              <FiCheck className="mt-0.5 shrink-0" size={14} style={{ color: accent }} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}

function ProjectStage({ project, index, total, reduce }) {
  const slides = useMemo(() => slidesFor(project), [project])
  const accent = project.accent || '#93b4ff'

  if (reduce) {
    return (
      <div className="border-t border-white/10 px-5 py-20 sm:px-8 lg:px-12">
        <h3 className="text-[clamp(2.4rem,6vw,4rem)] font-medium leading-[0.92] tracking-[-0.045em] text-white">
          {project.title}
        </h3>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/60">{project.tagline}</p>
        <div className="mt-8 flex flex-col gap-4">
          {slides.map((slide, i) => (
            <Slide key={slide.id} slide={slide} accent={accent} index={i} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div data-stage className="border-t border-white/10 px-5 py-10 sm:px-8 lg:px-12">
        <div className="flex items-start justify-between gap-6">
          <p
            className="text-[11px] uppercase tracking-[0.2em] text-[#93b4ff]"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
          >
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            <span className="text-white/35"> · Selected work</span>
          </p>
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-white transition hover:text-[#93b4ff]"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
          >
            Case study
            <FiArrowUpRight size={14} />
          </Link>
        </div>

        <h3 className="mt-3 max-w-5xl text-[clamp(2.4rem,5vw,4.2rem)] font-medium leading-[0.92] tracking-[-0.045em] text-white">
          {project.title}
        </h3>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/60">
          {project.tagline}
        </p>
        <div className="mt-5 h-px w-full max-w-md bg-white/15">
          <div
            data-bar
            className="work-reel-bar h-px"
            style={{ background: accent, transform: 'scaleX(0)' }}
          />
        </div>

        <div className="mt-6 overflow-hidden">
          <div data-track className="work-reel flex items-stretch gap-4">
            {slides.map((slide, i) => (
              <Slide key={slide.id} slide={slide} accent={accent} index={i} />
            ))}
          </div>
        </div>
    </div>
  )
}

const NAV_HEIGHT = 64

export default function FeaturedWork() {
  const featured = getFeaturedProjects()
  const reduce = useReducedMotion()
  const sectionRef = useRef(null)
  const windowRef = useRef(null)
  const listRef = useRef(null)

  useLayoutEffect(() => {
    if (reduce) return undefined
    const section = sectionRef.current
    const frame = windowRef.current
    const list = listRef.current
    if (!section || !frame || !list) return undefined

    let stages = []
    let segments = []
    let runway = 0
    let listHeight = 0
    let view = 0
    let frameHeight = 0
    const after = section.nextElementSibling

    const measure = () => {
      view = window.innerHeight - NAV_HEIGHT
      stages = [...list.querySelectorAll('[data-stage]')].map((el) => ({
        el,
        track: el.querySelector('[data-track]'),
        bar: el.querySelector('[data-bar]'),
      }))
      listHeight = list.offsetHeight
      segments = stages.map((stage, i) => {
        const across = Math.max(0, stage.track.scrollWidth - stage.track.parentElement.clientWidth)
        const next = i + 1 < stages.length ? stages[i + 1].el.offsetTop : stage.el.offsetTop
        return { across, down: Math.max(0, next - stage.el.offsetTop) }
      })
      runway = segments.reduce((sum, seg) => sum + seg.across + seg.down, 0)
      const lastTop = stages.length ? stages[stages.length - 1].el.offsetTop : 0
      section.style.height = `${listHeight - lastTop + runway}px`
    }

    const update = () => {
      const top = section.getBoundingClientRect().top
      const scrolled = Math.min(runway, Math.max(0, NAV_HEIGHT - top))
      let rem = scrolled
      let shift = 0
      segments.forEach((seg, i) => {
        const x = Math.min(rem, seg.across)
        rem -= x
        const y = Math.min(rem, seg.down)
        rem -= y
        shift += y
        const { track, bar } = stages[i]
        track.style.transform = `translate3d(${-x}px, 0, 0)`
        if (bar) bar.style.transform = `scaleX(${seg.across ? x / seg.across : 1})`
      })
      list.style.transform = `translate3d(0, ${-shift}px, 0)`

      const nextHeight = Math.min(view, listHeight - shift)
      if (nextHeight !== frameHeight) {
        frameHeight = nextHeight
        frame.style.height = `${nextHeight}px`
      }

      if (!after) return
      const listBottom = frame.getBoundingClientRect().top + listHeight - shift
      const sectionBottom = section.getBoundingClientRect().bottom
      const glue = listBottom < window.innerHeight ? Math.min(0, listBottom - sectionBottom) : 0
      after.style.transform = glue ? `translate3d(0, ${glue}px, 0)` : ''
    }

    const refresh = () => {
      measure()
      update()
    }

    refresh()
    const observer = new ResizeObserver(refresh)
    observer.observe(list)
    const stop = onMotionFrame(update)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', refresh)
    return () => {
      observer.disconnect()
      stop()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', refresh)
      section.style.height = ''
      if (after) after.style.transform = ''
    }
  }, [reduce, featured.length])

  const stages = featured.map((project, index) => (
    <ProjectStage
      key={project.slug}
      project={project}
      index={index}
      total={featured.length}
      reduce={reduce}
    />
  ))

  if (reduce) {
    return (
      <section id="work" className="bg-[#07080c]">
        {stages}
      </section>
    )
  }

  return (
    <section id="work" ref={sectionRef} className="relative bg-[#07080c]">
      <div ref={windowRef} className="sticky top-16 overflow-hidden">
        <div ref={listRef} className="will-change-transform">
          {stages}
        </div>
      </div>
    </section>
  )
}
