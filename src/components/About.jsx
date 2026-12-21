import { GraduationCap } from 'lucide-react'
import { about } from '../data/profile'
import Section from './Section'

export default function About() {
  const { education } = about
  return (
    <Section id="about" title="About me">
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div className="max-w-prose space-y-5 leading-relaxed text-muted-strong">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="space-y-8">
          <div className="rounded-xl border border-line bg-surface p-6">
            <div className="flex items-start gap-4">
              <GraduationCap className="mt-1 shrink-0 text-accent" size={24} aria-hidden="true" />
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">{education.degree}</h3>
                <p className="mt-1 text-muted-strong">{education.school}</p>
                <p className="mt-1 text-sm text-muted">{education.period}</p>
                <p className="mt-3 text-sm text-ink">{education.result}</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-ink">Technical interests</h3>
            <ul className="mt-3 space-y-2 text-muted-strong">
              {about.interests.map((i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}
