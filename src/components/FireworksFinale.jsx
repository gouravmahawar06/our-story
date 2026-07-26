import { useEffect, useRef } from "react";

const COLORS = ["#C98FA0", "#B79FBF", "#E3A8B8", "#E8BF7A", "#F2D9A8"];

function createBurst(x, y) {
  const particles = [];
  const count = 46;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const speed = Math.random() * 3.5 + 2;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      life: 1,
      decay: Math.random() * 0.012 + 0.012,
      size: Math.random() * 2 + 1.5,
    });
  }
  return particles;
}

export default function FireworksFinale() {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const bursts = [
      { x: 0.25, y: 0.3, delay: 200 },
      { x: 0.7, y: 0.22, delay: 700 },
      { x: 0.45, y: 0.35, delay: 1300 },
      { x: 0.6, y: 0.28, delay: 1900 },
      { x: 0.3, y: 0.4, delay: 2500 },
    ];

    const timers = bursts.map((b) =>
      setTimeout(() => {
        particlesRef.current.push(
          ...createBurst(b.x * canvas.width, b.y * canvas.height)
        );
      }, b.delay)
    );

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const particles = particlesRef.current;

      for (let p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045;
        p.vx *= 0.99;
        p.life -= p.decay;

        if (p.life > 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(p.life, 0);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      particlesRef.current = particles.filter((p) => p.life > 0);

      animRef.current = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      cancelAnimationFrame(animRef.current);
      timers.forEach(clearTimeout);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[40] pointer-events-none"
    />
  );
}