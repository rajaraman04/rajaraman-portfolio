"use client";
import { useRef, useEffect } from "react";
export function Atmosphere({ enabled }: { enabled: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const node = canvas.current,
      ctx = node?.getContext("2d");
    if (!node || !ctx) return;
    let w = 0,
      h = 0,
      last = 0,
      frame = 0,
      px = -500,
      py = -500;
    let stars: { x: number; y: number; speed: number; r: number }[] = [];
    const root = document.documentElement;
    const areas = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".case, .hero,#experience,#projects article,#research,#skills,#about,#education,#certifications,#notes,#contact",
      ),
    );
    let mobile = false,
      scrolling = false,
      timer = 0;
    let color = "",
      sample = -Infinity,
      changingColor = false;
    // The canvas inherits the sky's animated color. Sample only during
    // a transition and once more when it settles.
    const sky = node.parentElement!;
    function onColor(event: TransitionEvent) {
      if (event.target !== sky || event.propertyName !== "color") return;
      changingColor = event.type === "transitionrun";
      sample = -Infinity;
    }
    sky.addEventListener("transitionrun", onColor);
    sky.addEventListener("transitionend", onColor);
    sky.addEventListener("transitioncancel", onColor);
    const resize = () => {
      w = innerWidth;
      h = innerHeight;
      mobile = w <= 760 || (w <= 960 && h < 500);
      const scale = Math.min(mobile ? 1 : 1.5, devicePixelRatio);
      node.width = w * scale;
      node.height = h * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      stars = Array.from(
        {
          length: mobile
            ? Math.min(31, Math.floor((w * h) / 24000) + 9)
            : Math.min(100, Math.floor((w * h) / 10500) + 18),
        },
        () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          speed: Math.random() + 0.3,
          r: Math.random() * 1.45 + 0.55,
        }),
      );
    };
    const track = (e: PointerEvent) => {
      if (!enabled || e.pointerType === "touch") return;
      px = e.clientX;
      py = e.clientY;
      root.style.setProperty("--glow-x", 35 + (30 * px) / w + "%");
      root.style.setProperty("--glow-y", 35 + (30 * py) / h + "%");
    };
    const paint = (t: number) => {
      if (enabled) frame = requestAnimationFrame(paint);
      if (t - last < (mobile ? (scrolling ? 180 : 55) : 40) && last) return;
      last = t;
      ctx.clearRect(0, 0, w, h);
      if (sample === -Infinity || (changingColor && t - sample > 180)) {
        color = getComputedStyle(node).color;
        sample = t;
      }
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      const radius = w < 700 ? 96 : 154;
      for (let i = 0; i < stars.length; i++) {
        const a = stars[i];
        if (enabled) {
          a.x = (a.x + 0.13 * Math.sin(t / 3600 + i) + w) % w;
          a.y = (a.y - 0.26 * a.speed + h) % h;
        }
        const d = Math.hypot(a.x - px, a.y - py);
        const glow = Math.pow(
          Math.max(0, Math.sin(i + t * 0.0011 * a.speed)),
          10,
        );
        ctx.globalAlpha = d < 110 ? 0.85 : 0.33 + glow * 0.55;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, 2 * Math.PI);
        ctx.fill();
        if (glow > 0.24 && a.r > 1.3) {
          const n = glow * 5;
          ctx.beginPath();
          ctx.moveTo(a.x - n, a.y);
          ctx.lineTo(a.x + n, a.y);
          ctx.moveTo(a.x, a.y - n);
          ctx.lineTo(a.x, a.y + n);
          ctx.stroke();
        }
        for (let j = i + 1; j < stars.length; j++) {
          const b = stars[j];
          if (Math.abs(a.x - b.x) > radius || Math.abs(a.y - b.y) > radius)
            continue;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist > radius) continue;
          ctx.globalAlpha = (1 - dist / radius) * (d < 160 ? 0.68 : 0.28);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    };
    let tintFrame = 0;
    function onScroll() {
      if (!tintFrame) tintFrame = requestAnimationFrame(tint);
      if (mobile) {
        scrolling = true;
        clearTimeout(timer);
        timer = window.setTimeout(() => {
          scrolling = false;
        }, 150);
      }
    }
    function tint() {
      tintFrame = 0;
      let current: HTMLElement | undefined;
      for (const area of areas) {
        if (area.getBoundingClientRect().top >= h * 0.53) break;
        current = area;
      }
      const next = current?.classList.contains("agentic-vision")
        ? "mint"
        : current?.classList.contains("automl") || current?.id === "about"
          ? "purple"
          : current?.matches(".gn-biggan,#certifications")
            ? "amber"
            : "blue";
      if (root.dataset.tint !== next) root.dataset.tint = next;
    }
    const resume = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && enabled) frame = requestAnimationFrame(paint);
    };
    const fit = () => {
      resize();
      tint();
      if (!enabled) paint(performance.now());
    };
    function start() {
      fit();
      resume();
    }
    const defer = window.setTimeout(start, innerWidth <= 760 ? 1300 : 0);
    addEventListener("pointermove", track);
    addEventListener("resize", fit);
    addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", resume);
    return () => {
      cancelAnimationFrame(frame);
      sky.removeEventListener("transitionrun", onColor);
      sky.removeEventListener("transitionend", onColor);
      sky.removeEventListener("transitioncancel", onColor);
      removeEventListener("resize", fit);
      removeEventListener("pointermove", track);
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(tintFrame);
      clearTimeout(timer);
      clearTimeout(defer);
      document.removeEventListener("visibilitychange", resume);
    };
  }, [enabled]);
  return (
    <div className="sky" aria-hidden="true">
      <div />
      <canvas ref={canvas} />
    </div>
  );
}
