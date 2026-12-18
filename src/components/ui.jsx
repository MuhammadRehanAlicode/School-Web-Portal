import { useEffect, useRef, useState } from 'react'
export function Img({ src, alt = '', className = '', tone = 0 }) {
  const [bad, setBad] = useState(!src)
  const g = ['from-navy to-sky', 'from-sky to-navy', 'from-accent to-navy', 'from-navy to-accent']
  return bad
    ? <div role="img" aria-label={alt} className={`bg-gradient-to-br ${g[tone % 4]} ${className}`} />
    : <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className={`object-cover ${className}`} />
}
export function Reveal({ children, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { e.target.classList.add('in'); io.disconnect() } }, { threshold: 0.15 })
    io.observe(ref.current); return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}
export function Section({ id, eyebrow, title, children, className = '' }) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl px-5">
        {title && <Reveal className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-sky">{eyebrow}</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy md:text-4xl">{title}</h2>
        </Reveal>}
        {children}
      </div>
    </section>
  )
}
export const btn = 'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky'
