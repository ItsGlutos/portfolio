import { createSky, type Sky } from "./starfield";
import type { SkyWorkerMessage } from "./skyProtocol";

/**
 * Céu em worker: mantém a pintura a 25 fps (60 fps com cadente) fora da
 * thread principal, sem competir com scroll e hidratação. O componente manda
 * dimensões, visibilidade, reduced motion e ponteiro; o desenho é o mesmo de
 * `createSky`.
 */
let sky: Sky | null = null;

self.addEventListener("message", (event: MessageEvent<SkyWorkerMessage>) => {
  const message = event.data;

  if (message.type === "init") {
    sky?.destroy();
    sky = createSky(message.canvas);
    sky.setReducedMotion(message.reducedMotion);
    sky.resize(message.width, message.height, message.dpr);
    sky.renderOnce();
    return;
  }

  if (!sky) return;

  switch (message.type) {
    case "resize":
      sky.resize(message.width, message.height, message.dpr);
      break;
    case "start":
      sky.start();
      break;
    case "stop":
      sky.stop();
      break;
    case "renderOnce":
      sky.renderOnce();
      break;
    case "reducedMotion":
      sky.setReducedMotion(message.value);
      break;
    case "pointer":
      sky.pointer(message.x, message.y);
      break;
    case "pointerOut":
      sky.pointerOut();
      break;
  }
});
