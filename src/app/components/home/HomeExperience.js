'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import ProjectReader from './ProjectReader'
import { AboutChapters, ContactChapter, ProjectsPanel } from './Panels'
import { PAGE_COLOR, PALETTE, projectColor } from './palette'
import styles from './home.module.css'

const readHash = () => decodeURIComponent(window.location.hash.slice(1))
const go = (route) => {
  window.location.hash = route
}

/**
 * One continuous page. The URL hash names the section on screen, so links, Back and refresh work:
 * '' intro, #about, #map, #<slug>, #contact. #<slug>/case and #projects open on top of it.
 */
export default function HomeExperience({ projects }) {
  const stops = useMemo(
    () => [
      { route: '', scene: 'name', place: 'center' },
      { route: 'about', scene: 'about', place: 'side' },
      { route: 'about', scene: 'path', place: 'side' },
      { route: 'about', scene: 'stack', place: 'side' },
      { route: 'map', scene: 'map', place: 'center' },
      ...projects.map((p) => ({ route: p.slug, scene: p.slug, place: 'right' })),
      { route: 'contact', scene: 'contact', place: 'side' },
    ],
    [projects]
  )

  const [ready, setReady] = useState(false)
  const [noWebgl, setNoWebgl] = useState(false)
  const [active, setActive] = useState(0)
  const [listOpen, setListOpen] = useState(false)
  const [reading, setReading] = useState(false)

  const canvasRef = useRef(null)
  const trackRef = useRef(null)
  const mapRef = useRef(null)
  const labelsRef = useRef([])
  const fieldRef = useRef(null)
  const live = useRef({})
  live.current = { active, listOpen, reading }

  const { route } = stops[active]
  const index = projects.findIndex((p) => p.slug === route)
  const project = projects[index]
  const next = route === 'map' ? projects[0] : projects[index + 1]
  const previous = projects[index - 1]

  /** Turn the scroll position into a place between two scenes. */
  const syncScroll = useCallback(() => {
    const track = trackRef.current
    const sections = [...track.querySelectorAll('[data-stop]')]
    const bottom = track.scrollTop + track.clientHeight
    let entering = 0
    while (entering + 1 < sections.length && sections[entering + 1].offsetTop < bottom) entering++
    let position = 0
    if (entering > 0) {
      const shown = (bottom - sections[entering].offsetTop) / track.clientHeight
      // Hold each scene still at both ends of the move so it can be looked at.
      position = entering - 1 + Math.min(1, Math.max(0, (shown - 0.15) / 0.7))
    }
    fieldRef.current?.scrollTo(position)

    const current = Math.round(position)
    if (current === live.current.active) return
    live.current.active = current
    setActive(current)
    if (!live.current.reading && !live.current.listOpen) {
      const hash = stops[current].route
      window.history.replaceState(window.history.state, '', hash ? `#${hash}` : window.location.pathname)
    }
  }, [stops])

  const showStop = useCallback(
    (target, animate) => {
      const track = trackRef.current
      const top = track.querySelectorAll('[data-stop]')[target].offsetTop
      const far = Math.abs(top - track.scrollTop) > track.clientHeight * 1.6
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (animate && !far && !still) {
        track.scrollTo({ top, behavior: 'smooth' })
        return
      }
      if (Math.abs(top - track.scrollTop) < 2) return
      track.scrollTo({ top, behavior: 'instant' })
      fieldRef.current?.jumpTo(target)
      syncScroll()
    },
    [syncScroll]
  )

  /** Make the page match the URL. */
  const applyRoute = useCallback(
    (animate) => {
      const [name, sub] = readHash().split('/')
      if (name === 'projects') {
        live.current.listOpen = true
        setListOpen(true)
        return
      }
      const cameFromOverlay = live.current.listOpen || live.current.reading
      const target = Math.max(0, stops.findIndex((stop) => stop.route === name))
      const wantsCase = sub === 'case' && projects.some((p) => p.slug === name)
      live.current.listOpen = false
      live.current.reading = wantsCase
      setListOpen(false)
      fieldRef.current?.setHover(null)

      const alreadyThere = stops[live.current.active].route === name
      if (!alreadyThere || !(wantsCase || cameFromOverlay)) showStop(target, animate && !wantsCase && !cameFromOverlay)

      setReading(wantsCase)
      fieldRef.current?.setReading(wantsCase)
    },
    [projects, stops, showStop]
  )

  // Start the field once the fonts it draws with have loaded.
  useEffect(() => {
    let cancelled = false
    const onHash = () => applyRoute(true)
    const track = trackRef.current

    async function start() {
      const css = getComputedStyle(document.documentElement)
      // First family only: next/font's local fallback rejects where Arial is not installed.
      const family = (name) => css.getPropertyValue(name).split(',')[0]
      const archivo = family('--font-archivo')
      const plexMono = family('--font-plex-mono')
      const font = {
        display: (size) => `800 expanded ${size}px ${archivo}`,
        mono: (size) => `400 ${size}px ${plexMono}`,
      }
      try {
        const portrait = new window.Image()
        portrait.src = '/assets/images/portrait-points.png'
        const [{ createField }, [drawn]] = await Promise.all([
          import('./field'),
          Promise.allSettled([
            portrait.decode(),
            document.fonts.load(font.display(40), 'Swayam Dani'),
            document.fonts.load(font.mono(40), '5BAA6'),
          ]),
        ])
        if (cancelled) return
        fieldRef.current = createField({
          canvas: canvasRef.current,
          slugs: projects.map((p) => p.slug),
          stops,
          font,
          portrait: drawn.status === 'fulfilled' ? portrait : null,
          still: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
          onFrame: (visible, positions) => {
            const map = mapRef.current
            if (!map) return
            map.style.setProperty('--labels', visible)
            map.dataset.labels = visible > 0
            if (!positions) return
            // The points stay put while the section scrolls, so cancel the scroll out.
            const offset = track.scrollTop - map.offsetTop
            positions.forEach(([x, y], i) => {
              const el = labelsRef.current[i]
              if (el) el.style.transform = `translate(${x}px, ${y + offset}px) translateX(-50%)`
            })
          },
        })
        setReady(true)
      } catch (error) {
        if (cancelled) return
        console.error('3D view unavailable:', error)
        setNoWebgl(true)
      }
      applyRoute(false)
      syncScroll()
      if (document.activeElement === document.body) track.focus({ preventScroll: true })
      window.addEventListener('hashchange', onHash)
    }
    start()
    const sizes = new ResizeObserver(syncScroll)
    sizes.observe(track)
    return () => {
      cancelled = true
      sizes.disconnect()
      window.removeEventListener('hashchange', onHash)
      fieldRef.current?.destroy()
      fieldRef.current = null
    }
  }, [projects, stops, applyRoute, syncScroll])

  const step = useCallback(
    (direction) => {
      const routes = [...new Set(stops.map((stop) => stop.route))]
      const at = routes.indexOf(stops[live.current.active].route)
      const target = routes[at + direction]
      if (target !== undefined) go(target)
    },
    [stops]
  )

  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey || e.metaKey || e.ctrlKey || e.target.closest?.('form')) return
      const overlay = live.current.listOpen || live.current.reading
      if (e.key === 'Escape' && overlay) go(stops[live.current.active].route)
      if (overlay) return
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [step, stops])

  // Dragging empty space with a mouse turns the scene. Touch is left to scroll the page.
  const drag = useRef(null)
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    if (e.target.closest('a, button, input, textarea, h1, h2, h3, h4, p, dl, li')) return
    drag.current = { x: e.clientX, y: e.clientY }
  }
  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse') return
    fieldRef.current?.setPointer((e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2)
    if (!drag.current) return
    if (active > 0) fieldRef.current?.drag(e.clientX - drag.current.x, e.clientY - drag.current.y)
    drag.current = { x: e.clientX, y: e.clientY }
  }
  const endDrag = () => {
    drag.current = null
  }

  const overlay = listOpen || reading
  const inProjects = route === 'map' || Boolean(project)
  const accent = project ? projectColor(project.slug) : PALETTE[PAGE_COLOR[route] || 1]
  const current = listOpen || inProjects ? 'map' : route
  // The fixed bars sit outside the scrolling page, so pass the wheel through.
  const passWheel = (e) => {
    if (!overlay) trackRef.current.scrollTop += e.deltaY
  }

  return (
    <div
      className={styles.root}
      style={{ '--accent': accent }}
      onClick={(e) => {
        // Case studies open in place; a new tab or a missing script still gets the full page.
        const slug = e.target.closest('a')?.getAttribute('href')?.match(/^\/projects\/(.+)$/)?.[1]
        if (!slug || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        go(`${slug}/case`)
      }}
    >
      <canvas ref={canvasRef} className={styles.canvas} data-ready={ready} aria-hidden="true" />

      <header className={styles.header} data-solid={overlay || active > 0} onWheel={passWheel}>
        <a href="#" className={styles.home}>
          Swayam Dani
        </a>
        <nav aria-label="Main">
          {[['#about', 'About'], ['#map', 'Projects'], ['/blog', 'Blog'], ['#contact', 'Contact']].map(([to, name]) => (
            <a key={to} href={to} aria-current={to === `#${current}` ? 'page' : undefined}>
              {name}
            </a>
          ))}
          <a href="/resume">Resume</a>
        </nav>
      </header>

      <div
        ref={trackRef}
        className={styles.track}
        data-flat={noWebgl}
        inert={overlay}
        tabIndex={-1}
        onScroll={syncScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onMouseDown={(e) => {
          // Keep a drag from selecting text.
          if (drag.current) e.preventDefault()
        }}
      >
        <section data-stop className={styles.intro}>
          <h1 className={styles.name} data-hidden={ready}>
            Swayam Dani
          </h1>
          <p>I build backends for AI systems. Scroll to look around.</p>
        </section>

        <AboutChapters noWebgl={noWebgl} />

        <section data-stop ref={mapRef} className={styles.map} aria-labelledby="map-title">
          <h2 id="map-title" className={styles.mapTitle}>
            Pick a project
          </h2>
          <a href="#projects" className={styles.asList}>
            See them as a list
          </a>
          {projects.map((p, i) => (
            <a
              key={p.slug}
              ref={(el) => {
                labelsRef.current[i] = el
              }}
              href={`#${p.slug}`}
              draggable={false}
              style={{ '--accent': projectColor(p.slug) }}
              className={styles.mapLabel}
              onPointerEnter={() => fieldRef.current?.setHover(i)}
              onPointerLeave={() => fieldRef.current?.setHover(null)}
              onFocus={() => fieldRef.current?.setHover(i)}
              onBlur={() => fieldRef.current?.setHover(null)}
            >
              {p.title}
            </a>
          ))}
        </section>

        {projects.map((p) => (
          <section
            key={p.slug}
            data-stop
            className={styles.projectStop}
            style={{ '--accent': projectColor(p.slug) }}
            aria-labelledby={`title-${p.slug}`}
          >
            <div className={styles.project}>
              <h2 id={`title-${p.slug}`}>{p.title}</h2>
              <p className={styles.tagline}>{p.tagline}</p>
              <div className={styles.actions}>
                <a href={`/projects/${p.slug}`} className={styles.solid}>
                  Open case study
                </a>
                {p.demoUrl && (
                  <a href={p.demoUrl} className={styles.quiet}>
                    Live site
                  </a>
                )}
              </div>
            </div>
          </section>
        ))}

        <ContactChapter onScene={(scene) => fieldRef.current?.setStopScene(stops.length - 1, scene)} />
      </div>

      <nav
        className={styles.pager}
        data-open={inProjects && !overlay}
        inert={!inProjects || overlay}
        aria-label="Projects in order"
        onWheel={passWheel}
      >
        <a href={`#${project ? (previous ? previous.slug : 'map') : 'about'}`} className={styles.pagerLink}>
          <span>{previous ? 'Previous' : 'Back to'}</span>
          {project ? (previous ? previous.title : 'All projects') : 'About'}
        </a>
        <ol className={styles.ticks}>
          {projects.map((p) => (
            <li key={p.slug}>
              <a
                href={`#${p.slug}`}
                style={{ '--accent': projectColor(p.slug) }}
                aria-label={p.title}
                aria-current={p.slug === route ? 'page' : undefined}
              >
                <span className={styles.tip}>{p.title}</span>
              </a>
            </li>
          ))}
        </ol>
        <a href={`#${next ? next.slug : 'contact'}`} className={styles.pagerLink} data-side="next">
          <span>{!project ? 'Start with' : next ? 'Next' : 'Last one'}</span>
          {next ? next.title : 'Contact me'}
        </a>
      </nav>

      {reading && project && (
        <ProjectReader
          key={project.slug}
          project={project}
          next={next}
          onProgress={(value) => fieldRef.current?.setSpin(value)}
        />
      )}
      <ProjectsPanel open={listOpen} projects={projects} />
    </div>
  )
}
