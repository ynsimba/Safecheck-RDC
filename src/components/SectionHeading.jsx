export function SectionHeading({ eyebrow, title, text, centered = false, tone = 'dark' }) {
  const isLight = tone === 'light'

  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p
        className={`mb-4 inline-flex rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em] ${
          isLight
            ? 'border border-white/35 bg-white/10 text-white'
            : 'border border-navy/20 bg-brand/20 text-navy'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl ${
          isLight ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      <p className={`mt-5 text-base leading-relaxed sm:text-lg ${isLight ? 'text-white/85' : 'text-navy/75'}`}>
        {text}
      </p>
    </div>
  )
}
