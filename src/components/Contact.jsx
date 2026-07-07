import { useReveal } from '../hooks/useReveal'

export default function Contact() {
  const [ref, inView] = useReveal()

  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <div className="eyebrow" style={{ justifyContent: 'center' }}>Contact</div>
        <h2 className={`reveal ${inView ? 'in' : ''}`} ref={ref}>
          Let's build something <span>worth shipping.</span>
        </h2>
        <p className="lead reveal in">
          Open to internships and entry-level software roles. Reach out — I usually reply within a day.
        </p>

        <div className="contact-console reveal in">
          <div className="top"><span></span><span></span><span></span></div>
          <div className="body">
            <div className="line"><span className="k">$</span> whoami</div>
            <div className="line">Mohaneshwari Shanmugaraj — Full-Stack &amp; AI Developer</div>
            <div className="line"><span className="k">$</span> cat contact.txt</div>
            <div className="line">
              <b>email</b> · <a href="mailto:mohaneshwarishanmugaraj@gmail.com">mohaneshwarishanmugaraj@gmail.com</a>
            </div>
            <div className="line"><b>location</b> · Tiruppur, Tamil Nadu, India</div>
          </div>
        </div>

        <div className="contact-cta reveal in">
          <a href="mailto:mohaneshwarishanmugaraj@gmail.com" className="btn btn-primary">Send an Email →</a>
        </div>

        <div className="socials reveal in">
          <a href="https://linkedin.com/in/mohaneshwarishanmugaraj" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a href="https://github.com/mohaneshwarishanmugaraj-arch" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </div>
    </section>
  )
}
