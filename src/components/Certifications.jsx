import { Award } from 'lucide-react'
import { certifications } from '../data/profile'
import Section from './Section'

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications and training">
      <div className="grid gap-6 md:grid-cols-3">
        {certifications.map((g) => (
          <div key={g.group} className="rounded-xl border border-line bg-surface p-6">
            <h3 className="font-display text-lg font-semibold text-ink">{g.group}</h3>
            <ul className="mt-4 space-y-3">
              {g.items.map((item) => (
                <li key={item} className="flex gap-3 text-muted-strong">
                  <Award size={18} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
