import { useEffect, useState } from 'react'
import { GraduationCap, Menu, X } from 'lucide-react'
import { school } from '../config'
import { btn } from './ui'
const links = [['Home','home'],['About Us','about'],['Academics','academics'],['Admissions','admissions'],['Facilities','facilities'],['Gallery','gallery'],['Contact Us','contact']]
export default function Header() {
  const [scrolled, setScrolled] = useState(false), [open, setOpen] = useState(false)
  useEffect(() => { const f = () => setScrolled(scrollY > 40); f(); addEventListener('scroll', f); return () => removeEventListener('scroll', f) }, [])
  const solid = scrolled || open
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${solid ? 'bg-white shadow-md' : 'bg-transparent'}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <a href="#home" className={`flex items-center gap-2 font-display text-xl font-bold ${solid ? 'text-navy' : 'text-white'}`}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-white"><GraduationCap size={22} /></span>{school.name}
        </a>
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map(([l, id]) => <a key={id} href={`#${id}`} className={`text-sm font-medium hover:text-accent ${solid ? 'text-ink' : 'text-white'}`}>{l}</a>)}
          <a href="#admissions" className={`${btn} bg-accent py-2.5 text-sm text-white hover:shadow-lg`}>Apply for Admission</a>
        </nav>
        <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className={`lg:hidden ${solid ? 'text-navy' : 'text-white'}`}>{open ? <X /> : <Menu />}</button>
      </div>
      <div className={`grid overflow-hidden bg-white transition-all duration-300 lg:hidden ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="min-h-0 overflow-hidden"><div className="flex flex-col gap-1 px-5 pb-5">
          {links.map(([l, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 font-medium text-navy hover:bg-soft">{l}</a>)}
          <a href="#admissions" onClick={() => setOpen(false)} className={`${btn} mt-2 bg-accent text-white`}>Apply for Admission</a>
        </div></div>
      </div>
    </header>
  )
}
