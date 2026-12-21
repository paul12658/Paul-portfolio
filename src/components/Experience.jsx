import { Briefcase } from 'lucide-react'
import { experience } from '../data/profile'
import Section from './Section'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-8">
        {experience.map((job) => (
          <li key={job.role + job.company} className="flex gap-5">
            <Briefcase className="mt-1 shrink-0 text-accent" size={24} aria-hidden="true" />
            <div>
              <h3 className="font-display text-xl font-semibold text-ink">{job.role}</h3>
              <p className="mt-1 text-muted-strong">
                {job.company} <span className="text-muted">· {job.period}</span>
              </p>
              <ul className="mt-4 max-w-prose space-y-2 text-muted">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
