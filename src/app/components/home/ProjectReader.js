import { useEffect, useRef } from 'react'
import styles from './home.module.css'

function Rows({ section, numbered }) {
  if (!section) return null
  return (
    <section>
      <h3>{section.title}</h3>
      <dl>
        {section.steps.map((row, i) => (
          <div key={row.label}>
            <dt>
              {numbered && <span className={styles.number}>{i + 1}</span>}
              {row.label}
            </dt>
            <dd>{row.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Statements({ section }) {
  if (!section) return null
  return (
    <section>
      <h3>{section.title}</h3>
      {(section.items || section.body).map((text) => (
        <p key={text}>{text}</p>
      ))}
    </section>
  )
}

export default function ProjectReader({ project, next, onProgress }) {
  const closeRef = useRef(null)
  useEffect(() => closeRef.current?.focus({ preventScroll: true }), [])

  const onScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget
    onProgress(scrollTop / Math.max(1, scrollHeight - clientHeight))
  }

  return (
    <article className={styles.reader} onScroll={onScroll} aria-label={`${project.title} case study`} tabIndex={-1}>
      <div className={styles.readerColumn}>
        <div className={styles.bar}>
          <a ref={closeRef} href={`#${project.slug}`} className={styles.close}>
            Close case study
          </a>
        </div>
        <h2>{project.title}</h2>
        <p className={styles.lead}>{project.description}</p>
        <p className={styles.stack}>{project.tech.join(', ')}</p>
        <Statements section={project.origin} />
        <Rows section={project.walkthrough} numbered />
        <Rows section={project.process} />
        <Rows section={project.decisions} />
        <Rows section={project.figures} />
        <Statements section={project.outcomes} />
        <Statements section={project.limits} />
        <a href={next ? `#${next.slug}/case` : '#projects'} className={styles.readNext}>
          <span>{next ? 'Read next' : 'Back to'}</span>
          {next ? next.title : 'All projects'}
        </a>
      </div>
    </article>
  )
}
