import { Link } from 'react-router-dom'
import './Services.css'

const servicesDetailed = [
  {
    title: 'Individual Tax Preparation',
    icon: '📊',
    description: 'Expert tax filing services for individuals and families. We maximize your refund while ensuring full compliance with IRS regulations.',
    features: ['Personal tax returns', 'Itemized deductions', 'Tax credit optimization', 'E-filing services', 'Refund tracking']
  },
  {
    title: 'Business Tax Services',
    icon: '🏢',
    description: 'Comprehensive tax planning and preparation for small businesses, corporations, partnerships, and LLCs.',
    features: ['Business tax returns', 'Quarterly estimates', 'Multi-state filing', 'Tax compliance', 'Entity structuring advice']
  },
  {
    title: 'Tax Planning & Strategy',
    icon: '📈',
    description: 'Year-round strategic tax planning to minimize liabilities and optimize your financial position.',
    features: ['Tax projection', 'Estimated tax planning', 'Retirement planning', 'Investment strategies', 'Year-end planning']
  },
  {
    title: 'IRS Representation',
    icon: '⚖️',
    description: 'Professional representation for audits, appeals, collections, and tax dispute resolution.',
    features: ['Audit defense', 'Appeals support', 'Payment plans', 'Offer in compromise', 'Penalty abatement']
  },
  {
    title: 'Bookkeeping Services',
    icon: '📝',
    description: 'Accurate record-keeping and financial management to keep your business organized and compliant.',
    features: ['Monthly reconciliation', 'Expense tracking', 'Accounts payable/receivable', 'Bank reconciliation', 'Financial reports']
  },
  {
    title: 'Accounting Services',
    icon: '💼',
    description: 'Full-service accounting including financial statements, payroll, and QuickBooks support.',
    features: ['Financial statements', 'Payroll processing', 'QuickBooks setup', 'Cash flow management', 'Budget planning']
  }
]

export default function Services() {
  return (
    <div className="services-page">
      <div className="page-header">
        <h1>Our Services</h1>
        <p>Comprehensive tax and accounting solutions tailored to your needs</p>
      </div>

      <div className="container">
        <div className="services-detailed">
          {servicesDetailed.map((service, idx) => (
            <div key={idx} className="service-detail-card">
              <div className="service-detail-icon">{service.icon}</div>
              <h2>{service.title}</h2>
              <p className="service-detail-desc">{service.description}</p>
              <h3>What's Included:</h3>
              <ul className="service-features">
                {service.features.map((feature, i) => (
                  <li key={i}>✓ {feature}</li>
                ))}
              </ul>
              <Link to="/get-started" className="service-cta">Get Started →</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
