// EDIT ME: all school-specific content lives here. Nothing below is real.
// Image slots: put URLs or /public paths in `img`; gradient fallback shows if empty.
export const school = {
  name: 'Your School Name', tagline: 'Private School',
  address: '[School address]', phone: '[Phone number]', email: '[email@school.edu]', hours: 'Mon–Fri: [opening hours]',
  mapEmbed: '', // paste Google Maps embed URL
  social: { facebook: '#', instagram: '#', youtube: '#' },
}
export const stats = [
  { n: 500, s: '+', l: 'Happy Students' }, { n: 30, s: '+', l: 'Qualified Teachers' },
  { n: 15, s: '+', l: 'Years of Excellence' }, { n: 95, s: '%', l: 'Academic Success' },
]
export const programs = [
  { t: 'Early Years / Preschool', d: 'Play-based learning that builds curiosity and confidence.', img: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=85' },
  { t: 'Primary Education', d: 'Strong foundations in literacy, numeracy and creativity.', img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85' },
  { t: 'Middle School', d: 'Critical thinking and independence in a supportive setting.', img: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=900&q=85' },
  { t: 'Secondary Education', d: 'Focused preparation for exams and future pathways.', img: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=85' },
]
export const facilities = [
  ['Modern Science Laboratories','photo-1532094349884-543bc11b234d'], ['Computer Laboratory','photo-1519389950473-47ba0277781c'],
  ['Library','photo-1507842217343-583bb7270b66'], ['Sports Ground','photo-1461896836934-ffe607ba8211'],
  ['Smart Classrooms','photo-1580582932707-520aed937b7b'], ['Activity Rooms','photo-1509062522246-3755977927d7'],
].map(([t, id]) => ({ t, img: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85` }))
export const activities = [
  ['Sports Competitions','photo-1461896836934-ffe607ba8211'], ['Science Exhibitions','photo-1532094349884-543bc11b234d'],
  ['Art & Creativity','photo-1513364776144-60967b0f800f'], ['Cultural Events','photo-1506157786151-b8491531f063'],
  ['Annual Functions','photo-1501386761578-eac5c94b800a'], ['Classroom Activities','photo-1509062522246-3755977927d7'],
].map(([t, id]) => ({ t, img: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85` }))
export const testimonials = [
  { name: 'Sample Parent A', cls: 'Parent of Class 3', text: 'Sample testimonial: replace with real parent feedback.', r: 5 },
  { name: 'Sample Parent B', cls: 'Parent of Class 6', text: 'Sample testimonial: replace with real parent feedback.', r: 5 },
  { name: 'Sample Parent C', cls: 'Parent of Class 9', text: 'Sample testimonial: replace with real parent feedback.', r: 4 },
]
export const news = [
  { date: '[Date]', t: 'Annual Sports Day', d: 'Sample news item. Replace with a real school event.', img: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=85' },
  { date: '[Date]', t: 'Science Exhibition Highlights', d: 'Sample news item. Replace with a real achievement.', img: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=85' },
  { date: '[Date]', t: 'Upcoming: Parent-Teacher Meeting', d: 'Sample news item. Replace with real upcoming activity.', img: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=85' },
]
