import * as THREE from "three";

function createParquetFloorTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#D6C3AE";
    ctx.fillRect(0, 0, 512, 512);
    const plankW = 64;
    const plankH = 256;
    for (let x = 0; x < 512; x += plankW) {
      for (let y = 0; y < 512; y += plankH) {
        const offset = (x / plankW) % 2 === 0 ? 0 : 128;
        const py = (y + offset) % 512;
        ctx.fillStyle = (x + y) % 128 === 0 ? "#CBB59D" : "#DFCEBC";
        ctx.fillRect(x + 1, py + 1, plankW - 2, plankH - 2);
        ctx.strokeStyle = "rgba(90, 62, 38, 0.18)";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x, py, plankW, plankH);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  return tex;
}

export function setupStudioEnvironment(
  scene: THREE.Scene,
  warmLight: boolean
) {
  const bgColor = warmLight ? 0xefe7dc : 0xe4ebf2;
  scene.background = new THREE.Color(bgColor);
  scene.fog = new THREE.FogExp2(bgColor, 0.055);

  const hemi = new THREE.HemisphereLight(
    0xffffff,
    warmLight ? 0xc9b196 : 0xadb9c7,
    warmLight ? 0.9 : 1.05
  );
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(
    warmLight ? 0xfff0d8 : 0xffffff,
    1.85
  );
  keyLight.position.set(3.5, 6.2, 4.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 2048;
  keyLight.shadow.mapSize.height = 2048;
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 16;
  keyLight.shadow.camera.left = -3.2;
  keyLight.shadow.camera.right = 3.2;
  keyLight.shadow.camera.top = 3.2;
  keyLight.shadow.camera.bottom = -3.2;
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.radius = 3.5;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xffe8c8, 0.65);
  rimLight.position.set(-4, 3.5, -3.5);
  scene.add(rimLight);

  const parquetTex = createParquetFloorTexture();
  const floorGeo = new THREE.PlaneGeometry(14, 14);
  const floorMat = new THREE.MeshStandardMaterial({
    map: parquetTex,
    color: warmLight ? 0xeadbcc : 0xdde4ec,
    roughness: 0.42,
    metalness: 0.04,
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const backWallGeo = new THREE.BoxGeometry(8, 3.4, 0.12);
  const backWallMat = new THREE.MeshStandardMaterial({
    color: warmLight ? 0xf8f3ec : 0xeff3f8,
    roughness: 0.9,
  });
  const backWall = new THREE.Mesh(backWallGeo, backWallMat);
  backWall.position.set(0, 1.7, -1.8);
  backWall.receiveShadow = true;
  scene.add(backWall);

  const baseboardGeo = new THREE.BoxGeometry(8, 0.14, 0.15);
  const baseboardMat = new THREE.MeshStandardMaterial({
    color: 0x5c3a21,
    roughness: 0.4,
  });
  const baseboard = new THREE.Mesh(baseboardGeo, baseboardMat);
  baseboard.position.set(0, 0.07, -1.78);
  scene.add(baseboard);
}
