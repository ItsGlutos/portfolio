"use client";

import { useEffect, useRef } from "react";
import type { Sky } from "@/lib/starfield";
import type { SkyWorkerMessage } from "@/lib/skyProtocol";

type WorkerLike = {
  postMessage(message: SkyWorkerMessage, transfer?: Transferable[]): void;
  terminate(): void;
};

/**
 * O céu é pintado em um Worker com OffscreenCanvas quando o navegador oferece
 * os dois; sem esse suporte, cai para o mesmo `createSky` no thread principal.
 * Em ambos os caminhos o desenho, os 25 fps e a estrela cadente são idênticos.
 */
export function SkyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let destroyed = false;
    let started = false;
    let startedAt = 0;
    let backend: Sky | null = null;
    let worker: WorkerLike | null = null;
    let idleId: number | undefined;

    const startTimer =
      typeof window.requestIdleCallback === "function"
        ? (callback: () => void) =>
            window.requestIdleCallback(callback, { timeout: 1200 })
        : (callback: () => void) => window.setTimeout(callback, 1);

    const cancelTimer =
      typeof window.cancelIdleCallback === "function"
        ? (id: number) => window.cancelIdleCallback(id)
        : (id: number) => window.clearTimeout(id);

    const start = () => {
      if (destroyed || started) return;
      started = true;
      startedAt = performance.now();
      backend?.start();
    };

    const createBackend = (): Sky | null => {
      const supportsWorker =
        typeof Worker !== "undefined" &&
        typeof OffscreenCanvas !== "undefined" &&
        "transferControlToOffscreen" in canvas;

      if (supportsWorker) {
        try {
          const nextWorker = new Worker(
            new URL("../../lib/starfield.worker.ts", import.meta.url),
            { type: "module" },
          ) as unknown as WorkerLike;
          const offscreen = canvas.transferControlToOffscreen();
          worker = nextWorker;
          const width = window.innerWidth;
          const height = window.innerHeight;
          canvas.style.width = `${width}px`;
          canvas.style.height = `${height}px`;
          nextWorker.postMessage(
            {
              type: "init",
              canvas: offscreen,
              width,
              height,
              dpr: window.devicePixelRatio || 1,
              reducedMotion: media.matches,
            },
            [offscreen],
          );
          return {
            start: () => nextWorker.postMessage({ type: "start" }),
            stop: () => nextWorker.postMessage({ type: "stop" }),
            resize: (width, height, dpr) =>
              nextWorker.postMessage({ type: "resize", width, height, dpr }),
            renderOnce: () => nextWorker.postMessage({ type: "renderOnce" }),
            setReducedMotion: (value) =>
              nextWorker.postMessage({ type: "reducedMotion", value }),
            pointer: (x, y) => nextWorker.postMessage({ type: "pointer", x, y }),
            pointerOut: () => nextWorker.postMessage({ type: "pointerOut" }),
            destroy() {
              nextWorker.terminate();
            },
          };
        } catch {
          worker = null;
        }
      }

      return null;
    };

    const attachFallback = async () => {
      if (destroyed || backend || worker) return;
      try {
        const { createSky } = await import("@/lib/starfield");
        if (destroyed || backend || worker) return;
        const sky = createSky(canvas);
        sky.setReducedMotion(media.matches);
        sky.resize(window.innerWidth, window.innerHeight, window.devicePixelRatio || 1);
        sky.renderOnce();
        backend = sky;
        if (started || startedAt > 0) {
          sky.start();
        }
      } catch {
        /* Sem Canvas 2D: a página continua com o fundo em gradiente. */
      }
    };

    const workerBackend = createBackend();
    if (workerBackend) {
      backend = workerBackend;
    } else {
      void attachFallback();
    }

    idleId = startTimer(start);

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (destroyed || !backend) return;
        const width = window.innerWidth;
        const height = window.innerHeight;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        backend.resize(width, height, window.devicePixelRatio || 1);
        if (!started || document.hidden || media.matches) backend.renderOnce();
      }, 150);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      backend?.pointer(event.clientX, event.clientY);
    };
    const onPointerOut = () => backend?.pointerOut();
    const onVisibility = () => {
      if (document.hidden) backend?.stop();
      else if (started) backend?.start();
    };
    const onFocus = () => {
      if (started) backend?.start();
    };
    const onBlur = () => {
      backend?.pointerOut();
      backend?.stop();
    };
    const onPageHide = () => backend?.stop();
    const onReducedMotionChange = (event: MediaQueryListEvent) => {
      backend?.setReducedMotion(event.matches);
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerOut);
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onPageHide);
    media.addEventListener("change", onReducedMotionChange);

    return () => {
      destroyed = true;
      if (idleId !== undefined) cancelTimer(idleId);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerOut);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onPageHide);
      media.removeEventListener("change", onReducedMotionChange);
      backend?.destroy();
      backend = null;
    };
  }, []);

  return <canvas id="sky" aria-hidden="true" ref={canvasRef} />;
}
