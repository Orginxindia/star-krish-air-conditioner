import { useEffect, useRef } from 'react';
import gsap from 'gsap';

function CustomCursor() {
  const dotRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const follower = followerRef.current;
    if (!dot || !follower) return;

    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    // Show custom cursor on mouse movement
    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      dot.classList.add('visible');
      follower.classList.add('visible');

      gsap.set(dot, { x: mouseX, y: mouseY });
    };

    const onMouseLeave = () => {
      dot.classList.remove('visible');
      follower.classList.remove('visible');
    };

    // Smoothly animate follower using GSAP ticker
    const tick = () => {
      // Lerp calculations for smooth trailing
      followerX += (mouseX - followerX) * 0.15;
      followerY += (mouseY - followerY) * 0.15;

      gsap.set(follower, { x: followerX, y: followerY });
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    gsap.ticker.add(tick);

    // Mouse hover states on links and buttons
    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, select, input, textarea, .interactive-item');
      if (target) {
        dot.classList.add('hover');
        follower.classList.add('hover');
      } else {
        dot.classList.remove('hover');
        follower.classList.remove('hover');
      }
    };

    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="custom-cursor" />
      <div ref={followerRef} className="custom-cursor-follower" />
    </>
  );
}

export default CustomCursor;
