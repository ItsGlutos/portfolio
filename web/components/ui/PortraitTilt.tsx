"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Inclinação do retrato: o card se curva na direção do ponteiro, no máximo
 * 6° no eixo X e 8° no eixo Y. Só transform (nada de layout), desligado em
 * reduced motion e no toque. O brilho que seguia o cursor saiu junto com a
 * camada de efeitos; aqui fica só a curvatura.
 */
const MAX_X = 6;
const MAX_Y = 8;

export function PortraitTilt({ children }: { children: ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    const wrap = wrapRef.current;
    const card = wrap?.querySelector<HTMLElement>(".portrait");
    if (!card || reduced || event.pointerType === "touch") return;

    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    card.style.transform = `rotateX(${((0.5 - py) * MAX_X).toFixed(2)}deg) rotateY(${((px - 0.5) * MAX_Y).toFixed(2)}deg)`;
  }

  function handleLeave() {
    const card = wrapRef.current?.querySelector<HTMLElement>(".portrait");
    if (card) card.style.transform = "";
  }

  return (
    <div
      className="hero__tilt"
      ref={wrapRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </div>
  );
}
