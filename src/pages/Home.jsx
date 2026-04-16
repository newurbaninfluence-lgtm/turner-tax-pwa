import { Link } from 'react-router-dom'
import './Home.css'

const services = [
  { icon: '📊', title: 'Individual Tax Preparation', desc: 'Expert tax filing for individuals and families. Maximize your refund.', link: '/services' },
  { icon: '🏢', title: 'Business Tax Services', desc: 'Comprehensive tax planning for businesses, LLCs, and corporations.', link: '/services' },
  { icon: '📈', title: 'Tax Planning & Strategy', desc: 'Year-round strategic planning to minimize liabilities.', link: '/services' },
  { icon: '⚖️', title: 'IRS Representation', desc: 'Professional representation for audits and tax disputes.', link: '/services' },
  { icon: '📝', title: 'Bookkeeping Services', desc: 'Accurate record-keeping to keep your business organized.', link: '/services' },
  { icon: '💼', title: 'Accounting Services', desc: 'Full-service accounting including financial statements and payroll.', link: '/services' }
]

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">Serving Detroit Since 1993</span>
          <h1 className="hero-title">Your Financial Success Is Our Mission</h1>
          <p className="hero-subtitle">With 33 years of experience, we provide expert tax preparation, accounting, and strategic planning services you can trust.</p>
          <div className="hero-ctas">
            <Link to="/get-started" className="btn-primary">Schedule Consultation</Link>
            <Link to="/services" className="btn-secondary">Our Services</Link>
          </div>
          <div className="stats-bar">
            <div className="stat">
              <div className="stat-number">33</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat">
              <div className="stat-number">6</div>
              <div className="stat-label">Tax Professionals</div>
            </div>
            <div className="stat">
              <div className="stat-number">5000+</div>
              <div className="stat-label">Clients Served</div>
            </div>
          </div>
        </div>
      </section>

      <section className="services-preview">
        <div className="container">
          <h2>Our Services</h2>
          <p className="section-subtitle">Comprehensive tax and accounting solutions for individuals and businesses</p>
          <div className="services-grid">
            {services.map((service, idx) => (
              <Link to={service.link} key={idx} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="trust-section">
        <div className="container">
          <h2>Why Choose Turner Quality Tax?</h2>
          <div className="trust-grid">
            <div className="trust-card">
              <h3>33 Years of Excellence</h3>
              <p>Three decades of trusted service in the Detroit community</p>
            </div>
            <div className="trust-card">
              <h3>Expert Team</h3>
              <p>6 certified tax professionals dedicated to your success</p>
            </div>
            <div className="trust-card">
              <h3>Year-Round Support</h3>
              <p>We're here when you need us most, not just during tax season</p>
            </div>
            <div className="trust-card">
              <h3>Maximum Refunds</h3>
              <p>Every deduction, every credit, every time</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
