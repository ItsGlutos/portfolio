"use client";

import { useEffect, useRef } from "react";
import { createCursorComet } from "@/lib/cursorComet";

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

    const comet = createCursorComet(canvas);

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (comet.isSized()) comet.resize();
      }, 150);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !event.isPrimary || event.button !== 0) return;
      if (isInteractive(event.target)) return;
      comet.press(event.clientX, event.clientY);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      comet.move(event.clientX, event.clientY);
    };

    const onPointerUp = (event: PointerEvent) => {
      if (event.button === 0) comet.release();
    };

    const onPointerOut = (event: PointerEvent) => {
      /* relatedTarget nulo = o ponteiro saiu da janela no meio do clique. */
      if (!event.relatedTarget) comet.release();
    };

    const onBlur = () => comet.release();
    const onVisibility = () => {
      if (document.hidden) comet.release();
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("pointerout", onPointerOut);
    window.addEventListener("blur", onBlur);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("visibilitychange", onVisibility);
      comet.destroy();
    };
  }, []);

  return <canvas className="cursor-comet" aria-hidden="true" ref={canvasRef} />;
}
