import { Users, Building2, Trophy } from 'lucide-react'
import { btn, Img } from './ui'
const cards = [[Users,'Experienced Faculty'],[Building2,'Modern Learning Environment'],[Trophy,'Student Success']]
export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <Img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2000&q=85" alt="Students learning together in a bright classroom" className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/75 to-navy/30" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-32">
        <div className="max-w-2xl animate-[fadeUp_.9s_ease_both]">
          <h1 className="font-display text-4xl font-bold leading-tight text-white md:text-6xl">Inspiring Young Minds, Building Brighter Futures.</h1>
          <p className="mt-6 text-lg text-white/85">Quality education that nurtures creativity, discipline and the confidence every child needs for future success.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#about" className={`${btn} bg-white text-navy`}>Explore Our School</a>
            <a href="#admissions" className={`${btn} bg-accent text-white`}>Apply for Admission</a>
          </div>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-3 lg:max-w-3xl">
          {cards.map(([I, t]) => <div key={t} className="flex items-center gap-3 rounded-2xl bg-white/15 p-4 text-white backdrop-blur-md"><I className="text-accent" /><span className="text-sm font-semibold">{t}</span></div>)}
        </div>
      </div>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}`}</style>
    </section>
  )
}
