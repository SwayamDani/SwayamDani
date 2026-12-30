import Image from 'next/image'
import Link from 'next/link'
import { projectColor } from './home/palette'
import ProjectDiagram, { hasDiagram } from './ProjectDiagram'

function Fact({ label, children }) {
  return (
    <div className="grid grid-cols-[6rem_1fr] gap-4 border-b border-rule py-3">
      <dt className="font-medium">{label}</dt>
      <dd className="min-w-0 text-ink/80">{children}</dd>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <section className="border-t border-rule pt-6">
      <h2 className="text-2xl font-medium tracking-tight">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

function Rows({ section, numbered = false }) {
  const List = numbered ? 'ol' : 'ul'
  return (
    <Section title={section.title}>
      <List>
        {section.steps.map((step, i) => (
          <li key={step.label} className="grid gap-x-6 gap-y-1 border-t border-rule py-4 sm:grid-cols-3">
            <h3 className="font-medium">
              {numbered && <span className="label mr-3">{i + 1}</span>}
              {step.label}
            </h3>
            <p className="text-ink/80 sm:col-span-2">{step.detail}</p>
          </li>
        ))}
      </List>
    </Section>
  )
}

function Figures({ section }) {
  return (
    <Section title={section.title}>
      <dl>
        {section.steps.map(({ label, detail }) => (
          <div key={label} className="grid items-baseline gap-x-6 gap-y-1 border-t border-rule py-4 sm:grid-cols-3">
            <dt className="display text-2xl !leading-tight">{label}</dt>
            <dd className="text-ink/80 sm:col-span-2">{detail}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

function Statements({ section }) {
  return (
    <Section title={section.title}>
      <ul className="max-w-[62ch] space-y-3 text-lg">
        {section.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </Section>
  )
}

export default function CaseStudy({ project, nextProject }) {
  return (
    <article style={{ '--accent': projectColor(project.slug) }}>
      <header className="shell pb-10 pt-10 lg:pb-16 lg:pt-16">
        <a href="/#map" className="link">
          All projects
        </a>
        <h1 className="display mt-10 max-w-[16ch] text-[clamp(2.125rem,7vw,6.5rem)]">{project.title}</h1>
        <p className="mt-6 max-w-[40ch] text-[clamp(1.25rem,2vw,1.75rem)] leading-snug">{project.tagline}</p>
      </header>

      <div className="border-t border-rule">
        <div className="shell grid gap-10 py-10 lg:grid-cols-12 lg:gap-6 lg:py-16">
          <dl className="lg:sticky lg:top-22 lg:col-span-4 lg:mr-10 lg:self-start">
            {project.dates && <Fact label="Dates">{project.dates}</Fact>}
            <Fact label="Stack">{project.tech.join(', ')}</Fact>
            {project.demoUrl && (
              <Fact label="Live">
                <a href={project.demoUrl} className="link break-words">
                  {new URL(project.demoUrl).hostname}
                </a>
              </Fact>
            )}
            <Fact label="Source">
              {project.github ? (
                <a href={project.github} className="link">
                  GitHub
                </a>
              ) : (
                'Private'
              )}
            </Fact>
            {project.blogUrl && (
              <Fact label="Writeup">
                <a href={project.blogUrl} className="link">
                  {project.blogLabel || 'Read'}
                </a>
              </Fact>
            )}
          </dl>

          <div className="min-w-0 space-y-16 lg:col-span-8">
            <p className="max-w-[62ch] text-xl leading-normal">{project.description}</p>

            {project.screenshot && (
              <Image
                src={project.screenshot}
                alt={`${project.title} screenshot`}
                width={961}
                height={586}
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="h-auto w-full border border-rule"
                priority
              />
            )}

            {hasDiagram(project.slug) && <ProjectDiagram project={project} />}

            <Section title={project.origin.title}>
              <div className="max-w-[62ch] space-y-4 text-lg">
                {project.origin.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Section>

            {project.walkthrough && <Rows section={project.walkthrough} numbered />}
            <Rows section={project.process} />
            {project.decisions && <Rows section={project.decisions} />}
            {project.figures && <Figures section={project.figures} />}
            <Statements section={project.outcomes} />
            {project.limits && <Statements section={project.limits} />}
          </div>
        </div>
      </div>

      {nextProject && (
        <Link
          href={`/projects/${nextProject.slug}`}
          className="block border-t border-rule transition-colors duration-150 ease-snap hover:bg-ink hover:text-paper"
        >
          <span className="shell block py-10 lg:py-16">
            Next project
            <span className="display mt-4 block text-[clamp(1.75rem,5vw,4.5rem)]">{nextProject.title}</span>
          </span>
        </Link>
      )}
    </article>
  )
}
