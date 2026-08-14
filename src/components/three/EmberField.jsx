import { useEffect, useRef } from 'react';

/**
 * Ambient canvas layer: embers drifting upward with a depth-of-field effect.
 * Particles are given a z value, so nearer ones are larger, brighter and
 * faster — a cheap parallax that reads as depth without a WebGL dependency.
 * Pauses when off-screen and respects prefers-reduced-motion.
 */
export default function EmberField({ count = 46, className = 'hero-canvas' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = null;
    let running = true;
    let particles = [];

    const COLORS = ['224,38,43', '245,180,0', '255,255,255'];

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      particles = Array.from({ length: count }, () => {
        const z = Math.random() * 0.8 + 0.2; // depth: 0.2 (far) .. 1 (near)
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          z,
          r: z * 2.6 + 0.5,
          vy: -(z * 0.42 + 0.12),
          drift: (Math.random() - 0.5) * 0.32,
          phase: Math.random() * Math.PI * 2,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        };
      });
    };

    const draw = (t) => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.y += p.vy;
        p.x += Math.sin(t / 1400 + p.phase) * p.drift;
        if (p.y < -12) {
          p.y = h + 12;
          p.x = Math.random() * w;
        }
        const alpha = 0.16 + p.z * 0.4;
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        glow.addColorStop(0, `rgba(${p.color},${alpha})`);
        glow.addColorStop(1, `rgba(${p.color},0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    seed();
    raf = requestAnimationFrame(draw);

    const onResize = () => {
      resize();
      seed();
    };
    window.addEventListener('resize', onResize);

    // Stop burning CPU when the section is scrolled away or the tab is hidden.
    const io = new IntersectionObserver(([e]) => {
      const shouldRun = e.isIntersecting && !document.hidden;
      if (shouldRun === running) return;
      running = shouldRun;
      cancelAnimationFrame(raf);
      if (running) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);

    const onVisibility = () => {
      const shouldRun = !document.hidden;
      if (shouldRun === running) return;
      running = shouldRun;
      cancelAnimationFrame(raf);
      if (running) raf = requestAnimationFrame(draw);
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      io.disconnect();
    };
  }, [count]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
