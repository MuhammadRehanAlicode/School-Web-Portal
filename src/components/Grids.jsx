import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Img, Section, Reveal } from './ui'
import { programs, facilities, activities, stats, news } from '../config'
export function Academics() {
  return (
    <Section id="academics" eyebrow="Academics" title="Academic Programs" className="bg-white">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {programs.map((p, i) => <Reveal key={p.t}><article className="group overflow-hidden rounded-3xl bg-soft shadow-sm transition hover:shadow-xl">
          <div className="overflow-hidden"><Img src={p.img} alt={p.t} tone={i} className="aspect-[4/3] w-full transition duration-700 group-hover:scale-110" /></div>
          <div className="p-6"><h3 className="font-semibold text-navy">{p.t}</h3><p className="mt-2 text-sm">{p.d}</p>
            <a href="#admissions" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">Learn More <ArrowRight size={16} /></a></div>
        </article></Reveal>)}
      </div>
    </Section>
  )
}
function Tiles({ id, eyebrow, title, list, cls }) {
  return (
    <Section id={id} eyebrow={eyebrow} title={title} className={cls}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((f, i) => <Reveal key={f.t}><div className="group relative overflow-hidden rounded-3xl">
          <Img src={f.img} alt={f.t} tone={i + 1} className="aspect-[4/3] w-full transition duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 flex items-end bg-gradient-to-t from-navy/85 to-transparent p-6 transition group-hover:from-navy/95">
            <h3 className="font-display text-xl font-semibold text-white">{f.t}</h3></div>
        </div></Reveal>)}
      </div>
    </Section>
  )
}
export const Facilities = () => <Tiles id="facilities" eyebrow="Campus" title="Our Facilities" list={facilities} />
export const Gallery = () => <Tiles id="gallery" eyebrow="Student Life" title="Student Life & Activities" list={activities} cls="bg-white" />
function Counter({ n, s }) {
  const ref = useRef(null), [v, setV] = useState(0)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect(); const t0 = performance.now()
      const tick = t => { const p = Math.min((t - t0) / 1600, 1); setV(Math.round(n * (1 - (1 - p) ** 3))); if (p < 1) requestAnimationFrame(tick) }
      requestAnimationFrame(tick)
    }); io.observe(ref.current); return () => io.disconnect()
  }, [n])
  return <span ref={ref}>{v}{s}</span>
}
export function Stats() {
  return (
    <section className="bg-navy py-16"><div className="mx-auto grid max-w-7xl gap-8 px-5 text-center sm:grid-cols-2 lg:grid-cols-4">
      {stats.map(s => <div key={s.l}><p className="font-display text-5xl font-bold text-accent"><Counter {...s} /></p><p className="mt-2 text-white/80">{s.l}</p></div>)}
    </div></section>
  )
}
export function Principal() {
  return (
    <Section id="principal" className="bg-white"><div className="grid items-center gap-12 lg:grid-cols-5">
      <Reveal className="lg:col-span-2"><Img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85" alt="School educator portrait" tone={2} className="aspect-[4/5] w-full rounded-[2rem]" /></Reveal>
      <Reveal className="lg:col-span-3">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky">Principal's Message</p>
        <blockquote className="mt-3 font-display text-2xl leading-snug text-navy md:text-3xl">"Education is not only about marks, it is about shaping character and curiosity." <span className="text-sm font-sans text-ink/60">(sample text)</span></blockquote>
        <p className="mt-5">[Replace with the principal's real message to parents and students.]</p>
        <p className="mt-6 font-display text-3xl italic text-accent">Principal</p>
        <p className="font-semibold text-navy">[Principal Name], Principal</p>
      </Reveal></div></Section>
  )
}
export function News() {
  return (
    <Section id="news" eyebrow="Updates" title="Latest News & Events"><div className="grid gap-6 md:grid-cols-3">
      {news.map((n, i) => <Reveal key={n.t}><article className="group overflow-hidden rounded-3xl bg-white shadow-sm transition hover:shadow-xl">
        <div className="overflow-hidden"><Img src={n.img} alt={n.t} tone={i} className="aspect-[16/10] w-full transition duration-700 group-hover:scale-110" /></div>
        <div className="p-6"><p className="text-xs font-semibold text-sky">{n.date}</p><h3 className="mt-1 font-semibold text-navy">{n.t}</h3><p className="mt-2 text-sm">{n.d}</p>
          <a href="#contact" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">Read More <ArrowRight size={16} /></a></div>
      </article></Reveal>)}</div></Section>
  )
}
