import { useEffect, useState, useRef } from 'react';
import { Phone, ArrowRight, Star } from 'lucide-react';
import gsap from 'gsap';

function Hero() {
  const [temp, setTemp] = useState(18);
  const canvasRef = useRef(null);

  // Cycle the temperature value slightly for a pulsing animated feel
  useEffect(() => {
    const interval = setInterval(() => {
      setTemp(prev => (prev === 18 ? 17 : prev === 17 ? 19 : 18));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // HTML5 Cooling Particle flow lines
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Cooling particles array
    const particles = [];
    const particleCount = 25;

    // Airflow wave lines
    const waves = [
      { y: height * 0.45, length: 0.005, amplitude: 15, speed: 0.02, offset: 0 },
      { y: height * 0.5, length: 0.003, amplitude: 25, speed: 0.015, offset: Math.PI },
      { y: height * 0.55, length: 0.004, amplitude: 20, speed: 0.025, offset: Math.PI / 2 }
    ];

    class CoolingParticle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * width;
        this.y = (height * 0.4) + Math.random() * (height * 0.2);
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 1.5 + 0.5; // Drift horizontally to the right
        this.speedY = (Math.random() - 0.5) * 0.2;
        this.opacity = Math.random() * 0.4 + 0.1;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Wrap around
        if (this.x > width) {
          this.x = 0;
          this.y = (height * 0.4) + Math.random() * (height * 0.2);
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56, 189, 248, ${this.opacity})`; // Soft blue glow
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new CoolingParticle());
    }

    const drawWaves = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw horizontal flowing airflow wave lines
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 1.5;

      waves.forEach(w => {
        ctx.beginPath();
        w.offset += w.speed;
        for (let x = 0; x < width; x++) {
          const y = w.y + Math.sin(x * w.length + w.offset) * w.amplitude;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      // Draw drift particles
      particles.forEach(p => {
        p.update();
        p.draw();
      });

      animationId = requestAnimationFrame(drawWaves);
    };

    drawWaves();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const headline = "Professional Air Conditioning Solutions That Keep Every Space Comfortable.";
  
  return (
    <section className="hero" id="hero" style={{ overflow: 'hidden', background: '#ffffff', position: 'relative' }}>
      
      {/* Animated Mesh Gradients & Spotlights */}
      <div className="hero-mesh-bg"></div>
      <div className="hero-gradient-blob blob-1"></div>
      <div className="hero-gradient-blob blob-2"></div>

      {/* HTML5 Cooling Airflow Canvas */}
      <canvas 
        ref={canvasRef} 
        className="hero-cooling-canvas" 
        style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', width: '100%', height: '100%' }}
      ></canvas>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="hero-split-grid">
          
          {/* Left Column Content */}
          <div className="hero-left">
            <div className="hero-badge reveal-blur" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span>⭐</span> Authorized Voltas Service Centre
            </div>
            
            {/* Split character headline for staggered entry */}
            <h1 className="hero-title-trigger">
              {headline.split('').map((char, index) => (
                <span className="char-span" key={index}>
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </h1>
            
            <p className="hero-desc-trigger" style={{ opacity: 0, transform: 'translateY(20px)' }}>
              Delivering premium AC installation, repair, servicing, maintenance, and AMC solutions across Tamil Nadu with certified technicians, genuine spare parts, and fast response times.
            </p>
            
            <div className="hero-actions-trigger" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', opacity: 0, transform: 'translateY(15px)' }}>
              <a href="#contact" className="btn-primary btn-large magnetic-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                Book Service <ArrowRight size={14} />
              </a>
              <a href="tel:+919043465405" className="btn-secondary btn-large magnetic-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={14} /> Call Now
              </a>
            </div>

            <div className="hero-trust-trigger" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '40px', fontSize: '12px', fontWeight: '500', color: 'var(--text-secondary)', opacity: 0, transform: 'translateY(10px)' }}>
              <span>• 10+ Years Experience</span>
              <span>• 5000+ Happy Customers</span>
              <span>• Genuine Spare Parts</span>
              <span>• Certified Technicians</span>
            </div>
          </div>

          {/* Right Column: Premium 3D Composition */}
          <div className="hero-right" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div className="hero-3d-composition" id="heroComposition" style={{ opacity: 0 }}>
              
              {/* Floating AC Indoor Unit */}
              <div className="composition-ac-wrapper" id="acUnit">
                <img src="/images/ac_indoor_unit.png" alt="Premium AC Unit" />
              </div>

              {/* Floating Technician Portrait */}
              <div className="composition-tech" id="techUnit">
                <img src="/images/ac_technician_hero.png" alt="Certified Technician" />
              </div>

              {/* Glass UI Card 1: Active Status */}
              <div className="glass-ui-card ui-card-active" id="uiCard1">
                <div className="pulse-dot"></div>
                <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-primary)' }}>Active Cooling</span>
              </div>

              {/* Glass UI Card 2: Temperature Pulse */}
              <div className="glass-ui-card ui-card-temp" id="uiCard2">
                <span style={{ fontSize: '9px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>System Temp</span>
                <span style={{ fontSize: '18px', fontWeight: '800', color: 'var(--accent)' }}>{temp}°C</span>
              </div>

              {/* Glass UI Card 3: Google Rating */}
              <div className="glass-ui-card ui-card-stars" id="uiCard3">
                <Star size={13} fill="#fbbf24" stroke="none" />
                <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-primary)' }}>4.9 Stars</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Scroll down mouse indicator */}
      <div className="scroll-indicator reveal" style={{ opacity: 0 }}>
        <span>Scroll Down</span>
        <div className="scroll-indicator-mouse">
          <div className="scroll-indicator-wheel"></div>
        </div>
      </div>
      
    </section>
  );
}

export default Hero;
