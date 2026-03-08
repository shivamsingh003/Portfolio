import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  opacity: number;
  maxOpacity: number;
  blur: number;
  life: number;
  maxLife: number;
  color: string;
}

interface PixelNoise {
  x: number;
  y: number;
  size: number;
  opacity: number;
  flickerSpeed: number;
  flickerPhase: number;
  driftY: number;
  driftX: number;
}

const PARTICLE_COUNT = 12;
const EDGE_WIDTH = 100;
const NOISE_COUNT = 20;
const COLORS = ["0, 245, 255", "0, 217, 255", "0, 200, 240"];

const DataParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const createParticle = (side: "left" | "right"): Particle => {
      const layer = Math.random();
      const edgeX = side === "left"
        ? Math.random() * EDGE_WIDTH
        : canvas.width - Math.random() * EDGE_WIDTH;
      const maxOpacity = layer < 0.3 ? 0.15 + Math.random() * 0.15 : 0.3 + Math.random() * 0.4;
      return {
        x: edgeX,
        y: canvas.height + Math.random() * 30,
        size: 0.8 + Math.random() * 2,
        speedY: 0.15 + Math.random() * 0.45,
        driftX: (Math.random() - 0.5) * 0.25,
        opacity: 0,
        maxOpacity,
        blur: layer < 0.3 ? 2 : 0,
        life: 0,
        maxLife: 350 + Math.random() * 400,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      };
    };

    const createNoise = (): PixelNoise => ({
      x: Math.random() < 0.5
        ? Math.random() * EDGE_WIDTH * 1.5
        : canvas.width - Math.random() * EDGE_WIDTH * 1.5,
      y: Math.random() * canvas.height,
      size: 1 + Math.random() * 1.5,
      opacity: 0,
      flickerSpeed: 0.02 + Math.random() * 0.04,
      flickerPhase: Math.random() * Math.PI * 2,
      driftY: -0.05 + Math.random() * -0.1,
      driftX: (Math.random() - 0.5) * 0.1,
    });

    const particles: Particle[] = [];
    for (const side of ["left", "right"] as const) {
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = createParticle(side);
        p.y = Math.random() * canvas.height;
        p.life = Math.random() * p.maxLife;
        particles.push(p);
      }
    }

    const noises: PixelNoise[] = [];
    for (let i = 0; i < NOISE_COUNT; i++) noises.push(createNoise());

    let frame = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      // Data particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y -= p.speedY;
        p.x += p.driftX + Math.sin(p.life * 0.015) * 0.2;
        p.life++;

        const progress = p.life / p.maxLife;
        const fadeIn = Math.min(progress * 6, 1);
        const fadeOut = progress > 0.65 ? Math.max(1 - (progress - 0.65) / 0.35, 0) : 1;
        p.opacity = p.maxOpacity * fadeIn * fadeOut;

        if (p.life >= p.maxLife || p.y < -10 || p.opacity <= 0) {
          const side = p.x < canvas.width / 2 ? "left" : "right";
          particles[i] = createParticle(side);
          continue;
        }

        ctx.save();
        if (p.blur > 0) ctx.filter = `blur(${p.blur}px)`;

        // Glow
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
        g.addColorStop(0, `rgba(${p.color}, ${p.opacity})`);
        g.addColorStop(0.5, `rgba(${p.color}, ${p.opacity * 0.3})`);
        g.addColorStop(1, `rgba(${p.color}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
        ctx.fill();

        // Core
        ctx.fillStyle = `rgba(${p.color}, ${p.opacity * 1.2})`;
        ctx.fillRect(p.x - p.size * 0.4, p.y - p.size * 0.4, p.size * 0.8, p.size * 0.8);

        ctx.restore();
      }

      // Pixel noise
      for (let i = 0; i < noises.length; i++) {
        const n = noises[i];
        n.y += n.driftY;
        n.x += n.driftX;
        n.flickerPhase += n.flickerSpeed;

        const flicker = Math.sin(n.flickerPhase);
        n.opacity = flicker > 0.3 ? (flicker - 0.3) * 0.15 : 0;

        if (n.y < -10 || n.y > canvas.height + 10) {
          noises[i] = createNoise();
          continue;
        }

        if (n.opacity > 0.01) {
          ctx.fillStyle = `rgba(0, 245, 255, ${n.opacity})`;
          ctx.fillRect(Math.round(n.x), Math.round(n.y), n.size, n.size);
        }
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[1] pointer-events-none"
      style={{ opacity: 0.65 }}
    />
  );
};

export default DataParticles;
