import { useReveal } from '../hooks/useReveal'
import { Zoomable } from './Lightbox'

const CERTS = [
  {
    img: '/images/cert_aws.jpg',
    alt: 'AWS Certified Cloud Practitioner certificate',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'Issued Apr 2026 · Valid till Apr 2029',
  },
  {
    img: '/images/cert_boardinfinity.jpg',
    alt: 'Data Science for Beginners certificate',
    title: 'Data Science for Beginners',
    issuer: 'Board Infinity',
    date: 'Issued Apr 2026',
  },
  {
    img: '/images/cert_infosys_c.jpg',
    alt: 'Programming in C certificate',
    title: 'Programming in C',
    issuer: 'Infosys Springboard',
    date: 'Mar 15, 2025',
  },
  {
    img: '/images/cert_skillup_ml.jpg',
    alt: 'Machine Learning certificate',
    title: 'Machine Learning',
    issuer: 'Simplilearn SkillUp',
    date: 'Mar 23, 2025',
  },
  {
    img: '/images/cert_googlecloud_genai.jpg',
    alt: 'Introduction to Generative AI certificate',
    title: 'Introduction to Generative AI',
    issuer: 'Google Cloud · Simplilearn',
    date: 'Aug 2, 2025',
  },
  {
    img: '/images/cert_iaspire.jpg',
    alt: 'Accenture Go for Gold iAspire certificate',
    title: 'Go for Gold — Gold Level',
    issuer: 'Accenture iAspire',
    date: 'Dec 2025',
  },
]

const BADGES = [
  { t: 'Cloud Computing', d: 'NPTEL Swayam, IIT Kharagpur · 12 Weeks' },
]

const ACHIEVEMENTS = [
  { ic: '★', title: 'Rajya Puraskar Award', desc: 'Bharat Scouts & Guides — state-level recognition for leadership and community service.' },
]

function CertCard({ c }) {
  const [ref, inView] = useReveal()
  return (
    <div className={`cert-card reveal ${inView ? 'in' : ''}`} ref={ref}>
      <div className="cert-img">
        <Zoomable src={c.img} alt={c.alt} />
      </div>
      <div className="cert-body">
        <h4>{c.title}</h4>
        <div className="issuer">{c.issuer}</div>
        <div className="date">{c.date}</div>
      </div>
    </div>
  )
}

export default function Certifications() {
  const [headRef, headIn] = useReveal()
  const [badgeRef, badgeIn] = useReveal()
  const [achRef, achIn] = useReveal()

  return (
    <section className="section" id="certifications" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className={`section-head reveal ${headIn ? 'in' : ''}`} ref={headRef}>
          <div className="eyebrow">Credentials</div>
          <h2>Certifications &amp; Achievements</h2>
          <p>Continuous learning across cloud, AI, and data.</p>
        </div>

        <div className="cert-grid">
          {CERTS.map((c) => (
            <CertCard c={c} key={c.title} />
          ))}
        </div>

        <div className={`badge-strip reveal ${badgeIn ? 'in' : ''}`} ref={badgeRef}>
          {BADGES.map((b) => (
            <div className="badge-chip" key={b.t}>
              <span className="dot"></span>
              <div>
                <span className="t">{b.t}</span>
                <span className="d">{b.d}</span>
              </div>
            </div>
          ))}
        </div>

        <div className={`ach-row reveal ${achIn ? 'in' : ''}`} ref={achRef}>
          {ACHIEVEMENTS.map((a) => (
            <div className="ach-card" key={a.title}>
              <div className="ic">{a.ic}</div>
              <div>
                <h4>{a.title}</h4>
                <p>{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
