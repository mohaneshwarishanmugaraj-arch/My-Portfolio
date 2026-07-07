import { useReveal } from '../hooks/useReveal'

const SKILL_GROUPS = [
  { title: 'Languages', chips: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'React', 'React Native'] },
  {
    title: 'AI / ML & Backend',
    chips: ['Python', 'TensorFlow', 'FastAPI', 'Pydantic'],
    newChips: true,
    extra: ['Spring Boot', 'Maven', 'OpenCV'],
  },
  { title: 'Web Technologies', chips: ['HTML', 'CSS', 'Bootstrap', 'Tailwind CSS'] },
  { title: 'Databases', chips: ['SQL', 'MySQL', 'PostgreSQL', 'MongoDB', 'Firebase', 'Alembic'] },
  { title: 'Tools & Data Viz', chips: ['Git', 'GitHub', 'VS Code', 'Power BI', 'Tableau'] },
  { title: 'Hackathons', chips: ['Smart India Hackathon (SIH)', 'MSME Hackathon'] },
]

function SkillCard({ group }) {
  const [ref, inView] = useReveal()
  return (
    <div className={`skill-card reveal ${inView ? 'in' : ''}`} ref={ref}>
      <h4>{group.title}</h4>
      <div className="chip-row">
        {group.chips.map((c) => (
          <span className={`chip ${group.newChips ? 'new' : ''}`} key={c}>{c}</span>
        ))}
        {group.extra?.map((c) => (
          <span className="chip" key={c}>{c}</span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const [headRef, headIn] = useReveal()
  return (
    <section className="section" id="skills" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className={`section-head reveal ${headIn ? 'in' : ''}`} ref={headRef}>
          <div className="eyebrow">Skills</div>
          <h2>Tools I build with</h2>
          <p>A practical toolkit spanning backend systems, modern frontend, applied AI, and data.</p>
        </div>
        <div className="skills-grid">
          {SKILL_GROUPS.map((g) => (
            <SkillCard group={g} key={g.title} />
          ))}
        </div>
      </div>
    </section>
  )
}
