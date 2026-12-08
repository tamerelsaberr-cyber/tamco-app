import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { getProceduralWoodMaterial } from "./wood-materials-engine";
import { WoodPart } from "./three-wood-viewport";
import { buildHollowCabinet, attachHardwareDetails } from "./architectural-part-details";

function buildCustomShapeGeometry(part: WoodPart, wM: number, hM: number, dM: number): THREE.BufferGeometry {
  const shape = part.shape || "rect";

  if (shape === "oval") {
    const isFlat = hM <= dM * 0.5 && wM >= hM * 2;
    if (isFlat) {
      const geo = new THREE.CylinderGeometry(0.5, 0.5, hM, 48);
      geo.scale(wM, 1, dM);
      return geo;
    }
    const geo = new THREE.CylinderGeometry(0.5, 0.5, dM, 48);
    geo.rotateX(Math.PI / 2);
    geo.scale(wM, hM, 1);
    return geo;
  }

  if (shape === "arch") {
    const s = new THREE.Shape();
    const rx = wM / 2;
    const archH = Math.min(hM * 0.45, rx);
    const bodyH = hM - archH;
    s.moveTo(-rx, -hM / 2);
    s.lineTo(rx, -hM / 2);
    s.lineTo(rx, -hM / 2 + bodyH);
    s.absarc(0, -hM / 2 + bodyH, rx, 0, Math.PI, false);
    s.lineTo(-rx, -hM / 2);
    const geo = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.01, dM - 0.01), bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.005, bevelThickness: 0.005 });
    geo.center();
    return geo;
  }

  if (shape === "round_leg") {
    const geo = new THREE.CylinderGeometry(0.5, 0.5, hM, 32);
    geo.scale(wM, 1, dM);
    return geo;
  }

  if (shape === "tapered_leg") {
    const geo = new THREE.CylinderGeometry(0.5, 0.26, hM, 24);
    geo.scale(wM, 1, dM);
    return geo;
  }

  if (shape === "turned_leg") {
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.01, -hM / 2),
      new THREE.Vector2(0.28, -hM / 2),
      new THREE.Vector2(0.22, -hM * 0.35),
      new THREE.Vector2(0.46, -hM * 0.15),
      new THREE.Vector2(0.26, 0),
      new THREE.Vector2(0.48, hM * 0.18),
      new THREE.Vector2(0.32, hM * 0.35),
      new THREE.Vector2(0.48, hM * 0.42),
      new THREE.Vector2(0.48, hM / 2),
      new THREE.Vector2(0.01, hM / 2),
    ];
    const geo = new THREE.LatheGeometry(pts, 28);
    geo.scale(wM, 1, dM);
    return geo;
  }

  const radius =
    shape === "rounded" || part.partType === "cushion"
      ? Math.min(0.05, Math.min(wM, hM) * 0.25)
      : shape === "bevel"
      ? Math.min(0.016, Math.min(wM, hM, dM) * 0.25)
      : Math.min(0.006, Math.min(wM, hM, dM) * 0.12);

  return new RoundedBoxGeometry(wM, hM, dM, shape === "bevel" ? 1 : 4, radius);
}

export function buildWoodPartMeshes(
  scene: THREE.Scene,
  parts: WoodPart[],
  selectedId: string | null
): THREE.Mesh[] {
  const meshes: THREE.Mesh[] = [];

  parts.forEach((part) => {
    const wM = Math.max(0.015, part.w / 100);
    const hM = Math.max(0.015, part.h / 100);
    const dM = Math.max(0.015, part.d / 100);
    const mat = getProceduralWoodMaterial(
      part.materialId,
      part.finishId || "natural_matte"
    );

    let rootObj: THREE.Object3D;

    if (part.partType === "cabinet" && wM > 0.25 && hM > 0.2 && dM > 0.2) {
      const group = buildHollowCabinet(wM, hM, dM, mat);
      group.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          child.userData = { partId: part.id };
          meshes.push(child as THREE.Mesh);
        }
      });
      rootObj = group;
    } else {
      const geo = buildCustomShapeGeometry(part, wM, hM, dM);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { partId: part.id };
      attachHardwareDetails(mesh, part, wM, hM, dM);
      meshes.push(mesh);
      rootObj = mesh;
    }

    rootObj.position.set(part.x / 100, part.y / 100 + hM / 2, part.z / 100);
    rootObj.rotation.y = (part.rotY * Math.PI) / 180;

    if (part.id === selectedId) {
      const box = new THREE.BoxGeometry(wM + 0.006, hM + 0.006, dM + 0.006);
      rootObj.add(
        new THREE.LineSegments(
          new THREE.EdgesGeometry(box),
          new THREE.LineBasicMaterial({ color: 0x05c3a2 })
        )
      );
    }

    scene.add(rootObj);
  });

  return meshes;
}
