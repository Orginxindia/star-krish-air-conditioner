import { Phone } from 'lucide-react';

function Navbar({ onNavigate }) {
  const handleLinkClick = (e, targetId) => {
    const isHome = window.location.pathname === '/';
    if (!isHome) {
      e.preventDefault();
      onNavigate('/');
      setTimeout(() => {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          window.scrollTo({
            top: targetEl.getBoundingClientRect().top + window.scrollY - 80,
            behavior: 'smooth'
          });
        }
      }, 150);
    }
  };

  return (
    <nav className="navbar" id="navbar">
      {/* Scroll progress indicator at top */}
      <div className="scroll-progress-bar" id="scrollProgressBar"></div>

      <div className="nav-inner">
        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('/'); window.scrollTo({top:0, behavior:'smooth'}); }} className="nav-logo magnetic-btn">
          <div className="nav-logo-icon">SK</div>
          Star Krish <span>Aircondition</span>
        </a>
        <div className="nav-links">
          <a href="#about" onClick={(e) => handleLinkClick(e, '#about')} className="magnetic-btn">About</a>
          <a href="#services" onClick={(e) => handleLinkClick(e, '#services')} className="magnetic-btn">Services</a>
          <a href="#products" onClick={(e) => handleLinkClick(e, '#products')} className="magnetic-btn">Products</a>
          <a href="/amc" onClick={(e) => { e.preventDefault(); onNavigate('/amc'); }} className="magnetic-btn">AMC Plans</a>
          <a href="#testimonials" onClick={(e) => handleLinkClick(e, '#testimonials')} className="magnetic-btn">Reviews</a>
          <a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')} className="magnetic-btn">Contact</a>
        </div>
        <div className="nav-cta">
          <a href="tel:+919043465405" className="btn-secondary magnetic-btn" style={{display:'inline-flex',alignItems:'center',gap:'8px'}}>
            <Phone style={{width:'14px',height:'14px'}} /> Call Now
          </a>
          <a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')} className="btn-primary magnetic-btn">Book Service</a>
        </div>
        <button className="mobile-toggle magnetic-btn" id="mobileToggle" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
