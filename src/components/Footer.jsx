import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="footer-logo">
              <div className="logo-icon">
                <span className="logo-t">T</span>
                <span className="logo-q">Q</span>
              </div>
              <div className="logo-text">Turner Quality Tax</div>
            </div>
            <p className="footer-desc">33 years of trusted tax and accounting services in Detroit</p>
          </div>
          
          <div className="footer-col">
            <h4>Contact</h4>
            <p>📞 313.925.7858</p>
            <p>📞 248.796.1669</p>
            <p>✉️ info@turnerqualitytaxservice.com</p>
            <p>📍 Detroit, Michigan</p>
          </div>
          
          <div className="footer-col">
            <h4>Hours</h4>
            <p>Monday - Friday: 9AM - 6PM</p>
            <p>Saturday: By Appointment</p>
            <p>Sunday: Closed</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Turner Quality Tax & Accounting Services</p>
          <p>Powered by <a href="https://newurbaninfluence.com" target="_blank" rel="noopener">New Urban Influence</a></p>
        </div>
      </div>
    </footer>
  )
}
