"use client";

import { useEffect, useRef, type ReactNode } from "react";

type PointerDepthProps = {
  children: ReactNode;
  className?: string;
};

// Follows the mouse across its section and shares where it is as --mx and --my, each from
// -0.5 to 0.5. Give the layers inside the depth-layer class and a --depth in pixels, and the
// nearer ones (bigger --depth) move further, so the picture feels like it has depth.
// Touch screens, and anyone with animation turned off, get a still picture.
export default function PointerDepth({ children, className }: PointerDepthProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!element || reduceMotion || !finePointer) return;

    const area = element.closest("section") ?? element;
    let frameId = 0;
    let x = 0;
    let y = 0;

    const render = () => {
      frameId = 0;
      element.style.setProperty("--mx", x.toFixed(3));
      element.style.setProperty("--my", y.toFixed(3));
    };
    const onMove = (event: PointerEvent) => {
      const rect = area.getBoundingClientRect();
      x = (event.clientX - rect.left) / rect.width - 0.5;
      y = (event.clientY - rect.top) / rect.height - 0.5;
      if (!frameId) frameId = requestAnimationFrame(render);
    };
    const onLeave = () => {
      x = 0;
      y = 0;
      if (!frameId) frameId = requestAnimationFrame(render);
    };

    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
