import { MessageCircle, FileCheck } from 'lucide-react';

const FacebookIcon = ({ style }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const InstagramIcon = ({ style }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const TwitterIcon = ({ style }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

function Footer({ onNavigate }) {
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
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('/'); window.scrollTo({top:0, behavior:'smooth'}); }} className="nav-logo" style={{marginBottom:'4px'}}>
              <div className="nav-logo-icon">SK</div>
              Star Krish <span>Aircondition</span>
            </a>
            <p>Trusted air conditioning sales, installation, repair, and maintenance service provider across Tamil Nadu since 2017. Authorized Voltas Service Centre.</p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook"><FacebookIcon style={{width:'16px',height:'16px'}} /></a>
              <a href="#" aria-label="Instagram"><InstagramIcon style={{width:'16px',height:'16px'}} /></a>
              <a href="#" aria-label="Twitter"><TwitterIcon style={{width:'16px',height:'16px'}} /></a>
              <a href="https://wa.me/919043465405" aria-label="WhatsApp"><MessageCircle style={{width:'16px',height:'16px'}} /></a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><a href="#services" onClick={(e) => handleLinkClick(e, '#services')}>AC Installation</a></li>
              <li><a href="#services" onClick={(e) => handleLinkClick(e, '#services')}>AC Repair</a></li>
              <li><a href="#services" onClick={(e) => handleLinkClick(e, '#services')}>AC Servicing</a></li>
              <li><a href="#services" onClick={(e) => handleLinkClick(e, '#services')}>Gas Refilling</a></li>
              <li><a href="/amc" onClick={(e) => { e.preventDefault(); onNavigate('/amc'); }}>AMC Plans</a></li>
              <li><a href="#services" onClick={(e) => handleLinkClick(e, '#services')}>AC Relocation</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Products</h4>
            <ul>
              <li><a href="#products" onClick={(e) => handleLinkClick(e, '#products')}>Split AC</a></li>
              <li><a href="#products" onClick={(e) => handleLinkClick(e, '#products')}>Window AC</a></li>
              <li><a href="#products" onClick={(e) => handleLinkClick(e, '#products')}>Floor Standing AC</a></li>
              <li><a href="#products" onClick={(e) => handleLinkClick(e, '#products')}>Cassette AC</a></li>
              <li><a href="#products" onClick={(e) => handleLinkClick(e, '#products')}>Inverter AC</a></li>
              <li><a href="#products" onClick={(e) => handleLinkClick(e, '#products')}>Commercial AC</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about" onClick={(e) => handleLinkClick(e, '#about')}>About Us</a></li>
              <li><a href="#why-us" onClick={(e) => handleLinkClick(e, '#why-us')}>Why Choose Us</a></li>
              <li><a href="/amc" onClick={(e) => { e.preventDefault(); onNavigate('/amc'); }}>Annual Maintenance Contract</a></li>
              <li><a href="#testimonials" onClick={(e) => handleLinkClick(e, '#testimonials')}>Reviews</a></li>
              <li><a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')}>Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Star Krish Aircondition. All rights reserved.</p>
          <div className="footer-bottom-gst">
            <FileCheck style={{width:'14px',height:'14px'}} />
            GST Registered | Partnership Firm | Est. 2017
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
