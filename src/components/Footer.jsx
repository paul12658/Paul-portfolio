import { profile } from '../data/profile'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 sm:flex-row sm:px-8">
        <p className="text-sm text-muted">
          © {year} {profile.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-5 text-muted">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition-colors hover:text-accent">
            <GithubIcon size={20} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-accent">
            <LinkedinIcon size={20} />
          </a>
          <a href="#home" className="text-sm transition-colors hover:text-accent">Back to top</a>
        </div>
      </div>
    </footer>
  )
}
