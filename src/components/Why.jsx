import { GraduationCap, Monitor, HeartHandshake, Sprout, ShieldCheck, Medal } from 'lucide-react'
import { Section, Reveal, Img } from './ui'
const items = [
  [GraduationCap,'Qualified & Experienced Teachers','Dedicated educators who inspire and guide every learner.','photo-1580894732444-8ecded7900cd'],
  [Monitor,'Modern Classrooms','Bright, well-equipped spaces designed for active learning.','photo-1580582932707-520aed937b7b'],
  [HeartHandshake,'Individual Student Attention','Small groups so each child is seen, heard and supported.','photo-1509062522246-3755977927d7'],
  [Sprout,'Character Building','Values, discipline and empathy woven into daily school life.','photo-1503454537195-1dcabb73ffb9'],
  [ShieldCheck,'Safe & Secure Campus','A protected environment where parents can feel at ease.','photo-1580582932707-520aed937b7b'],
  [Medal,'Academic Excellence','High standards and steady progress toward every child\'s goals.','photo-1523050854058-8df90110c9f1'],
]
export default function Why() {
  return (
    <Section id="why" eyebrow="Why Choose Us" title="Why Choose Our School?">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map(([I, t, d, photo]) => (
          <Reveal key={t}><div className="group h-full rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:bg-navy hover:shadow-xl">
            <Img src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=800&q=85`} alt="" className="-mx-7 -mt-7 mb-6 h-40 w-[calc(100%+3.5rem)] rounded-t-3xl" />
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sky/15 text-sky transition group-hover:bg-accent group-hover:text-white"><I /></span>
            <h3 className="mt-5 text-lg font-semibold text-navy group-hover:text-white">{t}</h3>
            <p className="mt-2 text-sm group-hover:text-white/80">{d}</p>
          </div></Reveal>
        ))}
      </div>
    </Section>
  )
}
