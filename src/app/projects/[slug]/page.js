import { notFound } from 'next/navigation'
import CaseStudy from '@/app/components/CaseStudy'
import {
  getAllProjectSlugs,
  getFeaturedProjects,
  getProject,
  PROJECTS,
} from '@/lib/projects'

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return { title: 'Project not found' }
  return {
    title: `${project.title} — Case Study | Swayam Dani`,
    description: project.tagline,
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.tagline,
      url: `https://swayamdani.com/projects/${project.slug}`,
    },
  }
}

export default async function ProjectPage({ params }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const featured = getFeaturedProjects()
  const sequence = featured.length ? featured : PROJECTS
  const idx = sequence.findIndex((p) => p.slug === project.slug)
  const nextProject =
    idx >= 0 ? sequence[(idx + 1) % sequence.length] : sequence[0]
  const next =
    nextProject && nextProject.slug !== project.slug ? nextProject : null

  return <CaseStudy project={project} nextProject={next} />
}
