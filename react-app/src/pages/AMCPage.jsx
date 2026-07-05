import { useState, useEffect } from 'react';
import { 
  ArrowLeft, CalendarClock, TrendingUp, Shield, XCircle, 
  PiggyBank, Bolt, Send, CheckCircle, Phone, MessageSquare 
} from 'lucide-react';
import gsap from 'gsap';

const features = [
  {
    icon: CalendarClock,
    title: 'Scheduled Maintenance',
    desc: 'Regular proactive maintenance checks scheduled before and after peak summer. Includes filter cleaning, coil washing, drain tray checks, and electrical safety diagnostics.'
  },
  {
    icon: TrendingUp,
    title: 'Improved Cooling Efficiency',
    desc: 'Clean condenser and evaporator coils ensure optimal airflow and maximum heat exchange. This cools your space significantly faster and keeps your electricity bills low.'
  },
  {
    icon: Shield,
    title: 'Longer Equipment Life',
    desc: 'Proactive wear monitoring of critical components like capacitors, contactors, and fan motors prevents premature failures and extends the total life of your AC unit.'
  },
  {
    icon: XCircle,
    title: 'Reduced Breakdowns',
    desc: 'By detecting minor gas leaks, loose wiring, or compressor strain early during scheduled visits, we prevent unexpected, frustrating breakdowns in the middle of summer.'
  },
  {
    icon: PiggyBank,
    title: 'Cost Savings',
    desc: 'Avoid costly emergency repair bills. AMC subscribers receive free general servicing visits, zero diagnostic inspection fees, and substantial discounts on parts and gas.'
  },
  {
    icon: Bolt,
    title: 'Priority Support',
    desc: 'AMC members receive priority service. In the rare event of a cooling breakdown, your service request skips the queue with fast-tracked dispatching and dispatch priority.'
  }
];

function AMCPage({ onNavigate }) {
  const [showSuccess, setShowSuccess] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  // Handle Form Submission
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

  useEffect(() => {
    // Scroll to top on page mount
    window.scrollTo(0, 0);

    // Initial page entrance animation
    gsap.timeline()
      .fromTo('.amc-page-header', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
      .fromTo('.amc-page-grid .glow-card', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out' }, '-=0.4');

    // Magnetic buttons setup
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    const handleMove = (e, btn) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, { x: x * 0.35, y: y * 0.35, duration: 0.3 });
    };
    const handleLeave = (btn) => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'power3.out' });
    };
    magneticBtns.forEach(btn => {
      btn.addEventListener('mousemove', (e) => handleMove(e, btn));
      btn.addEventListener('mouseleave', () => handleLeave(btn));
    });

    // 3D Card Hover Effects
    const glowCards = document.querySelectorAll('.glow-card');
    const handleCardMove = (e, card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      if (card.classList.contains('card-3d')) {
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (centerY - y) / 10;
        const rotateY = (x - centerX) / 10;
        gsap.to(card, { rotateX: rotateX, rotateY: rotateY, duration: 0.3 });
      }
    };
    const handleCardLeave = (card) => {
      if (card.classList.contains('card-3d')) {
        gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power3.out' });
      }
    };
    glowCards.forEach(card => {
      card.addEventListener('mousemove', (e) => handleCardMove(e, card));
      card.addEventListener('mouseleave', () => handleCardLeave(card));
    });

    return () => {
      magneticBtns.forEach(btn => {
        btn.removeEventListener('mousemove', (e) => handleMove(e, btn));
        btn.removeEventListener('mouseleave', () => handleLeave(btn));
      });
      glowCards.forEach(card => {
        card.removeEventListener('mousemove', (e) => handleCardMove(e, card));
        card.removeEventListener('mouseleave', () => handleCardLeave(card));
      });
    };
  }, []);

  return (
    <div style={{ paddingTop: 'var(--nav-height)', background: 'var(--bg-primary)', minHeight: '100vh' }}>
      <div className="container" style={{ padding: '48px 24px' }}>
        
        {/* Back Link */}
        <button 
          onClick={() => onNavigate('/')}
          className="magnetic-btn"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'var(--bg-glass)',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-full)',
            padding: '8px 20px',
            fontSize: '12px',
            fontWeight: '600',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            marginBottom: '32px',
            backdropFilter: 'blur(10px)'
          }}
        >
          <ArrowLeft size={14} /> Back to Homepage
        </button>

        {/* Page Header */}
        <div className="amc-page-header" style={{ marginBottom: '56px' }}>
          <span className="section-label" style={{ display: 'inline-flex', marginBottom: '16px' }}>Annual Maintenance</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: '700', lineHeight: '1.1', color: 'var(--text-primary)', marginBottom: '20px' }}>
            Protect Your Investment with AMC
          </h1>
          <p style={{ fontSize: '16px', color: 'var(--text-secondary)', maxWidth: '720px', lineHeight: '1.7' }}>
            Our Annual Maintenance Contracts ensure your air conditioning systems receive regular professional attention, preventing costly breakdowns, preserving manufacturer-approved safety standards, and extending equipment lifespan.
          </p>
        </div>

        {/* Layout Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '48px' }} className="amc-layout-grid-container">
          <style dangerouslySetInnerHTML={{__html: `
            @media (min-width: 1024px) {
              .amc-layout-grid-container {
                grid-template-columns: 1.8fr 1.2fr !important;
              }
            }
          `}} />

          {/* Left Column: Feature Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }} className="amc-page-grid">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div className="glow-card card-3d" key={i} style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '28px',
                  boxShadow: 'var(--shadow-card)',
                  transition: 'all 0.3s ease'
                }}>
                  <div className="glow-card-border"></div>
                  <div className="card-3d-content" style={{ zIndex: 3 }}>
                    <div style={{
                      width: '44px', height: '44px',
                      background: 'var(--accent-subtle)',
                      borderRadius: 'var(--radius-md)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'var(--accent-light)',
                      marginBottom: '20px'
                    }}>
                      <Icon size={22} />
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '10px' }}>
                      {f.title}
                    </h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                      {f.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Enrollment Quote Form */}
          <div className="reveal-right">
            <div className="contact-form-card glow-card" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: '40px' }}>
              <div className="glow-card-border"></div>
              <h3 style={{ zIndex: 3, position: 'relative', marginBottom: '8px' }}>Get an AMC Quote</h3>
              <p style={{ zIndex: 3, position: 'relative', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '32px' }}>
                Tell us about your cooling systems, and we will send a customized maintenance contract quote.
              </p>
              
              <form onSubmit={handleSubmit} style={{ zIndex: 3, position: 'relative' }}>
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input type="text" id="name" name="name" placeholder="Your name" required />
                </div>
                
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input type="tel" id="phone" name="phone" placeholder="+91 XXXXX XXXXX" required />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" placeholder="your@email.com" />
                </div>

                <div className="form-group">
                  <label htmlFor="acCount">Number of AC Units *</label>
                  <select id="acCount" name="acCount" required defaultValue="1-2">
                    <option>1 – 2 Units</option>
                    <option>3 – 5 Units</option>
                    <option>6 – 10 Units</option>
                    <option>10+ Units (Commercial)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" placeholder="Provide details like AC type, location, etc..."></textarea>
                </div>

                <div className="form-actions-row" style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '8px' }}>
                  <button type="submit" className="btn-primary btn-large form-submit magnetic-btn" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <Send style={{ width: '16px', height: '16px' }} /> Submit Quote Request
                  </button>
                  <div style={{ display: 'flex', gap: '12px', justifyContent: 'stretch', width: '100%' }}>
                    <a href="tel:+919043465405" className="btn-secondary magnetic-btn" style={{ flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '14px', fontSize: '11px' }}>
                      <Phone size={13} /> Call Us
                    </a>
                    <a href="https://wa.me/919043465405?text=Hi%2C%20I%20want%20to%20know%20more%20about%20AMC%20plans." target="_blank" rel="noopener" className="btn-secondary magnetic-btn" style={{ flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '14px', fontSize: '11px' }}>
                      <MessageSquare size={13} /> WhatsApp
                    </a>
                  </div>
                </div>
              </form>
            </div>
          </div>

        </div>

      </div>

      {/* Success Modal Overlay */}
      <div className={`success-overlay ${showSuccess ? 'show' : ''}`} onClick={() => setShowSuccess(false)}>
        <div className="success-card" onClick={(e) => e.stopPropagation()}>
          <div className="success-icon-animated">
            <CheckCircle size={40} />
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: '600', marginBottom: '12px', color: 'var(--text-primary)' }}>Request Submitted!</h3>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '24px' }}>Thank you, <strong>{submittedName}</strong>. Our certified technicians will contact you shortly with your customized AMC quote.</p>
          <button className="btn-primary magnetic-btn" onClick={() => setShowSuccess(false)}>Close Window</button>
        </div>
      </div>
    </div>
  );
}

export default AMCPage;
