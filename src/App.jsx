import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Why from './components/Why'
import { Academics, Facilities, Gallery, Stats, Principal, News } from './components/Grids'
import { Testimonials, Admissions, Contact, Footer } from './components/Forms'
export default function App() {
  return (<><Header /><main><Hero /><About /><Why /><Academics /><Facilities /><Stats /><Principal /><Gallery /><Testimonials /><Admissions /><News /><Contact /></main><Footer /></>)
}
