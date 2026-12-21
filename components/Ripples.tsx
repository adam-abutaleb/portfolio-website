"use client";

import { useEffect, useRef } from "react";

const IGNORED_TARGETS =
  'a, button, input, select, textarea, summary, [role="slider"], [data-no-ripple]';
const MAX_RIPPLES = 6;
const MAX_DPR = 2;
const DURATION_MS = 1300;
const RING_DELAY_MS = 160;
const PEAK_ALPHA = 0.1;
const DRAG_CANCEL_PX = 8;

type Ripple = {
  x: number;
  y: number;
  start: number;
  rings: number;
  radius: number;
  color: string;
  cancelled: boolean;
};

export function Ripples() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const ctx = context;

    let ripples: Ripple[] = [];
    let frame: number | null = null;
    let active: Ripple | null = null;
    let origin = { x: 0, y: 0 };
    let ready = false;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;
    let idleHandle: number | null = null;
    let timeoutHandle: number | null = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      canvas!.width = Math.round(window.innerWidth * dpr);
      canvas!.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function clear() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }

    function stop() {
      if (frame !== null) {
        cancelAnimationFrame(frame);
        frame = null;
      }
      ripples = [];
      clear();
    }

    function tick(now: number) {
      clear();
      ripples = ripples.filter(
        (ripple) => !ripple.cancelled && now - ripple.start < DURATION_MS,
      );
      for (const ripple of ripples) {
        for (let ring = 0; ring < ripple.rings; ring += 1) {
          const t = (now - ripple.start - ring * RING_DELAY_MS) / DURATION_MS;
          if (t <= 0 || t >= 1) continue;
          const eased = 1 - (1 - t) ** 3;
          ctx.globalAlpha = PEAK_ALPHA * (1 - t) ** 1.5;
          ctx.strokeStyle = ripple.color;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, eased * ripple.radius, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      if (ripples.length > 0) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = null;
        clear();
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (!ready || reduced || document.hidden) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      const target = event.target;
      if (target instanceof Element && target.closest(IGNORED_TARGETS)) return;
      const styles = getComputedStyle(document.documentElement);
      const color =
        styles.getPropertyValue("--accent-soft").trim() ||
        styles.getPropertyValue("--text").trim();
      const ripple: Ripple = {
        x: event.clientX,
        y: event.clientY,
        start: performance.now(),
        rings: 1 + Math.floor(Math.random() * 3),
        radius: 120 + Math.random() * 80,
        color,
        cancelled: false,
      };
      if (ripples.length >= MAX_RIPPLES) ripples.shift();
      ripples.push(ripple);
      active = ripple;
      origin = { x: event.clientX, y: event.clientY };
      if (frame === null) frame = requestAnimationFrame(tick);
    }

    function onPointerMove(event: PointerEvent) {
      if (!active || event.buttons === 0) return;
      if (
        Math.hypot(event.clientX - origin.x, event.clientY - origin.y) >
        DRAG_CANCEL_PX
      ) {
        active.cancelled = true;
        active = null;
      }
    }

    function onPointerEnd() {
      if (active && window.getSelection()?.toString()) active.cancelled = true;
      active = null;
    }

    function onVisibilityChange() {
      if (document.hidden) stop();
    }

    function onMotionChange(event: MediaQueryListEvent) {
      reduced = event.matches;
      if (reduced) stop();
    }

    function init() {
      resize();
      ready = true;
      if (reduced) stop();
      motionQuery.addEventListener("change", onMotionChange);
      window.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerEnd);
      window.addEventListener("pointercancel", onPointerEnd);
      window.addEventListener("resize", resize);
      document.addEventListener("visibilitychange", onVisibilityChange);
    }

    if (typeof window.requestIdleCallback === "function") {
      idleHandle = window.requestIdleCallback(init);
    } else {
      timeoutHandle = window.setTimeout(init, 200);
    }

    return () => {
      if (idleHandle !== null) window.cancelIdleCallback(idleHandle);
      if (timeoutHandle !== null) window.clearTimeout(timeoutHandle);
      stop();
      ready = false;
      motionQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[-1] h-full w-full"
    />
  );
}
