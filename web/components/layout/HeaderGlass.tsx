"use client";

import { useEffect, useState, type ComponentType, type HTMLAttributes, type ReactNode } from "react";

type GlassProps = HTMLAttributes<HTMLDivElement>;
type GlassComponent = ComponentType<GlassProps>;

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

/**
 * O `Glass` do glisse é carregado depois do primeiro paint. Até lá, o header
 * usa a mesma barra sólida do fallback de hidratação, então não há salto visual.
 *
 * A refração (`data-glisse-backdrop`) só é ligada em desktop com ponteiro fino
 * e sem reduced motion: é o caminho mais caro da lib e o que menos aparece em
 * toque/telas estreitas. O vidro em si (cor, rim, sombra) continua em todos.
 */
export function HeaderGlass({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const [Glass, setGlass] = useState<GlassComponent | null>(null);
  const [refracting, setRefracting] = useState(false);

  useEffect(() => {
    const main = document.getElementById("conteudo");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const wide = window.matchMedia("(min-width: 901px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncBackdrop = () => {
      const on = finePointer.matches && wide.matches && !reducedMotion.matches;
      if (on) {
        main?.setAttribute("data-glisse-backdrop", "");
      } else {
        main?.removeAttribute("data-glisse-backdrop");
      }
      setRefracting(on);
    };

    syncBackdrop();

    let cancelled = false;
    const idleWindow = window as IdleWindow;
    let idleId: number | undefined;

    const load = () => {
      void import("glisse")
        .then((module) => {
          if (cancelled) return;
          // A lente escolhe a origem no mount: o atributo precisa existir antes.
          syncBackdrop();
          setGlass(() => module.Glass as GlassComponent);
        })
        .catch(() => {
          // Sem o chunk, a barra sólida do fallback continua válida.
        });
    };

    if (typeof idleWindow.requestIdleCallback === "function") {
      idleId = idleWindow.requestIdleCallback(load, { timeout: 1200 });
    } else {
      idleId = window.setTimeout(load, 1);
    }

    finePointer.addEventListener("change", syncBackdrop);
    wide.addEventListener("change", syncBackdrop);
    reducedMotion.addEventListener("change", syncBackdrop);

    return () => {
      cancelled = true;
      if (idleId !== undefined) {
        if (typeof idleWindow.cancelIdleCallback === "function") {
          idleWindow.cancelIdleCallback(idleId);
        } else {
          window.clearTimeout(idleId);
        }
      }
      finePointer.removeEventListener("change", syncBackdrop);
      wide.removeEventListener("change", syncBackdrop);
      reducedMotion.removeEventListener("change", syncBackdrop);
    };
  }, []);

  if (!Glass) {
    return (
      <div className={`${className ?? ""} header__glass--pending`.trim()}>{children}</div>
    );
  }

  return (
    <Glass
      key={refracting ? "refracting" : "plain"}
      className={className}
      data-theme="dark"
    >
      {children}
    </Glass>
  );
}
