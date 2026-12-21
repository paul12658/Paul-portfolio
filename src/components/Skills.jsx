import { skillGroups } from '../data/profile'
import Section from './Section'

// Rows rather than cards: the category is the label, the tools are the content.
export default function Skills() {
  return (
    <Section id="skills" title="Skills" intro="The languages, frameworks and tools I work with.">
      <dl className="divide-y divide-line border-y border-line">
        {skillGroups.map((g) => (
          <div key={g.name} className="grid gap-3 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
            <dt className="font-display text-lg font-semibold text-ink">{g.name}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-md border border-line bg-surface px-3 py-1.5 text-sm text-muted-strong transition-colors duration-200 hover:border-accent hover:text-ink"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
