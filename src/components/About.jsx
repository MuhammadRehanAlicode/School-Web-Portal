import { Target, Eye, Award } from 'lucide-react'
import { Img, Section, Reveal, btn } from './ui'
export default function About() {
  return (
    <Section id="about" className="bg-white">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-[2rem] rounded-tr-[6rem]"><Img src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=85" alt="Welcoming school campus" tone={1} className="aspect-[4/5] w-full transition duration-700 hover:scale-105" /></div>
          <div className="absolute -bottom-6 right-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl md:-right-6">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent/15 text-accent"><Award /></span>
            <div><p className="font-display text-2xl font-bold text-navy">15+</p><p className="text-xs">Years of Excellence (sample)</p></div>
          </div>
        </Reveal>
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-sky">About Our School</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy md:text-4xl">A Place Where Every Child Can Shine.</h2>
          <p className="mt-5 leading-relaxed">We believe every child carries unique potential. Our caring teachers and thoughtful environment help students grow into confident, curious and kind individuals. [Replace with your school's own story.]</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-soft p-5"><Target className="text-sky" /><h3 className="mt-3 font-semibold text-navy">Our Mission</h3><p className="mt-1 text-sm">To provide quality education that builds knowledge, character and creativity.</p></div>
            <div className="rounded-2xl bg-soft p-5"><Eye className="text-accent" /><h3 className="mt-3 font-semibold text-navy">Our Vision</h3><p className="mt-1 text-sm">To nurture responsible leaders ready for a changing world.</p></div>
          </div>
          <a href="#why" className={`${btn} mt-8 bg-navy text-white`}>Read More</a>
        </Reveal>
      </div>
    </Section>
  )
}
