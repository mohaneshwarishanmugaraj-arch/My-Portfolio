import { useRotatingText } from '../hooks/useRotatingText'
import { useCounter } from '../hooks/useCounter'
import { useReveal } from '../hooks/useReveal'

const ROLES = ['Full-Stack Developer', 'AI / ML Enthusiast', 'Cloud Practitioner', 'Problem Solver']

function Stat({ target, suffix, label }) {
  const [ref, inView] = useReveal(0.6)
  const count = useCounter(target, inView)
  return (
    <div className="stat" ref={ref}>
      <b>{count}{suffix}</b>
      <span>{label}</span>
    </div>
  )
}

export default function Hero() {
  const { word, visible, fadeMs } = useRotatingText(ROLES)

  return (
    <header className="hero">
      <div className="wrap">
        <div className="hero-copy">
          <h1>
            Mohaneshwari
            <br />
            <span>Shanmugaraj</span>
          </h1>
          <div className="hero-role">
            I build things as a{' '}
            <span
              className="rotating-word"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(8px)',
                transitionDuration: `${fadeMs}ms`,
              }}
            >
              {word}
            </span>
          </div>
          <p className="hero-desc">
            Motivated Computer Science student with a strong foundation in software development, web
            technologies and applied AI — turning real problems into working, full-stack solutions.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">View Projects →</a>
            <a href="#contact" className="btn btn-ghost">Get In Touch</a>
          </div>
          <div className="hero-stats">
            <Stat target={4} suffix="+" label="Major Projects" />
            <Stat target={3} suffix="" label="Internships" />
            <Stat target={5} suffix="+" label="Certifications" />
          </div>
        </div>
      </div>
    </header>
  )
}
