import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import CustomCursor from './components/CustomCursor';
import NoiseOverlay from './components/NoiseOverlay';
import Navbar from './components/Navbar';
import MobileMenu from './components/MobileMenu';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import About from './components/About';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Products from './components/Products';
import Brands from './components/Brands';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import Toast from './components/Toast';
import AMCPage from './pages/AMCPage';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const lenisRef = useRef(null);
  const animationFrameRef = useRef(null);
  const particleAnimationRef = useRef(null);

  // Popstate handler for custom lightweight routing
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo(0, 0);
  };

  // Close mobile menu
  function closeMobile() {
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileToggle && mobileMenu) {
      mobileToggle.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  useEffect(() => {
    // ===== LENIS SMOOTH SCROLL =====
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      smooth: true,
    });
    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      animationFrameRef.current = requestAnimationFrame(raf);
    }
    animationFrameRef.current = requestAnimationFrame(raf);

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    // ===== SCROLL PROGRESS BAR & NAVBAR SCROLL =====
    const navbar = document.getElementById('navbar');
    const handleNavScroll = () => {
      if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
      
      const bar = document.getElementById('scrollProgressBar');
      if (bar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
        bar.style.width = scrollPercent + '%';
      }
    };
    window.addEventListener('scroll', handleNavScroll);

    // ===== MOBILE MENU =====
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    const handleMobileToggle = () => {
      mobileToggle.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    };
    if (mobileToggle) mobileToggle.addEventListener('click', handleMobileToggle);

    // ===== HERO CANVAS PARTICLES =====
    const canvas = document.getElementById('heroCanvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    let particles = [];

    function resizeCanvas() {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    }
    
    if (canvas) {
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);
    }

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * (canvas ? canvas.width : 0);
        this.y = Math.random() * (canvas ? canvas.height : 0);
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.3 - 0.2;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.life = Math.random() * 200 + 100;
        this.maxLife = this.life;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life--;
        this.opacity = (this.life / this.maxLife) * 0.4;
        if (this.life <= 0 || this.x < 0 || this.x > (canvas ? canvas.width : 0) || this.y < 0 || this.y > (canvas ? canvas.height : 0)) {
          this.reset();
        }
      }
      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(14, 165, 233, ${this.opacity})`;
        ctx.fill();
      }
    }

    if (canvas && ctx) {
      for (let i = 0; i < 80; i++) {
        particles.push(new Particle());
      }

      function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
          p.update();
          p.draw();
        });
        particleAnimationRef.current = requestAnimationFrame(animateParticles);
      }
      animateParticles();
    }

    // ===== GSAP ANIMATIONS =====
    // Cinematic Hero entrance reveal timeline (1.8s - 2.2s duration overall)
    const heroTl = gsap.timeline({ delay: 0.1 });
    const hasHero = document.querySelector('.hero-title-trigger');
    if (hasHero) {
      heroTl
        .to('#heroComposition', { opacity: 1, duration: 0.5 })
        .to('.char-span', {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          stagger: 0.012,
          duration: 0.5,
          ease: 'power3.out'
        }, '-=0.2')
        .to('.hero-desc-trigger', {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power3.out'
        }, '-=0.2')
        .to('.hero-actions-trigger', {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'back.out(1.7)'
        }, '-=0.3')
        .to('.hero-trust-trigger', {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power3.out'
        }, '-=0.3')
        .fromTo('#acUnit', { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: 'elastic.out(1, 0.75)' }, '-=0.7')
        .fromTo('#techUnit', { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: 'elastic.out(1, 0.75)' }, '-=0.65')
        .fromTo('#uiCard1', { scale: 0.6, opacity: 0, y: 20 }, { scale: 1, opacity: 1, y: 0, duration: 0.7, ease: 'back.out(1.8)' }, '-=0.5')
        .fromTo('#uiCard2', { scale: 0.6, opacity: 0, y: 20 }, { scale: 1, opacity: 1, y: 0, duration: 0.7, ease: 'back.out(1.8)' }, '-=0.55')
        .fromTo('#uiCard3', { scale: 0.6, opacity: 0, y: 20 }, { scale: 1, opacity: 1, y: 0, duration: 0.7, ease: 'back.out(1.8)' }, '-=0.55')
        .to('.scroll-indicator', { opacity: 1, duration: 0.4 }, '-=0.3');
    }

    // Generic reveal animations
    function createReveal(selector, options = {}) {
      const defaults = {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
      };
      const config = { ...defaults, ...options };
      gsap.utils.toArray(selector).forEach((el) => {
        const fromVars = {
          opacity: config.opacity !== undefined ? config.opacity : 0,
          y: config.y !== undefined ? config.y : 30,
          x: config.x !== undefined ? config.x : 0,
          scale: config.scale !== undefined ? config.scale : 1,
          filter: config.filter !== undefined ? config.filter : 'none',
        };
        const toVars = {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: config.duration,
          ease: config.ease,
          stagger: config.stagger,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        };
        gsap.fromTo(el, fromVars, toVars);
      });
    }

    createReveal('.reveal');
    createReveal('.reveal-blur', { filter: 'blur(10px)', y: 20 });
    createReveal('.reveal-left', { x: -40, y: 0 });
    createReveal('.reveal-right', { x: 40, y: 0 });
    createReveal('.reveal-scale', { scale: 0.95, y: 0 });

    // Service cards stagger
    gsap.utils.toArray('.services-grid .service-card').forEach((card, i) => {
      gsap.fromTo(card, 
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
          },
          delay: (i % 3) * 0.1,
        }
      );
    });

    // Why cards stagger
    gsap.utils.toArray('.why-grid .why-card').forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
          },
          delay: (i % 2) * 0.1,
        }
      );
    });

    // ===== COUNTER ANIMATION =====
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach((num) => {
      const target = parseInt(num.getAttribute('data-target'));
      const suffix = num.textContent.replace('0', '').replace('%', '');

      ScrollTrigger.create({
        trigger: num,
        start: 'top 85%',
        onEnter: () => {
          gsap.to({ val: 0 }, {
            val: target,
            duration: 2,
            ease: 'power2.out',
            onUpdate: function () {
              const current = Math.floor(this.targets()[0].val);
              num.textContent = current.toLocaleString() + suffix;
            },
          });
        },
        once: true,
      });
    });

    // (Testimonial Swiper removed in favor of CSS running marquee)

    // ===== FAQ ACCORDION =====
    document.querySelectorAll('.faq-question').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const isActive = item.classList.contains('active');
        // Close all
        document.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('active'));
        // Open clicked if it was closed
        if (!isActive) item.classList.add('active');
      });
    });

    // ===== SCROLL TO TOP =====
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    const handleScrollTop = () => {
      if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScrollTop);

    if (scrollTopBtn) {
      scrollTopBtn.addEventListener('click', () => {
        lenis.scrollTo(0);
      });
    }

    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetEl = document.querySelector(anchor.getAttribute('href'));
        if (targetEl) {
          e.preventDefault();
          lenis.scrollTo(targetEl, { offset: -80 });
        }
      });
    });

    // ===== SCROLL TRIGGER PARALLAX =====
    if (document.querySelector('#heroComposition')) {
      // Fade out left text on scroll
      gsap.to('.hero-left', {
        y: -40,
        opacity: 0,
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom 40%',
          scrub: true
        }
      });

      // Zoom and slide composition on scroll
      gsap.to('#heroComposition', {
        scale: 0.9,
        y: -40,
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }

    // ===== FLOATING ANIMATION FOR BADGES =====
    gsap.utils.toArray('.hero-trust-item').forEach((item, i) => {
      gsap.to(item, {
        y: -5,
        duration: 2 + i * 0.3,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: i * 0.2,
      });
    });

    // ===== PREMIUM INTERACTION EFFECTS (MAGNETIC, GLOWS, 3D CARD TILTS, PARALLAX) =====
    // 1. Magnetic Buttons
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    const handleMagneticMove = (e, btn) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, { x: x * 0.35, y: y * 0.35, duration: 0.3 });
    };
    const handleMagneticLeave = (btn) => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'power3.out' });
    };
    magneticBtns.forEach(btn => {
      btn.addEventListener('mousemove', (e) => handleMagneticMove(e, btn));
      btn.addEventListener('mouseleave', () => handleMagneticLeave(btn));
    });

    // 2. 3D Tilt & Glow Cards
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

    // 3. Mouse 3D Depth parallax on Hero 3D Composition
    const heroSection = document.getElementById('hero');
    const comp = document.getElementById('heroComposition');
    const ac = document.getElementById('acUnit');
    const tech = document.getElementById('techUnit');
    const c1 = document.getElementById('uiCard1');
    const c2 = document.getElementById('uiCard2');
    const c3 = document.getElementById('uiCard3');

    const handleHeroMouseMove = (e) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const xVal = (e.clientX - width / 2) / (width / 2); // -1 to 1
      const yVal = (e.clientY - height / 2) / (height / 2); // -1 to 1

      // 3D rotation of entire composition
      gsap.to(comp, {
        rotateY: xVal * 8,
        rotateX: -yVal * 8,
        duration: 0.5,
        ease: 'power2.out'
      });

      // Multi-layered depth parallax
      gsap.to(ac, { x: xVal * 12, y: yVal * 12, duration: 0.5 });
      gsap.to(tech, { x: xVal * -8, y: yVal * -8, duration: 0.5 });
      gsap.to(c1, { x: xVal * 25, y: yVal * 25, duration: 0.5 });
      gsap.to(c2, { x: xVal * -20, y: yVal * -20, duration: 0.5 });
      gsap.to(c3, { x: xVal * 15, y: yVal * 15, duration: 0.5 });
    };

    const handleHeroMouseLeave = () => {
      gsap.to(comp, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'power2.out' });
      gsap.to([ac, tech, c1, c2, c3], { x: 0, y: 0, duration: 0.8, ease: 'power2.out' });
    };

    if (heroSection && comp) {
      heroSection.addEventListener('mousemove', handleHeroMouseMove);
      heroSection.addEventListener('mouseleave', handleHeroMouseLeave);
    }

    // ===== CLEANUP =====
    return () => {
      window.removeEventListener('scroll', handleNavScroll);
      window.removeEventListener('scroll', handleScrollTop);
      if (canvas) {
        window.removeEventListener('resize', resizeCanvas);
      }
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (particleAnimationRef.current) cancelAnimationFrame(particleAnimationRef.current);
      if (mobileToggle) mobileToggle.removeEventListener('click', handleMobileToggle);
      //
      ScrollTrigger.getAll().forEach(t => t.kill());
      if (lenis) lenis.destroy();
      heroTl.kill();

      // Cleanup interaction listeners
      magneticBtns.forEach(btn => {
        btn.removeEventListener('mousemove', (e) => handleMagneticMove(e, btn));
        btn.removeEventListener('mouseleave', () => handleMagneticLeave(btn));
      });
      glowCards.forEach(card => {
        card.removeEventListener('mousemove', (e) => handleCardMove(e, card));
        card.removeEventListener('mouseleave', () => handleCardLeave(card));
      });
      if (heroSection && comp) {
        heroSection.removeEventListener('mousemove', handleHeroMouseMove);
        heroSection.removeEventListener('mouseleave', handleHeroMouseLeave);
      }
    };
  }, [currentPath]); // Re-run effect setup on path change to re-bind elements

  return (
    <>
      <CustomCursor />
      <NoiseOverlay />
      <Navbar onNavigate={navigate} />
      <MobileMenu onClose={closeMobile} />
      
      {currentPath === '/amc' ? (
        <AMCPage onNavigate={navigate} />
      ) : (
        <>
          <Hero />
          <TrustBar />
          <About />
          <Services />
          <WhyUs />
          <Products />
          <Brands />
          <Testimonials />
          <Contact />
        </>
      )}

      <Footer onNavigate={navigate} />
      <FloatingButtons />
      <Toast />
    </>
  );
}

export default App;
