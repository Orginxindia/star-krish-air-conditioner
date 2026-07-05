import { Star, ArrowRight } from 'lucide-react';

const testimonials = [
  {
    text: '"Excellent service! The technician arrived on time, diagnosed the issue quickly, and had my AC running perfectly within an hour. Very professional and affordable."',
    name: 'Rajesh Kumar',
    location: 'Homeowner, Madurai, Tamil Nadu',
  },
  {
    text: '"We\'ve been using their AMC service for our office ACs for 3 years now. Consistent quality, no complaints. They handle all 12 units across our office flawlessly."',
    name: 'Priya Venkatesh',
    location: 'Office Manager, Trichy, Tamil Nadu',
  },
  {
    text: '"Installed 5 split ACs in my new home through Star Krish. Great pricing, neat installation work, and they cleaned up everything after the job. Highly recommend!"',
    name: 'Suresh Babu',
    location: 'Residential Customer, Coimbatore, Tamil Nadu',
  },
];

// Brand variables removed - managed by Brands.jsx
// Double the testimonials for a seamless marquee scroll loop
const marqueeTestimonials = [...testimonials, ...testimonials];

function Testimonials() {
  return (
    <section className="testimonials theme-dark" id="testimonials" style={{overflow:'hidden'}}>
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">Testimonials</div>
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-desc">Real feedback from satisfied customers who trust us with their air conditioning needs.</p>
        </div>

        {/* Google Rating Badge */}
        <div className="google-rating-badge reveal">
          <div className="rating-num" style={{fontWeight:'700', fontSize:'22px'}}>4.9</div>
          <div className="google-stars">
            <Star size={16} fill="#fbbf24" stroke="none" />
            <Star size={16} fill="#fbbf24" stroke="none" />
            <Star size={16} fill="#fbbf24" stroke="none" />
            <Star size={16} fill="#fbbf24" stroke="none" />
            <Star size={16} fill="#fbbf24" stroke="none" />
          </div>
          <div className="rating-label" style={{fontSize:'12px'}}>Average Google Rating</div>
          <div className="rating-sub" style={{fontSize:'10px', textTransform:'uppercase', letterSpacing:'0.05em'}}>Customer Trusted</div>
        </div>
      </div>

      {/* Running Testimonials Marquee (CSS animation with hover-pause) */}
      <div className="marquee-container reveal" style={{marginTop:'48px', padding:'16px 0'}}>
        <div className="marquee-track marquee-track-testimonials">
          {marqueeTestimonials.map((t, i) => (
            <div className="testimonial-card glow-card card-3d" key={i} style={{
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: 'var(--radius-xl)',
              padding: '36px',
              width: '380px',
              margin: '0 12px',
              display: 'inline-block',
              verticalAlign: 'top',
              whiteSpace: 'normal',
              boxShadow: '0 4px 30px rgba(0, 0, 0, 0.2)'
            }}>
              <div className="glow-card-border"></div>
              <div className="card-3d-content">
                <div className="testimonial-stars" style={{marginBottom:'16px'}}>
                  <Star size={16} fill="#fbbf24" stroke="none" />
                  <Star size={16} fill="#fbbf24" stroke="none" />
                  <Star size={16} fill="#fbbf24" stroke="none" />
                  <Star size={16} fill="#fbbf24" stroke="none" />
                  <Star size={16} fill="#fbbf24" stroke="none" />
                </div>
                <p className="testimonial-text" style={{minHeight:'80px', fontSize:'13px', lineHeight:'1.7'}}>{t.text}</p>
                <div className="testimonial-author" style={{marginTop:'24px'}}>
                  <div>
                    <div className="testimonial-name" style={{fontWeight:'600'}}>{t.name}</div>
                    <div className="testimonial-role" style={{fontSize:'12px'}}>{t.location}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container" style={{textAlign:'center', marginTop:'40px'}} className="reveal">
        <a href="#contact" className="btn-primary magnetic-btn" style={{display:'inline-flex',alignItems:'center',gap:'8px'}}>
          View All Reviews <ArrowRight size={14} />
        </a>
      </div>

      {/* Brand logo marquee removed - managed by Brands.jsx section directly above */}
    </section>
  );
}

export default Testimonials;
