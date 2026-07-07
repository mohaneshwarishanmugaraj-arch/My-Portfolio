import { useReveal } from '../hooks/useReveal'
import { Zoomable } from './Lightbox'

const INTERNSHIPS = [
  {
    img: '/images/cert_azhizen.jpg',
    alt: 'Azhizen Solutions internship certificate',
    role: 'Full Stack Developer Intern',
    org: 'Azhizen Solutions OPC Pvt. Ltd., Chennai',
    dur: 'Jan 2026 – Present · 6 Months',
    desc: 'Contributing to scalable web applications — building frontend components and integrating them with backend services.',
    tech: 'React.js · HTML · CSS · JavaScript · Node.js · Firebase',
  },
  {
    img: '/images/codtech_certificate.jpg',
    alt: 'CodTech IT Solutions internship certificate',
    role: 'Artificial Intelligence Intern',
    org: 'CodTech IT Solutions, Hyderabad (Remote)',
    dur: 'Mar 2025 – May 2025',
    desc: 'Gained hands-on exposure to AI fundamentals and basic machine learning model development.',
    tech: 'Python · ML Libraries · Jupyter Notebook',
  },
  {
    img: '/images/cert_oneyes.jpg',
    alt: 'OneYes Infotech Solutions internship certificate',
    role: 'Data Analytics Intern',
    org: 'OneYes Infotech Solutions Pvt. Ltd., Chennai',
    dur: 'Jun 2025 – Jul 2025',
    desc: 'Completed a data analytics internship program, working with real datasets to extract insights.',
    tech: 'Data Analytics · Python',
  },
]

function InternCard({ item }) {
  const [ref, inView] = useReveal()
  return (
    <div className={`intern-card reveal ${inView ? 'in' : ''}`} ref={ref}>
      <div className="intern-thumb">
        <Zoomable src={item.img} alt={item.alt} />
      </div>
      <div className="intern-info">
        <div className="role">{item.role}</div>
        <div className="org">{item.org}</div>
        <div className="dur">{item.dur}</div>
        <p>{item.desc}</p>
        <div className="tech-line">{item.tech}</div>
      </div>
    </div>
  )
}

export default function Internships() {
  const [headRef, headIn] = useReveal()
  return (
    <section className="section" id="internships">
      <div className="wrap">
        <div className={`section-head reveal ${headIn ? 'in' : ''}`} ref={headRef}>
          <div className="eyebrow">Experience</div>
          <h2>Internships</h2>
          <p>Hands-on experience across web development, artificial intelligence, and data analytics.</p>
        </div>
        <div className="intern-list">
          {INTERNSHIPS.map((i) => (
            <InternCard item={i} key={i.role} />
          ))}
        </div>
      </div>
    </section>
  )
}
