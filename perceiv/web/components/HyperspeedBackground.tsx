"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  z: number;
  pz: number;
};

export function HyperspeedBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const stars: Star[] = [];
    const starCount = 720;
    let animationId = 0;
    let width = 0;
    let height = 0;

    const random = (min: number, max: number) => Math.random() * (max - min) + min;

    const setup = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;

      stars.length = 0;
      for (let i = 0; i < starCount; i += 1) {
        const z = random(1, width);
        stars.push({
          x: random(-width, width),
          y: random(-height, height),
          z,
          pz: z
        });
      }
    };

    const step = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      for (const star of stars) {
        star.z -= 14;

        if (star.z < 1) {
          star.z = width;
          star.pz = star.z;
          star.x = random(-width, width);
          star.y = random(-height, height);
        }

        const sx = (star.x / star.z) * width + centerX;
        const sy = (star.y / star.z) * height + centerY;

        const px = (star.x / star.pz) * width + centerX;
        const py = (star.y / star.pz) * height + centerY;

        star.pz = star.z;

        const alpha = Math.max(0.22, 1 - star.z / width);
        ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
        ctx.lineWidth = Math.min(3.2, 1.1 + alpha * 1.5);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }

      animationId = window.requestAnimationFrame(step);
    };

    setup();
    step();
    window.addEventListener("resize", setup);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", setup);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.22),transparent_35%),radial-gradient(circle_at_80%_80%,rgba(249,115,22,0.18),transparent_35%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-95" aria-hidden="true" />
    </div>
  );
}
