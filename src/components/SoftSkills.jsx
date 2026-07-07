import { useReveal } from '../hooks/useReveal'

const SOFT_SKILLS = ['Problem Solving', 'Communication', 'Leadership', 'Adaptability', 'Time Management']

const VOLUNTEERING = [
  {
    ic: '✎',
    role: 'School Student Secretary',
    org: 'The Bharat Scouts & Guides · S.V.K.N Higher Secondary School, Tiruppur',
    skill: 'Skilled in discipline',
  },
  {
    ic: '₹',
    role: 'Treasurer, SPORIX Association',
    org: 'Department of Computer Science & Design · K.S.R College of Engineering',
    skill: 'Skilled in finances and maintaining financial stability',
  },
  {
    ic: '⚽',
    role: 'Sports Coordinator',
    org: 'S.V.K.N Higher Secondary School, Tiruppur',
    skill: 'Skilled athlete and Kho-Kho player',
  },
  {
    ic: '☰',
    role: 'Class Representative',
    org: 'K.S.R College of Engineering',
    skill: 'Learned how to manage students and address their needs',
  },
  {
    ic: '◎',
    role: 'Student Placement Coordinator, CSD',
    org: 'K.S.R College of Engineering',
    skill: 'Coordinating placement activities for the department',
  },
]

function VolunteerCard({ v }) {
  const [ref, inView] = useReveal()
  return (
    <div className={`ach-card reveal ${inView ? 'in' : ''}`} ref={ref}>
      <div className="ic">{v.ic}</div>
      <div>
        <h4>{v.role}</h4>
        <div className="issuer" style={{ marginTop: 4 }}>{v.org}</div>
        <p>{v.skill}</p>
      </div>
    </div>
  )
}

export default function SoftSkills() {
  const [headRef, headIn] = useReveal()
  const [chipRef, chipIn] = useReveal()

  return (
    <section className="section" id="soft-skills" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className={`section-head reveal ${headIn ? 'in' : ''}`} ref={headRef}>
          <div className="eyebrow">Beyond the Code</div>
          <h2>Soft Skills &amp; Volunteering</h2>
          <p>Leadership and people skills built through hands-on roles in school and college.</p>
        </div>

        <div className={`skill-card reveal ${chipIn ? 'in' : ''}`} ref={chipRef}>
          <h4>Soft Skills</h4>
          <div className="chip-row">
            {SOFT_SKILLS.map((s) => (
              <span className="chip" key={s}>{s}</span>
            ))}
          </div>
        </div>

        <div className="eyebrow" style={{ marginTop: 48 }}>Volunteering &amp; Leadership</div>
        <div className="ach-row">
          {VOLUNTEERING.map((v) => (
            <VolunteerCard v={v} key={v.role} />
          ))}
        </div>
      </div>
    </section>
  )
}
