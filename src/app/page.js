import { PROJECTS } from '@/lib/projects'
import HomeExperience from './components/home/HomeExperience'

export default function Home() {
  const projects = [...PROJECTS].sort((a, b) => b.featured - a.featured || a.order - b.order)
  return <HomeExperience projects={projects} />
}
