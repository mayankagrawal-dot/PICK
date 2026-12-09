"use client";

import { useRef, type HTMLAttributes, type PointerEvent } from "react";

/**
 * A card with a soft lime spotlight that follows the cursor and a gentle 3D
 * tilt. Pointer position is written straight to CSS variables — no React
 * re-renders, and only `transform`/`opacity` change on screen.
 */
export function SpotlightCard({
  className = "",
  children,
  tilt = 4,
  ...props
}: HTMLAttributes<HTMLDivElement> & { tilt?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    el.style.setProperty("--rx", `${(0.5 - py) * tilt}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * tilt}deg`);
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group/spot relative overflow-hidden rounded-2xl border border-line/10 bg-surface shadow-sm transition-[transform,box-shadow] duration-500 ease-out [transform:perspective(1000px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] hover:shadow-md ${className}`}
      {...props}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgb(var(--c-lime) / 0.16), transparent 45%)",
        }}
      />
      <div className="relative z-[1] h-full">{children}</div>
    </div>
  );
}
