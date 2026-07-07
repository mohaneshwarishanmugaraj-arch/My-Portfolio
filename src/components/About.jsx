import { useReveal } from '../hooks/useReveal'

const EDUCATION = [
  {
    title: 'B.E. Computer Science & Design',
    meta: 'K.S.R College of Engineering, Namakkal · 2023 – Present',
    desc: 'Core coursework in software engineering, AI/ML, and full-stack development.',
  },
  {
    title: 'HSC',
    meta: 'S.V.K.N Higher Secondary School, Tiruppur · 2022 – 2023',
    desc: 'Higher secondary education, science stream.',
  },
  {
    title: 'SSLC',
    meta: 'S.V.K.N Higher Secondary School, Tiruppur · 2020 – 2021',
    desc: 'Secondary school leaving certificate.',
  },
]

export default function About() {
  const [textRef, textIn] = useReveal()
  const [lineRef, lineIn] = useReveal()
  const [headRef, headIn] = useReveal()

  return (
    <section className="section" id="about">
      <div className="wrap">
        <div className={`section-head reveal ${headIn ? 'in' : ''}`} ref={headRef}>
          <div className="eyebrow">About</div>
          <h2>A little about my journey</h2>
        </div>
        <div className="about-grid">
          <div className={`about-text reveal ${textIn ? 'in' : ''}`} ref={textRef}>
            <p>
              I'm a <strong>Computer Science and Design</strong> student who enjoys turning ideas into
              working software — from full-stack web apps to AI-driven systems. My work spans{' '}
              <strong>backend engineering with Java &amp; Spring Boot</strong>,{' '}
              <strong>modern frontend with React</strong>, and{' '}
              <strong>applied machine learning with Python</strong>.
            </p>
            <p>
              Beyond the classroom, I've interned across web development, artificial intelligence and
              data analytics, picked up an AWS certification, and shipped three independent full-stack
              projects — a banking platform, a sign-language recognition system, and an AI mental health
              companion.
            </p>
            <p>
              I care about building software that's genuinely useful — accessible, secure, and
              thoughtfully designed for the people who'll actually use it.
            </p>
          </div>
          <div className={`timeline reveal ${lineIn ? 'in' : ''}`} ref={lineRef}>
            {EDUCATION.map((e) => (
              <div className="timeline-item" key={e.title}>
                <h4>{e.title}</h4>
                <div className="meta">{e.meta}</div>
                <p>{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
