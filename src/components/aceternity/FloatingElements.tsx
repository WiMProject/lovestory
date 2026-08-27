// ============================================
// LoveStory — Floating Hearts Animation
// ============================================

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface FloatingHeartsProps {
  className?: string;
  count?: number;
  opacity?: number;
}

export function FloatingHearts({ className, count = 12, opacity = 0.12 }: FloatingHeartsProps) {
  const hearts = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${5 + Math.random() * 90}%`,
    top: `${5 + Math.random() * 90}%`,
    size: 14 + Math.random() * 24,
    duration: 5 + Math.random() * 6,
    delay: Math.random() * 5,
    color: i % 3 === 0 ? "#E8749A" : i % 3 === 1 ? "#A8D5F5" : "#F4A7C3",
    rotate: Math.random() * 30 - 15,
  }));

  return (
    <div
      className={cn("fixed inset-0 pointer-events-none overflow-hidden z-0", className)}
      style={{ opacity }}
    >
      {hearts.map((h) => (
        <div
          key={h.id}
          className="absolute animate-float"
          style={{
            left: h.left,
            top: h.top,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
            transform: `rotate(${h.rotate}deg)`,
          }}
        >
          <svg
            width={h.size}
            height={h.size}
            viewBox="0 0 24 24"
            fill={h.color}
          >
            <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
          </svg>
        </div>
      ))}
    </div>
  );
}

// ── Floating GIF Character ──────────────────────

interface FloatingGifProps {
  src: string;
  className?: string;
  size?: number;
  position?: "left" | "right" | "bottom-left" | "bottom-right";
  animationStyle?: "float" | "float-reverse" | "float-slow";
}

export function FloatingGif({
  src,
  className,
  size = 160,
  position = "right",
  animationStyle = "float",
}: FloatingGifProps) {
  const positionClass = {
    left: "left-8 top-1/2 -translate-y-1/2",
    right: "right-8 top-1/2 -translate-y-1/2",
    "bottom-left": "left-8 bottom-8",
    "bottom-right": "right-8 bottom-8",
  }[position];

  const animClass = `animate-${animationStyle}`;

  return (
    <div
      className={cn(
        "absolute gif-character pointer-events-none",
        positionClass,
        animClass,
        className
      )}
    >
      <img
        src={src}
        alt="cute character"
        width={size}
        height={size}
        style={{ objectFit: "contain" }}
        draggable={false}
      />
    </div>
  );
}

// ── Ripple Click Effect ─────────────────────────

interface RippleProps {
  color?: string;
}

export function useRipple(color = "rgba(168,213,245,0.4)") {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleClick = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const ripple = document.createElement("span");
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px; height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top: ${e.clientY - rect.top - size / 2}px;
        background: ${color};
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
      `;
      el.style.position = "relative";
      el.style.overflow = "hidden";
      el.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    };

    el.addEventListener("click", handleClick);
    return () => el.removeEventListener("click", handleClick);
  }, [color]);

  return ref;
}
