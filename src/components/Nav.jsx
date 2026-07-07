import { useEffect, useState } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="logo">
        <span className="prompt">&gt;_</span>&nbsp;mohaneshwari<span className="cursor"></span>
      </div>
      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#internships">Internships</a></li>
        <li><a href="#certifications">Certifications</a></li>
        <li><a href="#soft-skills">Soft Skills</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <div className="nav-spacer" aria-hidden="true"></div>
    </nav>
  )
}
