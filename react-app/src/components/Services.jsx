import { Wind, Wrench, Sparkles, FileText, Droplets, Droplet, Cpu, Move, ArrowRight } from 'lucide-react';

const premiumServices = [
  { icon: Wind, title: 'AC Installation', desc: 'Professional installation of split, window, and commercial air conditioners with optimal layout setup.' },
  { icon: Wrench, title: 'AC Repair', desc: 'Comprehensive diagnostics and quick troubleshooting for compressor, cooling, and electrical faults.' },
  { icon: Sparkles, title: 'General AC Servicing', desc: 'Complete servicing including filter cleaning, coil wash, pressure checks, and performance tuning.' },
  { icon: FileText, title: 'Annual Maintenance (AMC)', desc: 'Cost-effective annual maintenance plans to maintain peak performance and prevent costly breakdowns.' },
  { icon: Droplets, title: 'Gas Refilling', desc: 'Accurate refrigerant gas refilling with leakage testing and system pressure optimization.' },
  { icon: Droplet, title: 'Water Leakage Repair', desc: 'Expert fixing of blockages, drain tray alignment issues, and condenser pipeline leaks.' },
  { icon: Cpu, title: 'PCB & Compressor Repair', desc: 'Certified diagnosis and component-level repairs of AC control circuit boards and compressors.' },
  { icon: Move, title: 'AC Relocation', desc: 'Safe dismantling, secure transit, and professional reinstallation of your air conditioners.' },
];

function Services() {
  return (
    <section className="services theme-dark" id="services">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">Our Services</div>
          <h2 className="section-title">Premium AC Solutions</h2>
          <p className="section-desc">From installation to complex repairs, we provide end-to-end air conditioning services for residential and commercial spaces.</p>
        </div>

        <div className="services-grid">
          {premiumServices.map((service, i) => {
            const Icon = service.icon;
            return (
              <div className="service-card reveal glow-card card-3d" key={i}>
                {/* Visual border glow for premium style */}
                <div className="glow-card-border"></div>
                <div className="card-3d-content">
                  <div className="service-icon"><Icon /></div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <a href="#contact" className="service-link">
                    Learn More <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{marginTop:'56px', textAlign:'center'}} className="reveal">
          <a href="#contact" className="btn-primary btn-large magnetic-btn" style={{display:'inline-flex',alignItems:'center',gap:'8px'}}>
            Explore All Services <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Services;
