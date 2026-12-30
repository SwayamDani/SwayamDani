import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { EXPERIENCE, SKILLS } from '@/lib/profile'
import { SITES } from '@/lib/sites'
import { useContactForm } from '@/lib/useContactForm'
import { JOB_COLORS, PALETTE, SKILL_COLORS, projectColor } from './palette'
import styles from './home.module.css'

const EMAIL = 'sdani@ucsd.edu'

export function ProjectsPanel({ open, projects }) {
  return (
    <section className={styles.panel} data-open={open} inert={!open} aria-label="Projects">
      <h2>All projects</h2>
      <ul className={styles.list}>
        {projects.map((p) => (
          <li key={p.slug} style={{ '--accent': projectColor(p.slug) }}>
            <a href={`/projects/${p.slug}`}>
              <span>{p.title}</span>
              <span>{p.tagline}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Three stops, each with its own scene beside the text. */
export function AboutChapters({ noWebgl }) {
  return (
    <>
      <section data-stop className={styles.chapterStop}>
        <div className={styles.chapter}>
        <h2>About me</h2>
        {noWebgl && <Image src="/assets/images/profile.jpg" alt="Swayam Dani" width={480} height={320} />}
        <p className={styles.lead}>
          I study computer science at UC San Diego and build backends for AI systems: retrieval pipelines, local model
          servers and the APIs around them.
        </p>
        <p className={styles.lead}>
          I care about making models useful in real systems. That takes reliable backends, clear interfaces, and
          security that is there from the start.
        </p>
        <dl className={styles.facts}>
          <div>
            <dt>Now building</dt>
            <dd>
              <a href="#tidani">TiDani</a>
            </dd>
          </div>
          <div>
            <dt>Graduating</dt>
            <dd>June 2027</dd>
          </div>
          <div>
            <dt>GPA</dt>
            <dd>3.65</dd>
          </div>
          <div>
            <dt>Based in</dt>
            <dd>San Diego</dd>
          </div>
        </dl>
        </div>
      </section>

      <section data-stop className={styles.chapterStop}>
        <div className={styles.chapter}>
        <h3>Where I have worked</h3>
        <ol className={styles.jobs}>
          {EXPERIENCE.map((job, i) => (
            <li key={job.role} style={{ '--accent': PALETTE[JOB_COLORS[i]] }}>
              <p className={styles.dates}>{job.dates}</p>
              <h4>{job.role}</h4>
              <p className={styles.company}>
                {job.company}, {job.location}
              </p>
              {job.points.map((point) => (
                <p key={point}>{point}</p>
              ))}
              {job.company === 'HandsInTech' && (
                <a
                  href="#political-roadmap/case"
                  className={styles.quiet}
                >
                  See what I built there
                </a>
              )}
            </li>
          ))}
        </ol>
        </div>
      </section>

      <section data-stop className={styles.chapterStop}>
        <div className={styles.chapter}>
        <h3>What I work with</h3>
        <dl>
          {SKILLS.map(([group, items], i) => (
            <div key={group} style={{ '--accent': PALETTE[SKILL_COLORS[i]] }}>
              <dt className={styles.swatch}>{group}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.actions}>
          <a href="#map" className={styles.solid}>
            See my projects
          </a>
          <a href="/resume" className={styles.quiet}>
            View resume
          </a>
        </div>
        </div>
      </section>
    </>
  )
}

function Field({ id, label, as: Tag = 'input', ...props }) {
  return (
    <div className={styles.field}>
      <label htmlFor={`contact-${id}`}>{label}</label>
      <Tag id={`contact-${id}`} name={id} required {...props} />
    </div>
  )
}

export function ContactChapter({ onScene }) {
  const pageRef = useRef(null)
  const doneRef = useRef(null)
  const [copied, setCopied] = useState(false)
  const { formData, status, setStatus, handleChange, handleSubmit } = useContactForm(
    { name: '', email: '', message: '' },
    () => {
      pageRef.current?.scrollIntoView({ block: 'start' })
      onScene('sent')
    }
  )
  useEffect(() => {
    if (status === 'sent') doneRef.current?.focus({ preventScroll: true })
  }, [status])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }
  const bind = (id) => ({ id, value: formData[id], onChange: handleChange })

  return (
    <section data-stop ref={pageRef} className={styles.chapterStop} aria-label="Contact">
      <div className={styles.chapter}>
        <h2>Write to me</h2>
        <div className={styles.emailRow}>
          <a href={`mailto:${EMAIL}`} className={styles.email}>
            {EMAIL}
          </a>
          <button type="button" className={styles.quiet} onClick={copy}>
            <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        {status === 'sent' ? (
          <div className={styles.sent} ref={doneRef} tabIndex={-1}>
            <p className={styles.lead}>Your message is on its way.</p>
            <button
              type="button"
              className={styles.quiet}
              onClick={() => {
                setStatus('idle')
                onScene('contact')
              }}
            >
              Write another
            </button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <Field {...bind('name')} label="Your name" autoComplete="name" />
            <Field {...bind('email')} label="Your email" type="email" autoComplete="email" />
            <Field {...bind('message')} label="Message" as="textarea" rows={4} />
            <button type="submit" className={styles.solid} disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p role="alert">
              {status === 'error' && `The message did not send. Try again, or email ${EMAIL}.`}
            </p>
          </form>
        )}

        <ul className={styles.elsewhere}>
          <li>
            <a href="https://github.com/SwayamDani">
              <span>GitHub</span>
              <span>SwayamDani</span>
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/swayam-dani-554091299">
              <span>LinkedIn</span>
              <span>swayam-dani</span>
            </a>
          </li>
          <li>
            <a href="/resume">
              <span>Resume</span>
              <span>Read or download the PDF</span>
            </a>
          </li>
          <li>
            <a href={SITES.tutorials.url}>
              <span>{SITES.tutorials.label}</span>
              <span>{SITES.tutorials.blurb}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
