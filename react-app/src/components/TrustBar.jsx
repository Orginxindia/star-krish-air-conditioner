import { Clock, Shield, Users, Cog, Timer, Heart } from 'lucide-react';

function TrustBar() {
  return (
    <section className="trust-bar">
      <div className="container">
        <div className="trust-bar-inner">
          <div className="trust-item"><Clock size={18} /> 10+ Years Experience</div>
          <div className="trust-item"><Shield size={18} /> Authorized Service Centre</div>
          <div className="trust-item"><Users size={18} /> Certified Technicians</div>
          <div className="trust-item"><Cog size={18} /> Genuine Spare Parts</div>
          <div className="trust-item"><Timer size={18} /> Fast Response</div>
          <div className="trust-item"><Heart size={18} /> Customer Satisfaction</div>
        </div>
      </div>
    </section>
  );
}

export default TrustBar;
