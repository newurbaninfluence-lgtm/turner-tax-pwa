import './About.css'

export default function About() {
  return (
    <div className="about-page">
      <div className="page-header">
        <h1>About Turner Quality Tax</h1>
        <p>33 years of trusted tax and accounting excellence in Detroit</p>
      </div>

      <div className="container">
        <section className="about-section">
          <h2>Our Story</h2>
          <p>Founded by Clintona Turner in 1993, Turner Quality Tax & Accounting Services has been serving the Detroit community for over three decades. What started as a one-person operation has grown into a team of six dedicated tax professionals committed to providing exceptional service and expertise.</p>
          <p>Our mission is simple: to help individuals and businesses achieve financial success through expert tax preparation, strategic planning, and comprehensive accounting services. We believe that every client deserves personalized attention and solutions tailored to their unique financial situation.</p>
        </section>

        <section className="about-section">
          <h2>Meet Our Founder</h2>
          <div className="founder-card">
            <div className="founder-image-placeholder">CT</div>
            <div className="founder-info">
              <h3>Clintona Turner</h3>
              <p className="founder-title">Owner & Founder</p>
              <p>With 33 years of experience in tax preparation and accounting, Clintona Turner has built a reputation for excellence and integrity in the Detroit community. Her commitment to client success and year-round support has made Turner Quality Tax the trusted choice for thousands of individuals and businesses.</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <h3>🎯 Expertise</h3>
              <p>33 years of tax and accounting knowledge at your service</p>
            </div>
            <div className="value-card">
              <h3>🤝 Integrity</h3>
              <p>Honest, transparent advice you can trust</p>
            </div>
            <div className="value-card">
              <h3>💡 Innovation</h3>
              <p>Modern solutions for today's tax challenges</p>
            </div>
            <div className="value-card">
              <h3>❤️ Community</h3>
              <p>Dedicated to Detroit's financial success</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Our Team</h2>
          <p>Our team of 6 certified tax professionals brings decades of combined experience to serve you. From individual tax returns to complex business accounting, we have the expertise to handle all your financial needs with precision and care.</p>
        </section>
      </div>
    </div>
  )
}
