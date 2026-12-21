import { useState } from 'react'
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react'
import { profile } from '../data/profile'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import Section from './Section'

const field =
  'mt-2 w-full rounded-lg border border-line bg-navy px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-accent'

export default function Contact() {
  // status: idle | sending | success | error
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget

    if (!profile.formspreeId) {
      setStatus('error')
      setMessage('The contact form is not connected yet. Please use LinkedIn or GitHub for now.')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('success')
        setMessage('Thanks, your message has been sent. I will reply as soon as I can.')
        form.reset()
      } else {
        const data = await res.json().catch(() => ({}))
        setStatus('error')
        setMessage(data?.errors?.map((x) => x.message).join(' ') || 'Your message could not be sent. Please try again.')
      }
    } catch {
      setStatus('error')
      setMessage('Could not reach the server. Check your connection and try again.')
    }
  }

  return (
    <Section id="contact" title="Contact" intro="Have a role, a project or a question? Send me a message.">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="text-sm text-muted-strong">Your name</label>
              <input id="name" name="name" type="text" required autoComplete="name" className={field} />
            </div>
            <div>
              <label htmlFor="email" className="text-sm text-muted-strong">Your email</label>
              <input id="email" name="email" type="email" required autoComplete="email" className={field} />
            </div>
          </div>
          <div>
            <label htmlFor="subject" className="text-sm text-muted-strong">Subject</label>
            <input id="subject" name="_subject" type="text" className={field} />
          </div>
          <div>
            <label htmlFor="message" className="text-sm text-muted-strong">Message</label>
            <textarea id="message" name="message" rows={6} required className={`${field} resize-y`} />
          </div>
          {/* Honeypot field: hidden from people, filled in by spam bots. */}
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-navy transition duration-200 hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === 'sending' ? (
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />
            ) : (
              <Send size={16} aria-hidden="true" />
            )}
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>

          <div aria-live="polite" className="min-h-6">
            {status === 'success' && (
              <p className="flex items-center gap-2 text-ok">
                <CheckCircle2 size={18} aria-hidden="true" /> {message}
              </p>
            )}
            {status === 'error' && (
              <p className="flex items-center gap-2 text-danger">
                <AlertCircle size={18} aria-hidden="true" /> {message}
              </p>
            )}
          </div>
        </form>

        <div>
          <h3 className="font-display text-lg font-semibold text-ink">Elsewhere</h3>
          <ul className="mt-4 space-y-4">
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-strong transition-colors hover:text-accent">
                <LinkedinIcon size={22} /> LinkedIn
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-strong transition-colors hover:text-accent">
                <GithubIcon size={22} /> GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
          <p className="mt-8 text-sm text-muted">Based in {profile.location}.</p>
        </div>
      </div>
    </Section>
  )
}
