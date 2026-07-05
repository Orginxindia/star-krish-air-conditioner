import { Shield, Users, Cog, Timer, IndianRupee, Heart } from 'lucide-react';

const items = [
  { icon: Shield, title: 'Authorized Service', desc: 'Manufacturer-approved service standards to ensure your system performs exactly as designed.' },
  { icon: Users, title: 'Certified Technicians', desc: 'Highly skilled professionals trained and certified to work across all major AC brands.' },
  { icon: Cog, title: 'Genuine Spare Parts', desc: 'We use only authentic, manufacturer-approved replacement components for long-lasting reliability.' },
  { icon: Timer, title: 'Fast Response', desc: 'Quick turnaround on booking and same-day cooling support whenever possible.' },
  { icon: IndianRupee, title: 'Transparent Pricing', desc: 'Clear, honest upfront estimates with no surprise costs or hidden fees.' },
  { icon: Heart, title: 'Customer Satisfaction', desc: 'Professional, customer-first support backed by thorough post-service quality assurance checks.' },
];

function WhyUs() {
  return (
    <section className="why-us" id="why-us">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">Why Choose Us</div>
          <h2 className="section-title">Built on Trust &amp; Excellence</h2>
          <p className="section-desc">Every service we deliver reflects our commitment to manufacturer-grade quality, speed, and integrity.</p>
        </div>
        <div className="why-grid">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <div className="why-card reveal glow-card card-3d" key={i}>
                <div className="glow-card-border"></div>
                <div className="why-card-icon card-3d-content" style={{zIndex:3}}><Icon /></div>
                <div className="card-3d-content" style={{zIndex:3}}>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyUs;
