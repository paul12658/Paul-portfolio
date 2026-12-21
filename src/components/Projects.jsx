import { projects, profile } from '../data/profile'
import Section from './Section'
import ProjectCard from './ProjectCard'

export default function Projects() {
  return (
    <Section id="projects" title="Projects" intro="A selection of my work. More is available on my GitHub profile.">
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
      <p className="mt-10 text-muted">
        More projects are on{' '}
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4 hover:text-accent-soft">
          GitHub
        </a>
        .
      </p>
    </Section>
  )
}
