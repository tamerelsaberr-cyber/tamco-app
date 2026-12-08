import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { WoodPart } from "./three-wood-viewport";

const brassMat = new THREE.MeshStandardMaterial({
  color: 0xd4af37,
  metalness: 0.85,
  roughness: 0.25,
});

export function buildHollowCabinet(
  w: number,
  h: number,
  d: number,
  mat: THREE.Material
): THREE.Group {
  const group = new THREE.Group();
  const t = 0.02;
  const plinthH = Math.min(0.08, h * 0.08);
  const bodyH = h - plinthH;

  const addBox = (bw: number, bh: number, bd: number, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(new RoundedBoxGeometry(bw, bh, bd, 2, 0.003), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  };

  // Plinth base
  addBox(w - 0.04, plinthH, d - 0.04, 0, -h / 2 + plinthH / 2, 0);
  // Left & Right sides
  addBox(t, bodyH, d, -w / 2 + t / 2, plinthH / 2, 0);
  addBox(t, bodyH, d, w / 2 - t / 2, plinthH / 2, 0);
  // Top, Bottom & Back
  addBox(w - t * 2, t, d, 0, h / 2 - t / 2, 0);
  addBox(w - t * 2, t, d, 0, -h / 2 + plinthH + t / 2, 0);
  addBox(w - t * 2, bodyH - t * 2, 0.01, 0, plinthH / 2, -d / 2 + 0.005);

  // Inner shelves
  const shelfCount = h > 1.2 ? 3 : 1;
  for (let i = 1; i <= shelfCount; i++) {
    const sy = -h / 2 + plinthH + (bodyH / (shelfCount + 1)) * i;
    addBox(w - t * 2 - 0.004, 0.018, d - 0.04, 0, sy, -0.01);
  }

  return group;
}

export function attachHardwareDetails(
  target: THREE.Object3D,
  part: WoodPart,
  wM: number,
  hM: number,
  dM: number
) {
  const isBackrest =
    part.id.includes("back") ||
    part.name.includes("\u0638\u0647\u0631") ||
    part.shape === "arch" ||
    part.shape === "oval";

  if (!isBackrest && part.partType === "panel" && hM > 0.45 && dM <= 0.06) {
    const handle = new THREE.Mesh(
      new RoundedBoxGeometry(0.012, Math.min(0.22, hM * 0.25), 0.022, 2, 0.004),
      brassMat
    );
  
    
    const sideX = part.x >= 0 ? -wM / 2 + 0.05 : wM / 2 - 0.05;
    handle.position.set(sideX, 0, dM / 2 + 0.012);
    target.add(handle);
  }

  if (part.partType === "pillar" && hM > 0.2) {
    const capH = Math.min(0.05, hM * 0.12);
    const cap = new THREE.Mesh(
      new RoundedBoxGeometry(wM + 0.003, capH, dM + 0.003, 2, 0.003),
      brassMat
    );
    cap.position.set(0, -hM / 2 + capH / 2, 0);
    target.add(cap);
  }
}
