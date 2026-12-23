"use client";

import { useEffect, useRef } from "react";

export default function ArchitecturalGridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    const smooth = { x: -9999, y: -9999 };

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawStatic();
    }

    function drawFrame(px: number, py: number, isActive: boolean) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const spacing = 44;
      const radius = 170;

      for (let x = spacing * 0.5; x < width; x += spacing) {
        for (let y = spacing * 0.5; y < height; y += spacing) {
          let influence = 0;
          if (isActive && !reducedMotion) {
            const dx = x - px;
            const dy = y - py;
            const dist = Math.hypot(dx, dy);
            if (dist < radius) {
              const t = 1 - dist / radius;
              influence = t * t;
            }
          }

          if (influence > 0.02) {
            const arm = 2.5 + influence * 4.5;
            ctx.strokeStyle = `rgba(201, 100, 66, ${(0.18 + influence * 0.45).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x - arm, y);
            ctx.lineTo(x + arm, y);
            ctx.moveTo(x, y - arm);
            ctx.lineTo(x, y + arm);
            ctx.stroke();
          } else {
            ctx.fillStyle = "rgba(17, 17, 16, 0.11)";
            ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
          }
        }
      }
    }

    function drawStatic() {
      drawFrame(-9999, -9999, false);
    }

    function tick() {
      smooth.x += (pointer.x - smooth.x) * 0.14;
      smooth.y += (pointer.y - smooth.y) * 0.14;
      drawFrame(smooth.x, smooth.y, pointer.active);

      if (
        pointer.active ||
        Math.abs(pointer.x - smooth.x) > 0.5 ||
        Math.abs(pointer.y - smooth.y) > 0.5
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    }

    function onMove(e: PointerEvent) {
      if (reducedMotion || !canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        if (!pointer.active) {
          smooth.x = x;
          smooth.y = y;
        }
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
        if (!rafId) rafId = window.requestAnimationFrame(tick);
      } else if (pointer.active) {
        pointer.active = false;
        drawStatic();
      }
    }

    function onLeave() {
      pointer.active = false;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      drawStatic();
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-80"
    />
  );
}
