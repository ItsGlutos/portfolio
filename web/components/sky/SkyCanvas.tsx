"use client";

import { useEffect, useRef } from "react";
import { createSky } from "@/lib/starfield";

export function SkyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const sky = createSky(canvas);
    sky.resize();
    /* O céu aparece estático já no primeiro paint; a animação só começa
       depois do idle, para não competir com hidratação/LCP. */
    sky.renderOnce();

    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      sky.start();
    };

    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | undefined;
    if (typeof idleWindow.requestIdleCallback === "function") {
      idleId = idleWindow.requestIdleCallback(start, { timeout: 1200 });
    } else {
      idleId = window.setTimeout(start, 1);
    }

    let resizeTimer = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        sky.resize();
        if (!started || document.hidden || reducedMotion.matches) sky.renderOnce();
      }, 150);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      sky.pointer(event.clientX, event.clientY);
    };
    const onPointerOut = () => sky.pointerOut();
    const onVisibility = () => {
      if (document.hidden) sky.stop();
      else if (started) sky.start();
    };
    const onFocus = () => {
      if (started) sky.start();
    };
    const onBlur = () => {
      sky.pointerOut();
      sky.stop();
    };
    const onPageHide = () => sky.stop();

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerOut);
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onPageHide);

    return () => {
      if (idleId !== undefined) {
        if (typeof idleWindow.cancelIdleCallback === "function") {
          idleWindow.cancelIdleCallback(idleId);
        } else {
          window.clearTimeout(idleId);
        }
      }
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerOut);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onPageHide);
      sky.destroy();
    };
  }, []);

  return <canvas id="sky" aria-hidden="true" ref={canvasRef} />;
}
