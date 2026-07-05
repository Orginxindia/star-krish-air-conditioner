function MobileMenu({ onClose }) {
  return (
    <div className="mobile-menu" id="mobileMenu">
      <a href="#about" onClick={onClose}>About</a>
      <a href="#services" onClick={onClose}>Services</a>
      <a href="#products" onClick={onClose}>Products</a>
      <a href="#process" onClick={onClose}>Process</a>
      <a href="#testimonials" onClick={onClose}>Reviews</a>
      <a href="#faq" onClick={onClose}>FAQ</a>
      <a href="#contact" onClick={onClose}>Contact</a>
      <div className="mobile-menu-cta">
        <a href="tel:+919043465405" className="btn-secondary" style={{textAlign:'center'}}>Call +91 90434 65405</a>
        <a href="#contact" className="btn-primary" style={{textAlign:'center'}} onClick={onClose}>Book Service</a>
      </div>
    </div>
  );
}

export default MobileMenu;
