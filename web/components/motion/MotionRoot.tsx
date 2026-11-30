"use client";

import { useEffect } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Rolagem suave no desktop. A camada cinematográfica (parallax, tilts e
 * ímãs) saiu: a página tem um movimento só, o do céu, e o resto responde ao
 * ponteiro sem deslocar layout.
 *
 * Import dinâmico: quem usa reduced motion ou está no toque não baixa nada.
 */
export function MotionRoot() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    if (window.matchMedia("(hover: none)").matches) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    void (async () => {
      const { default: Lenis } = await import("lenis");
      if (disposed) return;

      const lenis = new Lenis({
        duration: 1.06,
        smoothWheel: true,
        wheelMultiplier: 0.92,
        touchMultiplier: 1.4,
      });

      let frame = 0;
      const tick = (time: number) => {
        lenis.raf(time);
        frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);

      cleanup = () => {
        window.cancelAnimationFrame(frame);
        lenis.destroy();
      };
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [reduced]);

  return null;
}
