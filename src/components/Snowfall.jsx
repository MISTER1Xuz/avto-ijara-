import { useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Snowfall() {
  const canvasRef = useRef(null);
  const { preferences } = useAuth();
  const enabled = preferences?.snowfallEnabled !== false;

  useEffect(() => {
    if (!enabled) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const flakeCount = width < 768 ? 24 : 42;
    const flakes = Array.from({ length: flakeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 2 + Math.random() * 3.2,
      speedY: 0.4 + Math.random() * 0.75,
      drift: (Math.random() - 0.5) * 0.38,
      opacity: 0.25 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      isCrystal: idx % 3 === 0,
      rotation: Math.random() * Math.PI,
      rotSpeed: (Math.random() - 0.5) * 0.012,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const drawCrystal = (x, y, radius, angle, opacity) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = `rgba(147, 197, 253, ${opacity})`;
      ctx.lineWidth = 1.1;
      for (let i = 0; i < 3; i += 1) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(-radius, 0);
        ctx.lineTo(radius, 0);
        ctx.stroke();
      }
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.phase += 0.01;
        f.y += f.speedY;
        f.x += f.drift + Math.sin(f.phase) * 0.22;
        f.rotation += f.rotSpeed;

        if (f.y > height + 12) {
          f.y = -12;
          f.x = Math.random() * width;
        }
        if (f.x > width + 12) {
          f.x = -12;
        } else if (f.x < -12) {
          f.x = width + 12;
        }

        if (f.isCrystal) {
          drawCrystal(f.x, f.y, f.r * 1.4, f.rotation, f.opacity);
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * 0.75, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(191, 219, 254, ${f.opacity})`;
          ctx.fill();
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[35]"
    />
  );
}
