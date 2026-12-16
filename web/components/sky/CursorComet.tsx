"use client";

import { useEffect, useRef } from "react";
import type { CursorComet as CursorCometEffect } from "@/lib/cursorComet";

/* O gesto é do fundo do site. Qualquer coisa que responda a clique — link,
   botão, campo, aba, vídeo, diálogo — fica de fora, inclusive os filhos. */
const INTERACTIVE = [
  "a",
  "button",
  "input",
  "textarea",
  "select",
  "label",
  "summary",
  "video",
  "audio",
  "dialog",
  "[contenteditable='true']",
  "[role='button']",
  "[role='link']",
  "[role='tab']",
  "[role='switch']",
  "[role='menuitem']",
  "[role='slider']",
  "[role='checkbox']",
  "[role='radio']",
  "[role='textbox']",
  "[role='combobox']",
  "[data-cursor-comet='off']",
].join(",");

function isInteractive(target: EventTarget | null): boolean {
  return target instanceof Element && target.closest(INTERACTIVE) !== null;
}

export function CursorComet() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let comet: CursorCometEffect | null = null;
    let alive = true;
    let loading = false;
    let pendingPress: { x: number; y: number } | null = null;

    /* O módulo só é baixado depois do primeiro idle; o primeiro clique antes
       disso fica guardado e começa assim que o efeito carrega. */
    const ensure = () => {
      if (comet || loading || !alive) return;
      loading = true;
      void import("@/lib/cursorComet")
        .then(({ createCursorComet }) => {
          if (!alive) return;
          comet = createCursorComet(canvas);
          if (pendingPress) {
            comet.press(pendingPress.x, pendingPress.y);
            pendingPress = null;
          }
        })
        .catch(() => {
          /* Sem Canvas 2D ou chunk bloqueado: o gesto simplesmente não nasce. */
        })
        .finally(() => {
          loading = false;
        });
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (comet?.isSized()) comet.resize();
      }, 150);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !event.isPrimary || event.button !== 0) return;
      if (isInteractive(event.target)) return;
      if (comet) {
        comet.press(event.clientX, event.clientY);
      } else {
        pendingPress = { x: event.clientX, y: event.clientY };
        ensure();
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      if (comet) comet.move(event.clientX, event.clientY);
      else if (pendingPress) pendingPress = { x: event.clientX, y: event.clientY };
    };

    const onPointerUp = (event: PointerEvent) => {
      if (event.button !== 0) return;
      pendingPress = null;
      comet?.release();
    };

    const onPointerOut = (event: PointerEvent) => {
      /* relatedTarget nulo = o ponteiro saiu da janela no meio do clique. */
      if (!event.relatedTarget) {
        pendingPress = null;
        comet?.release();
      }
    };

    const onBlur = () => {
      pendingPress = null;
      comet?.release();
    };
    const onVisibility = () => {
      if (document.hidden) {
        pendingPress = null;
        comet?.release();
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("pointerout", onPointerOut);
    window.addEventListener("blur", onBlur);
    document.addEventListener("visibilitychange", onVisibility);

    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | undefined;
    if (typeof idleWindow.requestIdleCallback === "function") {
      idleId = idleWindow.requestIdleCallback(ensure, { timeout: 1500 });
    } else {
      idleId = window.setTimeout(ensure, 1200);
    }

    return () => {
      alive = false;
      if (idleId !== undefined) {
        if (typeof idleWindow.cancelIdleCallback === "function") {
          idleWindow.cancelIdleCallback(idleId);
        } else {
          window.clearTimeout(idleId);
        }
      }
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("visibilitychange", onVisibility);
      comet?.destroy();
    };
  }, []);

  return <canvas className="cursor-comet" aria-hidden="true" ref={canvasRef} />;
}
