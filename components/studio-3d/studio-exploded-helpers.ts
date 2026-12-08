import * as THREE from "three";
import { WoodPart } from "./three-wood-viewport";

export function applyExplodedOffset(parts: WoodPart[], isExploded: boolean): WoodPart[] {
  if (!isExploded || parts.length <= 1) return parts;
  const cx = parts.reduce((s, p) => s + p.x, 0) / parts.length;
  const cy = parts.reduce((s, p) => s + p.y, 0) / parts.length;
  const cz = parts.reduce((s, p) => s + p.z, 0) / parts.length;

  return parts.map((p, idx) => ({
    ...p,
    x: p.x + (p.x - cx) * 0.45,
    y: p.y + (p.y - cy) * 0.35 + idx * 8,
    z: p.z + (p.z - cz) * 0.45,
  }));
}

export function attachDimensionBox(scene: THREE.Scene, part?: WoodPart) {
  if (!part) return;
  const w = part.w / 100;
  const h = part.h / 100;
  const d = part.d / 100;
  const geo = new THREE.BoxGeometry(w + 0.03, h + 0.03, d + 0.03);
  const edges = new THREE.EdgesGeometry(geo);
  const line = new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({ color: 0x05c3a2 })
  );
  line.position.set(part.x / 100, part.y / 100 + h / 2, part.z / 100);
  line.rotation.y = (part.rotY * Math.PI) / 180;
  scene.add(line);
}
