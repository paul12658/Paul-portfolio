// Shared wrapper: consistent spacing, anchor id and heading for every section.
export default function Section({ id, title, intro, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl border-l-2 border-accent pl-5">
          <h2 id={`${id}-title`} className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-3 text-muted">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}
