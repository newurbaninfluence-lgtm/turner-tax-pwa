import { useState } from 'react'
import './GetStarted.css'

export default function GetStarted() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', contact_method: 'email',
    filing_status: '', dependents: 0, is_business_owner: false, is_self_employed: false,
    services: [], income_range: '',
    has_w2: '', has_1099: '', has_prior_return: '',
    preferred_date: '', preferred_time: '', notes: ''
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    if (type === 'checkbox' && name === 'services') {
      setFormData(prev => ({
        ...prev,
        services: checked
          ? [...prev.services, value]
          : prev.services.filter(s => s !== value)
      }))
    } else {
      setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value })
    }
  }

  const handleNext = () => step < 5 && setStep(step + 1)
  const handlePrev = () => step > 1 && setStep(step - 1)
  
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you! We will contact you within 24 hours.')
  }

  return (
    <div className="get-started-page">
      <div className="page-header">
        <h1>Get Started</h1>
        <p>Tell us about your tax needs - takes less than 5 minutes</p>
      </div>

      <div className="container">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${(step / 5) * 100}%` }}></div>
        </div>
        <div className="progress-steps">
          {[1,2,3,4,5].map(i => (
            <div key={i} className={`progress-step ${step >= i ? 'active' : ''}`}>
              {i}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="multi-step-form">
          {step === 1 && (
            <div className="form-step">
              <h2>Contact Information</h2>
              <div className="form-group">
                <label>Full Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Phone *</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Preferred Contact Method</label>
                <select name="contact_method" value={formData.contact_method} onChange={handleChange}>
                  <option value="email">Email</option>
                  <option value="phone">Phone</option>
                  <option value="text">Text Message</option>
                </select>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="form-step">
              <h2>Tax Situation</h2>
              <div className="form-group">
                <label>Filing Status</label>
                <select name="filing_status" value={formData.filing_status} onChange={handleChange}>
                  <option value="">Select...</option>
                  <option value="single">Single</option>
                  <option value="married_joint">Married Filing Jointly</option>
                  <option value="married_separate">Married Filing Separately</option>
                  <option value="head_of_household">Head of Household</option>
                </select>
              </div>
              <div className="form-group">
                <label>Number of Dependents</label>
                <input type="number" name="dependents" value={formData.dependents} onChange={handleChange} min="0" />
              </div>
              <div className="form-group checkbox-group">
                <label>
                  <input type="checkbox" name="is_business_owner" checked={formData.is_business_owner} onChange={handleChange} />
                  I own a business
                </label>
              </div>
              <div className="form-group checkbox-group">
                <label>
                  <input type="checkbox" name="is_self_employed" checked={formData.is_self_employed} onChange={handleChange} />
                  I am self-employed
                </label>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="form-step">
              <h2>Services Needed</h2>
              <div className="services-checklist">
                {['Individual Tax Preparation', 'Business Tax Services', 'Tax Planning', 'IRS Representation', 'Bookkeeping', 'Accounting'].map(service => (
                  <label key={service} className="checkbox-label">
                    <input type="checkbox" name="services" value={service} checked={formData.services.includes(service)} onChange={handleChange} />
                    {service}
                  </label>
                ))}
              </div>
              <div className="form-group">
                <label>Estimated Annual Income</label>
                <select name="income_range" value={formData.income_range} onChange={handleChange}>
                  <option value="">Select...</option>
                  <option value="<50k">Under $50,000</option>
                  <option value="50k-100k">$50,000 - $100,000</option>
                  <option value="100k-250k">$100,000 - $250,000</option>
                  <option value=">250k">Over $250,000</option>
                </select>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="form-step">
              <h2>Documents</h2>
              <div className="form-group">
                <label>Do you have W-2 forms?</label>
                <select name="has_w2" value={formData.has_w2} onChange={handleChange}>
                  <option value="">Select...</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  <option value="not_sure">Not Sure</option>
                </select>
              </div>
              <div className="form-group">
                <label>Do you have 1099 forms?</label>
                <select name="has_1099" value={formData.has_1099} onChange={handleChange}>
                  <option value="">Select...</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  <option value="not_sure">Not Sure</option>
                </select>
              </div>
              <div className="form-group">
                <label>Do you have your prior year tax return?</label>
                <select name="has_prior_return" value={formData.has_prior_return} onChange={handleChange}>
                  <option value="">Select...</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="form-step">
              <h2>Schedule Consultation</h2>
              <div className="form-group">
                <label>Preferred Date</label>
                <input type="date" name="preferred_date" value={formData.preferred_date} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Preferred Time</label>
                <select name="preferred_time" value={formData.preferred_time} onChange={handleChange}>
                  <option value="">Select...</option>
                  <option value="morning">Morning (9AM - 12PM)</option>
                  <option value="afternoon">Afternoon (12PM - 3PM)</option>
                  <option value="evening">Evening (3PM - 6PM)</option>
                </select>
              </div>
              <div className="form-group">
                <label>Additional Notes</label>
                <textarea name="notes" value={formData.notes} onChange={handleChange} rows="4"></textarea>
              </div>
            </div>
          )}

          <div className="form-actions">
            {step > 1 && <button type="button" onClick={handlePrev} className="btn-secondary">Previous</button>}
            {step < 5 ? (
              <button type="button" onClick={handleNext} className="btn-primary">Next</button>
            ) : (
              <button type="submit" className="btn-primary">Submit</button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
