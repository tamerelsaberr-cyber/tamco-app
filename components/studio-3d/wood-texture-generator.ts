import * as THREE from "three";
import { PaintFinishSpec } from "./wood-finishes-catalog";

export interface GeneratedTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}

const textureSetCache = new Map<string, GeneratedTextureSet>();

export function getWoodTextureSet(
  key: string,
  baseHex: string,
  grainHex: string,
  mode: "wood" | PaintFinishSpec["weavePattern"]
): GeneratedTextureSet | null {
  if (typeof document === "undefined") return null;
  if (textureSetCache.has(key)) return textureSetCache.get(key) || null;

  const size = 256;
  const colorCanvas = document.createElement("canvas");
  const bumpCanvas = document.createElement("canvas");
  colorCanvas.width = bumpCanvas.width = size;
  colorCanvas.height = bumpCanvas.height = size;

  const cCtx = colorCanvas.getContext("2d");
  const bCtx = bumpCanvas.getContext("2d");

  if (cCtx && bCtx) {
    cCtx.fillStyle = baseHex;
    cCtx.fillRect(0, 0, size, size);

    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, size, size);

    if (mode === "linen" || mode === "boucle") {
      cCtx.strokeStyle = "rgba(0,0,0,0.09)";
      bCtx.strokeStyle = "#555555";
      cCtx.lineWidth = bCtx.lineWidth = 1;

      for (let i = 0; i < size; i += 4) {
        cCtx.beginPath();
        cCtx.moveTo(i, 0);
        cCtx.lineTo(i, size);
        cCtx.stroke();

        bCtx.beginPath();
        bCtx.moveTo(0, i);
        bCtx.lineTo(size, i);
        bCtx.stroke();
      }
    } else if (mode === "velvet" || mode === "leather") {
      cCtx.fillStyle = "rgba(255,255,255,0.06)";
      bCtx.fillStyle = "#9a9a9a";
      for (let x = 0; x < size; x += 5) {
        for (let y = 0; y < size; y += 5) {
          if ((x + y) % 10 === 0) {
            cCtx.fillRect(x, y, 2, 2);
            bCtx.fillRect(x, y, 2, 2);
          }
        }
      }
    } else {
      cCtx.strokeStyle = grainHex;
      bCtx.strokeStyle = "#484848";

      for (let y = 0; y < size; y += 3) {
        const wave = Math.sin(y * 0.06) * 5;
        const thickness = y % 7 === 0 ? 1.6 : 0.8;

        cCtx.globalAlpha = y % 5 === 0 ? 0.35 : 0.18;
        cCtx.lineWidth = thickness;
        cCtx.beginPath();
        cCtx.moveTo(0, y);
        cCtx.bezierCurveTo(85, y + wave, 170, y - wave, size, y);
        cCtx.stroke();

        bCtx.globalAlpha = 0.45;
        bCtx.lineWidth = thickness;
        bCtx.beginPath();
        bCtx.moveTo(0, y);
        bCtx.bezierCurveTo(85, y + wave, 170, y - wave, size, y);
        bCtx.stroke();
      }
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);

  [map, bumpMap].forEach((t) => {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(2, 2);
  });

  const set = { map, bumpMap };
  textureSetCache.set(key, set);
  return set;
}
