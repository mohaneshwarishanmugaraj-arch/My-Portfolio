import { useReveal } from '../hooks/useReveal'

/** Elegant line-diamond-line divider that grows in when scrolled into view. */
export default function Hazard({ thin }) {
  const [ref, inView] = useReveal(0.5)
  return (
    <div className={`hazard ${thin ? 'thin' : ''} ${inView ? 'in' : ''}`} ref={ref}>
      <span className="line"></span>
      <span className="mark"></span>
      <span className="line"></span>
    </div>
  )
}
