import { useReveal } from '../hooks/useReveal'

const BARS = [40, 65, 30, 80, 50, 70, 45]

export default function BankingMockup() {
  const [ref, inView] = useReveal(0.5)

  return (
    <div className="mockup" ref={ref}>
      <div className="mockup-bar">
        <span></span><span></span><span></span>
        <span className="url">secure-bank.app/dashboard</span>
      </div>
      <div className="mockup-body">
        <div className="mockup-card">
          <div className="label">Total Balance</div>
          <div className="value">₹ 4,82,340</div>
        </div>
        <div className="mockup-card">
          <div className="label">This Month</div>
          <div className="value">+ 12.4%</div>
        </div>
        <div className="mockup-card full">
          <div className="label" style={{ marginBottom: 10 }}>Recent Transactions</div>
          <div className="mockup-row"><span>Fund Transfer · Rahul K.</span><span className="amt minus">− ₹2,000</span></div>
          <div className="mockup-row"><span>Salary Credit</span><span className="amt plus">+ ₹45,000</span></div>
          <div className="mockup-row"><span>Electricity Bill</span><span className="amt minus">− ₹1,240</span></div>
        </div>
        <div className="mockup-card full">
          <div className="label">Weekly Activity</div>
          <div className="mockup-bars">
            {BARS.map((h, i) => (
              <i
                key={i}
                className={h >= 65 ? 'active' : ''}
                style={{ height: inView ? `${h}%` : '0%', transition: `height .6s cubic-bezier(.16,.84,.44,1) ${i * 80}ms` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
