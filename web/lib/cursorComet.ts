/**
 * Glow e estrela cadente que orbitam o cursor enquanto o clique é mantido.
 *
 * Lógica pura em Canvas 2D, sem React: o componente liga os eventos e o ciclo
 * de vida. O efeito só nasce quando o componente manda (`press`), some
 * gradualmente depois do `release` e não interfere em nada que esteja embaixo
 * — o canvas é `pointer-events: none`.
 *
 * A estrela usa a mesma paleta e o mesmo ✦ do céu (`lib/starfield.ts`), para o
 * gesto parecer parte do mesmo lugar.
 */

const GLOW = "85, 206, 255";
const STAR_COLOR = "#EAF8FF";
const TRAIL_STEPS = 26;
const TAU = Math.PI * 2;

export interface CursorComet {
  isSized(): boolean;
  resize(): void;
  press(x: number, y: number): void;
  move(x: number, y: number): void;
  release(): void;
  destroy(): void;
}

interface Point {
  x: number;
  y: number;
}

type GradientStop = readonly [number, string];

const spriteCache = new Map<string, HTMLCanvasElement>();
let sparkleShape: Path2D | null = null;

function radialSprite(key: string, stops: readonly GradientStop[]): HTMLCanvasElement {
  const cached = spriteCache.get(key);
  if (cached) return cached;

  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const pen = canvas.getContext("2d");
  if (pen) {
    const gradient = pen.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    for (const [offset, color] of stops) gradient.addColorStop(offset, color);
    pen.fillStyle = gradient;
    pen.fillRect(0, 0, size, size);
  }
  spriteCache.set(key, canvas);
  return canvas;
}

const cursorGlowSprite = () =>
  radialSprite("comet-glow", [
    [0, "rgba(170,230,255,0.4)"],
    [0.4, `rgba(${GLOW},0.17)`],
    [1, `rgba(${GLOW},0)`],
  ]);
const cometBloomSprite = () =>
  radialSprite("comet-bloom", [
    [0, "rgba(180,236,255,0.46)"],
    [0.4, `rgba(${GLOW},0.18)`],
    [1, `rgba(${GLOW},0)`],
  ]);
const sparkleGlowSprite = () =>
  radialSprite("comet-sparkle-glow", [
    [0, `rgba(${GLOW},0.18)`],
    [1, `rgba(${GLOW},0)`],
  ]);

function drawRadial(
  ctx: CanvasRenderingContext2D,
  sprite: HTMLCanvasElement,
  x: number,
  y: number,
  radius: number,
  alpha: number,
) {
  if (alpha <= 0 || radius <= 0) return;
  ctx.globalAlpha = alpha > 1 ? 1 : alpha;
  ctx.drawImage(sprite, x - radius, y - radius, radius * 2, radius * 2);
  ctx.globalAlpha = 1;
}

function getSparkleShape(): Path2D {
  if (!sparkleShape) {
    const path = new Path2D();
    const waist = 0.14;
    for (let k = 0; k < 8; k += 1) {
      const pointAngle = -Math.PI / 2 + (k * Math.PI) / 4;
      const length = k % 2 === 0 ? 1 : waist;
      const px = Math.cos(pointAngle) * length;
      const py = Math.sin(pointAngle) * length;
      if (k === 0) path.moveTo(px, py);
      else path.lineTo(px, py);
    }
    path.closePath();
    sparkleShape = path;
  }
  return sparkleShape;
}

function drawSparkle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  angle: number,
  alpha: number,
  color: string,
) {
  const glowRadius = radius * 2.6;
  drawRadial(ctx, sparkleGlowSprite(), x, y, glowRadius, alpha / 255);

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(radius, radius);
  ctx.globalAlpha = alpha / 255;
  ctx.fillStyle = color;
  ctx.fill(getSparkleShape());
  ctx.restore();
}

export function createCursorComet(canvas: HTMLCanvasElement): CursorComet {
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return {
      isSized() {
        return false;
      },
      resize() {},
      press() {},
      move() {},
      release() {},
      destroy() {},
    };
  }

  let width = 0;
  let height = 0;
  let dpr = 1;
  let running = false;
  let rafId = 0;
  let lastFrame = 0;

  /** Pressionado agora? A presença é o fade: sobe rápido, desce devagar. */
  let held = false;
  let presence = 0;

  /** Alvo é onde o ponteiro está; centro é onde o efeito já chegou. */
  let targetX = 0;
  let targetY = 0;
  let centerX = 0;
  let centerY = 0;

  /** Ângulo orbital da estrela, em radianos. */
  let phase = -Math.PI / 2;
  let trail: Point[] = [];

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function resize() {
    /* O efeito é glow + traço: 1,5 de DPR basta e evita um backing store
       full-screen de dezenas de MB em telas grandes. */
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /** Libera o buffer quando o efeito some; a próxima pressão realoca. */
  function shrink() {
    width = 0;
    height = 0;
    canvas.width = 0;
    canvas.height = 0;
  }

  function start() {
    if (running) return;
    running = true;
    lastFrame = performance.now();
    rafId = window.requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function paint(dt: number) {
    ctx!.clearRect(0, 0, width, height);

    /* Glow em volta do cursor: presença controla tamanho e intensidade. */
    const glowRadius = 64 + 22 * presence;
    drawRadial(ctx!, cursorGlowSprite(), centerX, centerY, glowRadius, presence);

    /* Com reduced motion o gesto continua tendo resposta, mas sem orbita. */
    if (reducedMotion.matches) return;

    phase += dt * (2.1 * (0.35 + 0.65 * presence));

    const rx = 46;
    const ry = 27;
    const tilt = -0.42;
    const cosTilt = Math.cos(tilt);
    const sinTilt = Math.sin(tilt);

    const ox = Math.cos(phase) * rx;
    const oy = Math.sin(phase) * ry;
    const starX = centerX + ox * cosTilt - oy * sinTilt;
    const starY = centerY + ox * sinTilt + oy * cosTilt;

    trail.push({ x: starX, y: starY });
    if (trail.length > TRAIL_STEPS) trail.shift();

    /* Direção do voo sai da tangente da elipse, inclinada junto com a órbita. */
    const dox = -Math.sin(phase) * rx;
    const doy = Math.cos(phase) * ry;
    const vx = dox * cosTilt - doy * sinTilt;
    const vy = dox * sinTilt + doy * cosTilt;
    const heading = Math.atan2(vy, vx) + Math.PI / 2;

    ctx!.save();
    ctx!.globalCompositeOperation = "lighter";

    const count = trail.length;
    if (count > 1) {
      for (let i = 1; i < count; i += 1) {
        const from = trail[i - 1]!;
        const to = trail[i]!;
        const t = i / (count - 1);
        const fade = t * t * presence;

        /* Halo largo do rastro. */
        ctx!.strokeStyle = `rgba(${GLOW},${(0.16 * fade).toFixed(3)})`;
        ctx!.lineWidth = 6.4;
        ctx!.lineCap = "round";
        ctx!.beginPath();
        ctx!.moveTo(from.x, from.y);
        ctx!.lineTo(to.x, to.y);
        ctx!.stroke();

        /* Núcleo afilado: fino na cauda, branco na cabeça. */
        const red = 85 + (232 - 85) * t;
        const green = 206 + (248 - 206) * t;
        ctx!.strokeStyle = `rgba(${red.toFixed(0)}, ${green.toFixed(0)}, 255, ${(0.78 * fade).toFixed(3)})`;
        ctx!.lineWidth = 0.5 + 2.1 * t;
        ctx!.beginPath();
        ctx!.moveTo(from.x, from.y);
        ctx!.lineTo(to.x, to.y);
        ctx!.stroke();
      }
    }

    /* Bloom curto na cabeça. */
    const bloomRadius = 24;
    drawRadial(ctx!, cometBloomSprite(), starX, starY, bloomRadius, presence);

    drawSparkle(ctx!, starX, starY, 5.4 + 1.5 * presence, heading, 245 * presence, STAR_COLOR);

    ctx!.fillStyle = `rgba(255, 255, 255, ${(0.92 * presence).toFixed(3)})`;
    ctx!.beginPath();
    ctx!.arc(starX, starY, 1.1, 0, TAU);
    ctx!.fill();

    ctx!.restore();
  }

  function frame(now: number) {
    if (!running) return;
    rafId = window.requestAnimationFrame(frame);

    const dt = Math.min(0.05, Math.max(0, (now - lastFrame) / 1000));
    lastFrame = now;

    const goal = held ? 1 : 0;
    const tau = held ? 0.15 : 0.32;
    presence += (goal - presence) * (1 - Math.exp(-dt / tau));

    if (!held && presence < 0.005) {
      presence = 0;
      trail = [];
      ctx!.clearRect(0, 0, width, height);
      stop();
      shrink();
      return;
    }

    const follow = 1 - Math.exp(-dt / (held ? 0.06 : 0.12));
    centerX += (targetX - centerX) * follow;
    centerY += (targetY - centerY) * follow;

    paint(dt);
  }

  return {
    isSized() {
      return width > 0 && height > 0;
    },
    resize,
    press(x, y) {
      if (!width || !height) resize();
      held = true;
      targetX = x;
      targetY = y;
      /* Primeiro toque começa no ponto exato; retomadas deslizam. */
      if (presence < 0.05) {
        centerX = x;
        centerY = y;
        phase = -Math.PI / 2;
        trail = [];
      }
      start();
    },
    move(x, y) {
      targetX = x;
      targetY = y;
      if (held) start();
    },
    release() {
      held = false;
    },
    destroy() {
      held = false;
      presence = 0;
      trail = [];
      stop();
      ctx!.clearRect(0, 0, width, height);
      shrink();
    },
  };
}
