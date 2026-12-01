import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { studio } from "./ModelStudio.js";
import spineUrl from "./images/anatomy/spine.glb?url";
import kneeUrl from "./images/anatomy/knee.glb?url";

export async function mount(host, kind, invalidate) {
  const knee = kind === "knee";
  const { scene: model } = await new GLTFLoader().loadAsync(knee ? kneeUrl : spineUrl);
  const { scene, renderer, dispose } = studio();
  scene.add(model);
  const camera = new THREE.OrthographicCamera(-3, 3, 3, -3, 0.1, 35);
  camera.position.set(0, .7, 12);
  camera.lookAt(0, 0, 0);
  const shin = new THREE.Group();
  const patella = model.getObjectByName("right_patella");
  if (knee) {
    model.add(shin);
    shin.attach(model.getObjectByName("right_tibia"));
    shin.attach(model.getObjectByName("right_fibula"));
  }
  host.appendChild(renderer.domElement);
  const gl = renderer.getContext();
  function showFallback() { host.removeAttribute("data-rendered"); }
  renderer.domElement.addEventListener("webglcontextlost", showFallback);
  renderer.domElement.addEventListener("webglcontextrestored", invalidate);
  let yaw = knee ? -.72 : 2.55;
  let targetYaw = yaw;
  let pointer = null, lastX = 0;
  function down(e) {
    if (!e.isPrimary || e.button !== 0) return;
    lastX = e.clientX;
    pointer = e.pointerId;
    host.setPointerCapture(pointer);
  }
  function move(e) {
    if (e.pointerId !== pointer) return;
    targetYaw += (e.clientX - lastX) * .013;
    lastX = e.clientX;
    invalidate();
  }
  function up() { pointer = null; }
  function key(e) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    targetYaw += e.key === "ArrowLeft" ? -.25 : .25;
    invalidate();
  }
  host.addEventListener("pointerdown", down);
  host.addEventListener("pointermove", move);
  host.addEventListener("lostpointercapture", up);
  host.addEventListener("keydown", key);
  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    const half = knee ? 2.88 : 2.45;
    camera.top = half; camera.bottom = -half;
    camera.right = half * w / h; camera.left = -camera.right;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize();
  return {
    resize,
    draw(time, still) {
      if (gl.isContextLost()) return;
      yaw = still ? targetYaw : THREE.MathUtils.lerp(yaw, targetYaw, .16);
      const phase = time * Math.PI / 3;
      model.rotation.y = yaw + (still ? 0 : (knee ? .23 : .55) * Math.sin(phase));
      if (knee) {
        const bend = still ? .05 : .05 + .50 * (1 - Math.cos(phase));
        shin.rotation.x = bend;
        patella.rotation.x = bend * .42;
        patella.position.y = -.26 * Math.sin(bend);
      }
      renderer.render(scene, camera);
      host.dataset.rendered = "true";
    },
    dispose() {
      renderer.domElement.removeEventListener("webglcontextlost", showFallback);
      renderer.domElement.removeEventListener("webglcontextrestored", invalidate);
      host.removeEventListener("pointerdown", down);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("lostpointercapture", up);
      host.removeEventListener("keydown", key);
      host.removeAttribute("data-rendered");
      dispose();
    },
  };
}
