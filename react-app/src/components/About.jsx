import { CheckCircle } from 'lucide-react';

const achievements = [
  { value: '10+', label: 'Years Experience', target: 10 },
  { value: '5000+', label: 'Happy Customers', target: 5000 },
  { value: '3000+', label: 'Installations Completed', target: 3000 },
  { value: '15+', label: 'Brands Supported', target: 15 },
  { value: '98%', label: 'Satisfaction Rate', target: 98 },
];

function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-image reveal-left">
            <img src="/images/ac_technician_about.png" alt="AC Technician at work" loading="lazy" />
            <div className="about-image-overlay"></div>
            <div className="about-image-badge">
              <div className="number">10+</div>
              <div className="label">Years of Excellence</div>
            </div>
          </div>
          <div className="about-content reveal-right">
            <div className="section-label">About Us</div>
            <h2 className="section-title">Tamil Nadu's Trusted Air Conditioning Specialist</h2>
            <p className="about-text">
              Star Krish Aircondition is a trusted air conditioning service provider in Tamil Nadu, delivering professional installation, repair, maintenance, and breakdown support. The company has built a strong reputation by offering reliable services with customer satisfaction as its highest priority.
            </p>
            <div className="about-highlights">
              <div className="about-highlight-item"><CheckCircle size={16} /> Established Business</div>
              <div className="about-highlight-item"><CheckCircle size={16} /> Authorized Voltas Centre</div>
              <div className="about-highlight-item"><CheckCircle size={16} /> Experienced Technicians</div>
              <div className="about-highlight-item"><CheckCircle size={16} /> Residential &amp; Commercial</div>
              <div className="about-highlight-item"><CheckCircle size={16} /> Quality Workmanship</div>
              <div className="about-highlight-item"><CheckCircle size={16} /> Transparent Service</div>
            </div>
            <div className="about-info-grid">
              <div className="about-info-item">
                <div className="label">Business Type</div>
                <div className="value">Service Provider</div>
              </div>
              <div className="about-info-item">
                <div className="label">Legal Status</div>
                <div className="value">Partnership Firm</div>
              </div>
              <div className="about-info-item">
                <div className="label">GST</div>
                <div className="value">Registered</div>
              </div>
              <div className="about-info-item">
                <div className="label">Since</div>
                <div className="value">2017</div>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Achievement Cards (Glassmorphism & 3D Tilt) */}
        <div className="stats-grid" style={{marginTop:'72px'}}>
          {achievements.map((item, i) => (
            <div className="stat-item reveal glow-card card-3d" key={i} style={{
              background: 'var(--bg-glass)',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-lg)',
              padding: '24px',
              backdropFilter: 'blur(10px)',
            }}>
              <div className="glow-card-border"></div>
              <div className="card-3d-content">
                <div className="stat-number" data-target={item.target}>0+</div>
                <div className="stat-label" style={{fontSize:'11px'}}>{item.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
