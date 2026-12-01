import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export function studio({ preserveDrawingBuffer = false, powerPreference = "low-power" } = {}) {
  // Card scenes are copied into lightweight display canvases; preserve the WebGL
  // drawing buffer so that copy remains reliable across browser/GPU timings.
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer, powerPreference });
  const mobilePixelRatio = matchMedia("(max-width: 780px)").matches ? 1 : 1.5;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobilePixelRatio));
  renderer.setClearColor(0, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const room = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const lightMap = pmrem.fromScene(room, 0.04);
  scene.environment = lightMap.texture;
  room.dispose();
  pmrem.dispose();
  const key = new THREE.DirectionalLight(0xfff2db, 2.3);
  key.position.set(-3, 5, 4);
  const rim = new THREE.DirectionalLight(0xc3e5ef, 1.6);
  rim.position.set(3, 2, -3);
  scene.add(key, rim);

  function dispose() {
    const resources = new Set();
    scene.traverse(obj => {
      if (obj.geometry) resources.add(obj.geometry);
      if (obj.material) {
        for (const mat of [].concat(obj.material)) {
          resources.add(mat);
          for (const value of Object.values(mat)) if (value?.isTexture) resources.add(value);
        }
      }
    });
    resources.forEach(resource => resource.dispose());
    lightMap.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  }
  return { scene, renderer, dispose };
}
