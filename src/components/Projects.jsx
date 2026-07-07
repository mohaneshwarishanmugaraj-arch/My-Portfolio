import { useReveal } from '../hooks/useReveal'
import { Zoomable } from './Lightbox'
import BankingMockup from './BankingMockup'

const PROJECTS = [
  {
    num: '02 / AI + Computer Vision',
    title: 'SignBridge — Sign Language Recognition',
    desc: 'An AI-powered system that recognizes ASL gestures in real time and converts them into readable text and speech — built to bridge communication for the deaf and hard-of-hearing community.',
    highlights: [
      'Real-time gesture recognition via live camera, upload, or demo mode',
      'Sentence-building interface with text-to-speech output',
      'Achieved 96.4% model accuracy on gesture classification',
    ],
    tech: ['Python', 'TensorFlow', 'OpenCV', 'MediaPipe', 'Flask', 'NumPy'],
    link: 'https://lnkd.in/da_PmJ4e',
    reverse: true,
    images: [
      { src: '/images/signbridge_hero.jpg', alt: 'SignBridge landing page', wide: true },
      { src: '/images/signbridge_camera.jpg', alt: 'SignBridge live camera interface' },
      { src: '/images/signbridge_demo.jpg', alt: 'SignBridge demo mode recognizing letter D' },
    ],
    gridClass: 'three',
  },
  {
    num: '03 / Backend / Systems',
    title: 'LogWatch — Real-Time Log Monitoring',
    desc: 'A backend service for secure, real-time server log monitoring, built with Spring Boot and WebSockets for scalable streaming.',
    highlights: [
      'JWT-based authentication & secure RESTful APIs',
      'WebSocket-powered real-time log streaming',
      'File monitoring with append detection and offset tracking',
    ],
    tech: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'WebSocket', 'JPA / Hibernate', 'MySQL'],
    link: 'https://lnkd.in/de5wxfnH',
    reverse: false,
    images: [
      { src: '/images/logwatch_login.jpg', alt: 'LogWatch login screen' },
      { src: '/images/logwatch_register.jpg', alt: 'LogWatch register screen' },
    ],
    gridClass: '',
  },
  {
    num: '04 / AI + Healthcare',
    title: 'Myriad — AI Mental Health Care Platform',
    desc: 'An AI-powered platform closing the gap between individuals and continuous mental wellness support, combining conversational AI, mood analysis, and clinician-facing dashboards.',
    highlights: [
      'AI companion for 24/7 emotional support & CBT-informed guidance',
      'LSTM & XGBoost models for relapse-risk prediction',
      'Clinician portal with real-time risk stratification & smart alerts',
    ],
    tech: ['AI / ML', 'NLP', 'Python', 'Web Development', 'Database Design'],
    link: 'https://lnkd.in/d_TzMypQ',
    reverse: true,
    images: [
      { src: '/images/myriad_hero.jpg', alt: 'Myriad landing page' },
      { src: '/images/myriad_chat.jpg', alt: 'Myriad AI companion chat' },
      { src: '/images/myriad_modules.jpg', alt: 'Myriad core modules' },
      { src: '/images/myriad_careloop.jpg', alt: 'Myriad AI care loop' },
    ],
    gridClass: '',
  },
]

function BankingProject() {
  const [ref, inView] = useReveal()
  return (
    <div className={`project reveal ${inView ? 'in' : ''}`} ref={ref}>
      <div className="project-info">
        <span className="num">01 / Full-Stack Web App</span>
        <h3>Online Banking Management System</h3>
        <p className="desc">
          A secure banking application for account management, fund transfers, and transaction
          tracking — built end-to-end with a Spring Boot backend and a React frontend.
        </p>
        <ul className="highlights">
          <li>Secure user authentication and role-based account access</li>
          <li>Full CRUD operations for accounts and transactions</li>
          <li>RESTful services with real-time balance &amp; transaction handling</li>
        </ul>
        <div className="project-tech">
          {['Java', 'Spring Boot', 'Maven', 'MySQL', 'React.js', 'Bootstrap'].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
      <div className="project-media">
        <BankingMockup />
      </div>
    </div>
  )
}

function ProjectCard({ project }) {
  const [ref, inView] = useReveal()
  return (
    <div
      className={`project ${project.reverse ? 'reverse' : ''} reveal ${inView ? 'in' : ''}`}
      ref={ref}
    >
      <div className="project-info">
        <span className="num">{project.num}</span>
        <h3>{project.title}</h3>
        <p className="desc">{project.desc}</p>
        <ul className="highlights">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <div className="project-tech">
          {project.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="project-links">
          <a href={project.link} target="_blank" rel="noopener noreferrer">
            View on GitHub ↗
          </a>
        </div>
      </div>
      <div className="project-media">
        <div className={`media-grid ${project.gridClass}`}>
          {project.images.map((img) => (
            <Zoomable key={img.src} src={img.src} alt={img.alt} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [headRef, headIn] = useReveal()
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <div className={`section-head reveal ${headIn ? 'in' : ''}`} ref={headRef}>
          <div className="eyebrow">Projects</div>
          <h2>Things I've built</h2>
          <p>Four full-stack projects spanning fintech, accessibility, developer tooling, and mental health tech.</p>
        </div>

        <BankingProject />
        {PROJECTS.map((p) => (
          <ProjectCard project={p} key={p.title} />
        ))}
      </div>
    </section>
  )
}
