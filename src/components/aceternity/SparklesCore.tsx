// ============================================
// LoveStory — Aceternity SparklesCore Component
// ============================================

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  opacity: number;
}

interface SparklesCoreProps {
  className?: string;
  background?: string;
  minSize?: number;
  maxSize?: number;
  particleDensity?: number;
  particleColor?: string;
  speed?: number;
}

export function SparklesCore({
  className,
  background = "transparent",
  minSize = 0.4,
  maxSize = 1.2,
  particleDensity = 80,
  particleColor = "#A8D5F5",
  speed = 1,
}: SparklesCoreProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);

  const colors = [
    particleColor,
    "#F4A7C3",
    "#E8749A",
    "#5BA4D4",
    "#FAF0E8",
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const createParticle = (): Particle => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * speed * 0.5,
      vy: (Math.random() - 0.5) * speed * 0.5,
      size: minSize + Math.random() * (maxSize - minSize),
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 0,
      maxLife: 120 + Math.random() * 120,
      opacity: 0,
    });

    // Initialize particles
    particlesRef.current = Array.from({ length: particleDensity }, createParticle);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current = particlesRef.current.map((p) => {
        p.life++;
        const progress = p.life / p.maxLife;

        // Fade in/out
        if (progress < 0.3) p.opacity = progress / 0.3;
        else if (progress > 0.7) p.opacity = (1 - progress) / 0.3;
        else p.opacity = 1;

        p.x += p.vx;
        p.y += p.vy;

        // Respawn
        if (p.life >= p.maxLife) {
          return createParticle();
        }

        ctx.save();
        ctx.globalAlpha = p.opacity * 0.7;
        ctx.fillStyle = p.color;

        // Draw star shape
        ctx.beginPath();
        const s = p.size * 3;
        for (let i = 0; i < 4; i++) {
          const angle = (i * Math.PI) / 2;
          const r = i % 2 === 0 ? s : s * 0.4;
          ctx.lineTo(
            p.x + r * Math.cos(angle),
            p.y + r * Math.sin(angle)
          );
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        return p;
      });

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [particleDensity, speed, minSize, maxSize, particleColor]);

  return (
    <canvas
      ref={canvasRef}
      style={{ background }}
      className={cn("w-full h-full absolute inset-0", className)}
    />
  );
}

// Sparkles wrapper component
interface SparklesProps {
  children?: React.ReactNode;
  className?: string;
}

export function Sparkles({ children, className }: SparklesProps) {
  return (
    <div className={cn("relative", className)}>
      <SparklesCore
        particleDensity={60}
        particleColor="#A8D5F5"
        minSize={0.3}
        maxSize={1}
        speed={0.5}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
