"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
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
  const cardRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef(0);
  const pointRef = useRef({ x: 0, y: 0 });
  const reduced = useReducedMotion();

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  function apply() {
    frameRef.current = 0;
    const card = cardRef.current ?? wrapRef.current?.querySelector<HTMLElement>(".portrait");
    if (!card || reduced) return;
    cardRef.current = card;

    const rect = card.getBoundingClientRect();
    const px = (pointRef.current.x - rect.left) / rect.width;
    const py = (pointRef.current.y - rect.top) / rect.height;
    card.style.transform = `rotateX(${((0.5 - py) * MAX_X).toFixed(2)}deg) rotateY(${((px - 0.5) * MAX_Y).toFixed(2)}deg)`;
  }

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType === "touch") return;
    pointRef.current.x = event.clientX;
    pointRef.current.y = event.clientY;
    if (!frameRef.current) frameRef.current = requestAnimationFrame(apply);
  }

  function handleLeave() {
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    }
    const card = cardRef.current ?? wrapRef.current?.querySelector<HTMLElement>(".portrait");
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
