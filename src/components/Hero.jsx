import { ArrowDown, Download, MapPin } from 'lucide-react'
import { about, intro, profile } from '../data/profile'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

// The one memorable element: a profile rendered as the JSON an API would return.
function ProfilePanel() {
  const rows = [
    ['name', `"${profile.name}"`],
    ['location', `"${profile.location}"`],
    ['roles', '["Full Stack Developer", "QA Engineer"]'],
    ['focus', '["Software quality", "Cybersecurity"]'],
    ['education', `"${about.education.school}"`],
    ['github', '"paul12658"'],
  ]
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-2xl shadow-black/30">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-ok" aria-hidden="true" />
        <span className="font-mono text-xs text-muted">GET /api/developer/paul → 200 OK</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-ink sm:text-sm" aria-label="Profile summary as JSON">
        <code>
          {'{\n'}
          {rows.map(([k, v], i) => (
            <span key={k}>
              {'  '}
              <span className="text-accent">"{k}"</span>: <span className="text-muted-strong">{v}</span>
              {i < rows.length - 1 ? ',' : ''}
              {'\n'}
            </span>
          ))}
          {'}'}
          <span className="caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-accent" aria-hidden="true" />
        </code>
      </pre>
    </div>
  )
}

export default function Hero() {
  const btn =
    'inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition duration-200'
  return (
    <section id="home" aria-labelledby="hero-title" className="relative scroll-mt-20 overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="hero-glow" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
        <div className="hero-in">
          <p className="inline-flex items-center gap-2 text-sm text-muted">
            <MapPin size={16} className="text-accent" aria-hidden="true" />
            {profile.location}
          </p>
          <h1 id="hero-title" className="mt-4 font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 font-display text-xl font-medium text-accent sm:text-2xl">
            Full Stack Developer, QA Engineer, Cybersecurity Enthusiast
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-strong">{intro.headline}</p>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">{intro.summary}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className={`${btn} bg-accent text-navy hover:bg-accent-soft`}>
              View projects
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a
              href={`${import.meta.env.BASE_URL}${profile.cvFile}`}
              download
              className={`${btn} border border-line text-ink hover:border-accent hover:text-accent`}
            >
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
            <a href="#contact" className={`${btn} text-muted hover:text-ink`}>
              Contact me
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4 text-muted">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="Paul on GitHub" className="transition-colors hover:text-accent">
              <GithubIcon size={22} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Paul on LinkedIn" className="transition-colors hover:text-accent">
              <LinkedinIcon size={22} />
            </a>
          </div>
        </div>

                <div className="hero-in hero-in-late flex flex-col items-center gap-8">
          <div className="relative">
            <div className="absolute -inset-2 rounded-full bg-accent/20 blur-xl" />
            <img
              src={`${import.meta.env.BASE_URL}paul.png`}
              alt="Paul Odhiambo - Software Engineer"
              className="relative h-48 w-48 rounded-full border-4 border-accent object-cover shadow-2xl sm:h-56 sm:w-56"
            />
          </div>

          <div className="w-full">
            <ProfilePanel />
          </div>
        </div>
      </div>
    </section>
  )
}
