import * as THREE from "three";
import { WoodPart } from "./three-wood-viewport";

export function applyInteractiveOpenings(parts: WoodPart[], isOpen: boolean): WoodPart[] {
  if (!isOpen) return parts;

  return parts.map((p) => {
    const isDoor =
      p.partType === "panel" &&
      p.h > 50 &&
      p.d <= 8 &&
      p.z > 15;

    if (!isDoor) return p;

    const dir = p.x >= 0 ? 1 : -1;
    return {
      ...p,
      x: p.x + dir * (p.w * 0.35),
      z: p.z + p.w * 0.38,
      rotY: p.rotY + dir * 75,
    };
  });
}

export function attachWarmLedLight(scene: THREE.Scene, parts: WoodPart[], enabled: boolean) {
  if (!enabled || parts.length === 0) return;

  const maxY = Math.max(...parts.map((p) => p.y + p.h)) / 100;
  const ledLight = new THREE.PointLight(0xffb86c, 2.4, 3.2, 1.5);
  ledLight.position.set(0, Math.max(0.4, maxY * 0.72), 0.12);
  scene.add(ledLight);

  const stripGeo = new THREE.BoxGeometry(0.65, 0.015, 0.015);
  const stripMat = new THREE.MeshBasicMaterial({ color: 0xffe4b5 });
  const stripMesh = new THREE.Mesh(stripGeo, stripMat);
  stripMesh.position.set(0, Math.max(0.4, maxY * 0.75), 0.08);
  scene.add(stripMesh);
}
