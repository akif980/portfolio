"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Point {
  x: number;
  y: number;
  z: number;
  accent: 0 | 1;
}

/**
 * Canvas particle field with 3D depth. The cloud sways slowly and tilts toward the pointer
 * (about ±6°). Particle count scales down on small or low-power devices. The loop pauses when
 * the hero is off-screen or the tab is hidden, and reduced motion / data-saver draws one still frame.
 */
export function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const ctx = context;
    const el = canvas;

    // Particle colors come from the theme tokens and are re-read when the theme changes.
    const colors = ["#4fd1ff", "#a78bfa"];
    function readColors() {
      const css = getComputedStyle(document.documentElement);
      colors[0] = css.getPropertyValue("--accent").trim() || colors[0];
      colors[1] = css.getPropertyValue("--accent-2").trim() || colors[1];
    }
    readColors();

    const small = window.matchMedia("(max-width: 767px)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
      ?.saveData;
    const lowPower = (navigator.hardwareConcurrency ?? 8) <= 4 || Boolean(saveData);
    const count = small ? 45 : lowPower ? 70 : 120;
    const linkDistance = small ? 90 : 120;
    const animate = !reduceMotion && !saveData;

    const points: Point[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * 2 - 1,
      y: Math.random() * 2 - 1,
      z: Math.random() * 2 - 1,
      accent: (i % 2) as 0 | 1,
    }));

    let width = 0;
    let height = 0;
    // Pointer target and smoothed value, each -1..1.
    let targetX = 0;
    let targetY = 0;
    let tiltX = 0;
    let tiltY = 0;

    function resize() {
      const rect = el.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      el.width = Math.round(width * dpr);
      el.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(time: number) {
      ctx.clearRect(0, 0, width, height);

      tiltX += (targetX - tiltX) * 0.05;
      tiltY += (targetY - tiltY) * 0.05;

      const rotY = Math.sin(time * 0.0001) * 0.25 + tiltX * 0.105;
      const rotX = Math.sin(time * 0.00007) * 0.08 + tiltY * 0.105;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = points.map((p, i) => {
        const bob = Math.sin(time * 0.0005 + i) * 0.03;
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y2 = (p.y + bob) * cosX - z1 * sinX;
        const z2 = (p.y + bob) * sinX + z1 * cosX;
        const scale = 2.4 / (2.4 + z2);
        return {
          sx: width / 2 + x1 * scale * width * 0.55,
          sy: height / 2 + y2 * scale * height * 0.5,
          scale,
          accent: p.accent,
        };
      });

      // Faint links between nearby particles.
      ctx.lineWidth = 1;
      ctx.strokeStyle = colors[0];
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].sx - projected[j].sx;
          const dy = projected[i].sy - projected[j].sy;
          const distance = Math.hypot(dx, dy);
          if (distance < linkDistance) {
            ctx.globalAlpha = (1 - distance / linkDistance) * 0.14;
            ctx.beginPath();
            ctx.moveTo(projected[i].sx, projected[i].sy);
            ctx.lineTo(projected[j].sx, projected[j].sy);
            ctx.stroke();
          }
        }
      }

      for (const p of projected) {
        ctx.globalAlpha = Math.min(Math.max((p.scale - 0.6) * 1.2, 0.08), 0.75);
        ctx.fillStyle = colors[p.accent];
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, 0.6 + p.scale * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    resize();
    draw(0);

    let raf = 0;
    let running = false;
    let visible = true;

    function frame(time: number) {
      if (!running) return;
      draw(time);
      raf = requestAnimationFrame(frame);
    }
    function start() {
      if (!animate || running || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (!running) draw(0);
    });
    resizeObserver.observe(el);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    intersectionObserver.observe(el);

    function handleVisibility() {
      if (document.hidden) stop();
      else start();
    }
    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    }

    const themeObserver = new MutationObserver(() => {
      readColors();
      if (!running) draw(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    document.addEventListener("visibilitychange", handleVisibility);
    if (animate) window.addEventListener("pointermove", handlePointerMove);
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="hero-canvas pointer-events-none absolute inset-0 -z-10 size-full"
    />
  );
}
