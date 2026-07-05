import { useState } from 'react';
import { MapPin, Phone, Clock, Send, MessageSquare, CheckCircle } from 'lucide-react';

function Contact() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();

    if (!name || !phone) return;

    setSubmittedName(name);
    setShowSuccess(true);
    form.reset();
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">Get In Touch</div>
          <h2 className="section-title">Need Fast &amp; Reliable AC Service?</h2>
          <p className="section-desc">From installation and repairs to preventive maintenance and annual service contracts, our certified technicians are ready to deliver dependable cooling solutions for your home or business.</p>
        </div>
        <div className="contact-grid">
          <div className="reveal-left">
            <div className="contact-info-list">
              <div className="contact-info-item">
                <div className="contact-info-icon"><MapPin style={{width:'20px',height:'20px'}} /></div>
                <div><div className="contact-info-label">Headquarters</div><div className="contact-info-value">Madurai, Serving All of Tamil Nadu, India</div></div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon"><Phone style={{width:'20px',height:'20px'}} /></div>
                <div><div className="contact-info-label">Phone</div><div className="contact-info-value"><a href="tel:+919043465405">+91 90434 65405</a></div></div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon"><Clock style={{width:'20px',height:'20px'}} /></div>
                <div><div className="contact-info-label">Business Hours</div><div className="contact-info-value">Monday – Saturday<br />9:00 AM – 6:00 PM</div></div>
              </div>
            </div>
            <div className="contact-map">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d250312.76977449458!2d78.01442584999999!3d9.9252007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c582b1188a35%3A0x5a7b4bae3ab8e15e!2sMadurai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Star Krish Aircondition Location"></iframe>
            </div>
          </div>
          <div className="reveal-right">
            <div className="contact-form-card glow-card">
              <div className="glow-card-border"></div>
              <h3 style={{zIndex:3, position:'relative'}}>Request a Service</h3>
              <p style={{zIndex:3, position:'relative'}}>Fill in the form below and we'll get back to you promptly.</p>
              <form id="contactForm" onSubmit={handleSubmit} style={{zIndex:3, position:'relative'}}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input type="text" id="name" name="name" placeholder="Your name" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input type="tel" id="phone" name="phone" placeholder="+91 XXXXX XXXXX" required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="your@email.com" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="service">Service Type *</label>
                    <select id="service" name="service" required defaultValue="">
                      <option value="" disabled>Select a service</option>
                      <option>AC Installation</option>
                      <option>AC Repair</option>
                      <option>AC Servicing</option>
                      <option>Gas Refilling</option>
                      <option>AMC Enquiry</option>
                      <option>Breakdown Service</option>
                      <option>AC Relocation</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" placeholder="Describe your requirement or issue..."></textarea>
                </div>
                <div className="form-actions-row" style={{display:'flex', flexDirection:'column', gap:'12px', marginTop:'8px'}}>
                  <button type="submit" className="btn-primary btn-large form-submit magnetic-btn" style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'8px'}}>
                    <Send style={{width:'16px',height:'16px'}} /> Submit Request
                  </button>
                  <div style={{display:'flex', gap:'12px', justifyContent:'stretch', width:'100%'}}>
                    <a href="tel:+919043465405" className="btn-secondary magnetic-btn" style={{flex:1, display:'inline-flex', alignItems:'center', justifyContent:'center', gap:'8px', padding:'14px'}}>
                      <Phone size={14} /> Call Now
                    </a>
                    <a href="https://wa.me/919043465405?text=Hi%2C%20I%20need%20AC%20service." target="_blank" rel="noopener" className="btn-secondary magnetic-btn" style={{flex:1, display:'inline-flex', alignItems:'center', justifyContent:'center', gap:'8px', padding:'14px'}}>
                      <MessageSquare size={14} /> WhatsApp
                    </a>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal Overlay (Lottie-style checkmark success pop) */}
      <div className={`success-overlay ${showSuccess ? 'show' : ''}`} onClick={() => setShowSuccess(false)}>
        <div className="success-card" onClick={(e) => e.stopPropagation()}>
          <div className="success-icon-animated">
            <CheckCircle size={40} />
          </div>
          <h3 style={{fontFamily:'var(--font-display)', fontSize:'24px', fontWeight:'600', marginBottom:'12px', color:'var(--text-primary)'}}>Request Submitted!</h3>
          <p style={{fontSize:'14px', color:'var(--text-secondary)', marginBottom:'24px'}}>Thank you, <strong>{submittedName}</strong>. Our certified technicians will contact you shortly to schedule your AC service.</p>
          <button className="btn-primary magnetic-btn" onClick={() => setShowSuccess(false)}>Close Window</button>
        </div>
      </div>
    </section>
  );
}

export default Contact;
