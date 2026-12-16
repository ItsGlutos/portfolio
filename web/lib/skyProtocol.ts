export type SkyInitMessage = {
  type: "init";
  canvas: OffscreenCanvas;
  width: number;
  height: number;
  dpr: number;
  reducedMotion: boolean;
};

export type SkyResizeMessage = {
  type: "resize";
  width: number;
  height: number;
  dpr: number;
};

export type SkyWorkerMessage =
  | SkyInitMessage
  | SkyResizeMessage
  | { type: "start" }
  | { type: "stop" }
  | { type: "renderOnce" }
  | { type: "reducedMotion"; value: boolean }
  | { type: "pointer"; x: number; y: number }
  | { type: "pointerOut" };
