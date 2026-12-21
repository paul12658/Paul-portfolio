import { ArrowUpRight, Bug, Lock, Search } from 'lucide-react'
import { profile } from '../data/profile'
import { GithubIcon } from './BrandIcons'

const icons = { bug: Bug, lock: Lock, search: Search }

export default function ProjectCard({ project }) {
  const Icon = icons[project.icon] || Bug
  const href = project.repo || profile.github
  const label = project.repo ? 'View source' : 'Find on GitHub'
  return (
    <article
      className={`group flex flex-col rounded-xl border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/60 ${
        project.featured ? 'lg:col-span-2 lg:flex-row lg:items-center lg:gap-10 lg:p-8' : ''
      }`}
    >
      <div
        className={`grid shrink-0 place-items-center rounded-lg bg-navy text-accent ${
          project.featured ? 'mb-5 h-16 w-16 lg:mb-0 lg:h-28 lg:w-28' : 'mb-5 h-12 w-12'
        }`}
      >
        <Icon size={project.featured ? 32 : 24} aria-hidden="true" />
      </div>
      <div className="flex flex-1 flex-col">
        <p className="text-sm text-accent">{project.category}</p>
        <h3 className="mt-1 font-display text-xl font-semibold text-ink">{project.title}</h3>
        <p className="mt-3 flex-1 leading-relaxed text-muted">{project.description}</p>
        {project.tags?.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <li key={t} className="rounded bg-navy px-2 py-1 text-xs text-muted-strong">
                {t}
              </li>
            ))}
          </ul>
        )}
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
        >
          <GithubIcon size={16} />
          {label}
          <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </article>
  )
}
