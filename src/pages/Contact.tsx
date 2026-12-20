import React from 'react';

const Contact: React.FC = () => {
  return (
    <main className="internal-content">
      <div className="cesis_container">
        <section className="page-intro">
          <h1 className="page-title">Connect with the Lab</h1>
        </section>

        <section className="contact-grid">
          <div className="contact-info">
            <div className="contact-block">
              <h3>General Inquiries</h3>
              <p>For project inquiries, collaborations, and press, please reach out.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <a href="mailto:london@anaconda.com" className="contact-link">london@anaconda.com</a>
                <a href="mailto:haifa@anaconda.com" className="contact-link">haifa@anaconda.com</a>
              </div>
            </div>
            <div className="contact-block">
              <h3>Our Studio</h3>
              <p>128 City Road, London<br />United Kingdom, EC1V 2NX</p>
            </div>
          </div>

          <div className="contact-form-wrap">
            <form id="contact-form" className="lab-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-row">
                <input type="text" placeholder="Full Name" required />
              </div>
              <div className="form-row">
                <input type="email" placeholder="Email Address" required />
              </div>
              <div className="form-row">
                <textarea placeholder="Your Message" rows={5} required></textarea>
              </div>
              <button type="submit" className="cesis_button">Send Message</button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Contact;
