import Nav from './components/Nav'
import ScrollProgress from './components/ScrollProgress'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Internships from './components/Internships'
import Certifications from './components/Certifications'
import SoftSkills from './components/SoftSkills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hazard from './components/Hazard'
import { LightboxProvider } from './components/Lightbox'

export default function App() {
  return (
    <LightboxProvider>
      <ScrollProgress />
      <Nav />
      <Hero />
      <Hazard />
      <About />
      <Skills />
      <Hazard thin />
      <Projects />
      <Hazard />
      <Internships />
      <Certifications />
      <Hazard thin />
      <SoftSkills />
      <Hazard thin />
      <Contact />
      <Footer />
    </LightboxProvider>
  )
}
