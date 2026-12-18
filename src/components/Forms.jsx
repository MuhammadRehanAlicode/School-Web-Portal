import { useEffect, useState } from 'react'
import { Star, ChevronLeft, ChevronRight, Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube, GraduationCap } from 'lucide-react'
import { Section, Reveal, btn } from './ui'
import { testimonials, school } from '../config'
export function Testimonials() {
  const [i, setI] = useState(0), n = testimonials.length
  useEffect(() => { const t = setInterval(() => setI(x => (x + 1) % n), 6000); return () => clearInterval(t) }, [n])
  const t = testimonials[i]
  return (
    <Section eyebrow="Testimonials" title="What Parents Say" className="bg-white"><Reveal>
      <div className="mx-auto max-w-3xl rounded-3xl bg-soft p-8 text-center md:p-12">
        <p className="mb-4 inline-block rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">Sample testimonial</p>
        <div className="flex justify-center gap-1">{[...Array(5)].map((_, k) => <Star key={k} size={20} className={k < t.r ? 'fill-accent text-accent' : 'text-slate-300'} />)}</div>
        <p key={i} className="mt-5 font-display text-xl text-navy md:text-2xl">"{t.text}"</p>
        <p className="mt-5 font-semibold text-navy">{t.name}</p><p className="text-sm">{t.cls}</p>
        <div className="mt-6 flex items-center justify-center gap-4">
          <button aria-label="Previous" onClick={() => setI((i - 1 + n) % n)} className="rounded-full bg-white p-2 shadow hover:bg-navy hover:text-white"><ChevronLeft /></button>
          {testimonials.map((_, k) => <span key={k} className={`h-2 rounded-full transition-all ${k === i ? 'w-6 bg-accent' : 'w-2 bg-slate-300'}`} />)}
          <button aria-label="Next" onClick={() => setI((i + 1) % n)} className="rounded-full bg-white p-2 shadow hover:bg-navy hover:text-white"><ChevronRight /></button>
        </div></div></Reveal></Section>
  )
}
function useForm(fields) {
  const [v, setV] = useState({}), [err, setErr] = useState({}), [done, setDone] = useState(false)
  const submit = e => {
    e.preventDefault(); const er = {}
    fields.forEach(([k, , req]) => { if (req && !(v[k] || '').trim()) er[k] = 'Required' })
    if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) er.email = 'Enter a valid email'
    if (v.phone && !/^[+\d][\d\s-]{6,}$/.test(v.phone)) er.phone = 'Enter a valid number'
    setErr(er); setDone(!Object.keys(er).length && true)
  }
  return { v, err, done, submit, set: (k, x) => setV({ ...v, [k]: x }) }
}
function Form({ fields, cta, notice }) {
  const f = useForm(fields)
  if (f.done) return <div role="status" className="rounded-2xl bg-sky/10 p-6 text-navy"><p className="font-semibold">Form validated. Thank you!</p><p className="mt-1 text-sm">{notice}</p></div>
  return (
    <form onSubmit={f.submit} noValidate className="grid gap-4 sm:grid-cols-2">
      {fields.map(([k, label, req, type, full]) => {
        const c = `w-full rounded-xl border bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-sky ${f.err[k] ? 'border-red-400' : 'border-slate-200'}`
        return <label key={k} className={full ? 'sm:col-span-2' : ''}><span className="mb-1 block text-sm font-medium text-navy">{label}{req && ' *'}</span>
          {type === 'textarea' ? <textarea rows={4} className={c} onChange={e => f.set(k, e.target.value)} /> : <input type={type || 'text'} className={c} onChange={e => f.set(k, e.target.value)} />}
          {f.err[k] && <span className="text-xs text-red-500">{f.err[k]}</span>}</label>
      })}
      <button className={`${btn} bg-accent text-white sm:col-span-2`}>{cta}</button>
    </form>
  )
}
const NOTICE = 'Demo only: this form is not connected to a backend yet, so nothing was sent or stored. Connect a service (e.g. Formspree or your own API) to receive inquiries.'
export function Admissions() {
  const fields = [['parent','Parent Name',1],['student','Student Name',1],['phone','Contact Number',1,'tel'],['email','Email Address',1,'email'],['grade','Applying Grade',1,'text',1],['message','Message',0,'textarea',1]]
  return (
    <Section id="admissions" className="bg-navy"><div className="grid gap-12 lg:grid-cols-2">
      <Reveal className="text-white"><p className="text-sm font-semibold uppercase tracking-widest text-sky">Admissions Open</p>
        <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">Give Your Child the Best Start.</h2>
        <p className="mt-5 text-white/80">Admission information: [add admission dates, requirements and fee details here]. Send us an inquiry and our team will get in touch.</p>
        <ul className="mt-6 space-y-2 text-white/90"><li className="flex gap-2"><Phone size={18} className="text-accent" />{school.phone}</li><li className="flex gap-2"><Mail size={18} className="text-accent" />{school.email}</li></ul></Reveal>
      <Reveal><div className="rounded-3xl bg-white p-6 md:p-8"><h3 className="mb-5 font-display text-xl font-bold text-navy">Admission Inquiry</h3><Form fields={fields} cta="Submit Inquiry" notice={NOTICE} /></div></Reveal>
    </div></Section>
  )
}
export function Contact() {
  const fields = [['name','Your Name',1],['email','Email',1,'email'],['message','Message',1,'textarea',1]]
  const info = [[MapPin, school.address],[Phone, school.phone],[Mail, school.email],[Clock, school.hours]]
  return (
    <Section id="contact" eyebrow="Get in Touch" title="Contact Us"><div className="grid gap-10 lg:grid-cols-2">
      <Reveal><ul className="space-y-4">{info.map(([I, t], k) => <li key={k} className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-xl bg-sky/15 text-sky"><I size={20} /></span>{t}</li>)}</ul>
        <div className="mt-6 overflow-hidden rounded-3xl bg-slate-200">{school.mapEmbed
          ? <iframe title="School location" src={school.mapEmbed} loading="lazy" className="h-64 w-full border-0" />
          : <div className="grid h-64 place-items-center text-sm text-ink/60">Google Maps embed placeholder (set mapEmbed in src/config.js)</div>}</div></Reveal>
      <Reveal><div className="rounded-3xl bg-white p-6 shadow-sm md:p-8"><Form fields={fields} cta="Send Message" notice={NOTICE} /></div></Reveal>
    </div></Section>
  )
}
export function Footer() {
  const col = (t, l) => <div><h4 className="mb-4 font-semibold text-white">{t}</h4><ul className="space-y-2 text-sm">{l.map(([a, h]) => <li key={a}><a href={h} className="hover:text-accent">{a}</a></li>)}</ul></div>
  return (
    <footer className="bg-[#10293c] pt-16 text-white/70"><div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-2 lg:grid-cols-4">
      <div><p className="flex items-center gap-2 font-display text-xl font-bold text-white"><GraduationCap className="text-accent" />{school.name}</p>
        <p className="mt-4 text-sm">[Short school description]. Inspiring young minds, building brighter futures.</p>
        <div className="mt-5 flex gap-3">{[[Facebook,'facebook'],[Instagram,'instagram'],[Youtube,'youtube']].map(([I, k]) => <a key={k} aria-label={k} href={school.social[k]} className="rounded-full bg-white/10 p-2 hover:bg-accent"><I size={18} /></a>)}</div></div>
      {col('Quick Links', [['Home','#home'],['About Us','#about'],['Admissions','#admissions'],['Contact','#contact']])}
      {col('Academics', [['Early Years','#academics'],['Primary','#academics'],['Middle School','#academics'],['Secondary','#academics']])}
      <div><h4 className="mb-4 font-semibold text-white">Contact</h4><p className="space-y-2 text-sm">{school.address}<br />{school.phone}<br />{school.email}</p></div>
    </div><p className="mt-12 border-t border-white/10 py-6 text-center text-xs">© {new Date().getFullYear()} {school.name}. All rights reserved.</p></footer>
  )
}
