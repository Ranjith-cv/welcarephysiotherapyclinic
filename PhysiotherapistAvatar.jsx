import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const motionQuery = "(prefers-reduced-motion: reduce)";

function roundedBox(width, height, depth, radius, material, x, y, z, parent) {
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(width, height, depth, 3, radius), material);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

export default function PhysiotherapistAvatar() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      host.dataset.fallback = "true";
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(64, 64, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 12);
    camera.position.set(0, 0.08, 4.4);
    const root = new THREE.Group();
    scene.add(root);
    scene.add(new THREE.HemisphereLight(0xf2fff8, 0x48665c, 2.1));
    const key = new THREE.DirectionalLight(0xfff0dc, 2.4);
    key.position.set(-2, 3, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x75dbbc, 1.3);
    rim.position.set(3, 1, -2);
    scene.add(rim);

    const materials = {
      skin: new THREE.MeshStandardMaterial({ color: 0xd9a77f, roughness: 0.62 }),
      hair: new THREE.MeshStandardMaterial({ color: 0x263b37, roughness: 0.48 }),
      coat: new THREE.MeshStandardMaterial({ color: 0xf5fbf7, roughness: 0.44 }),
      teal: new THREE.MeshStandardMaterial({ color: 0x087d63, roughness: 0.38, metalness: 0.08 }),
      darkTeal: new THREE.MeshStandardMaterial({ color: 0x124d47, roughness: 0.36, metalness: 0.12 }),
      eye: new THREE.MeshStandardMaterial({ color: 0x173a37, roughness: 0.32 }),
      badge: new THREE.MeshStandardMaterial({ color: 0xc8f4df, roughness: 0.28, metalness: 0.12 }),
    };
    roundedBox(1.18, 0.88, 0.52, 0.2, materials.coat, 0, -0.73, 0, root);
    roundedBox(0.37, 0.62, 0.05, 0.08, materials.teal, 0, -0.69, 0.285, root);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.25, 18), materials.skin);
    neck.position.set(0, -0.12, 0);
    root.add(neck);

    const head = new THREE.Group();
    head.position.set(0, 0.35, 0.02);
    root.add(head);
    const face = new THREE.Mesh(new THREE.SphereGeometry(0.39, 32, 24), materials.skin);
    face.scale.set(0.82, 1, 0.78);
    head.add(face);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.39, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.62), materials.hair);
    hair.scale.set(0.85, 0.9, 0.85);
    hair.position.set(0, 0.11, -0.025);
    head.add(hair);
    const eyeGeo = new THREE.SphereGeometry(0.035, 12, 10);
    for (const x of [-0.105, 0.105]) {
      const eye = new THREE.Mesh(eyeGeo, materials.eye);
      eye.position.set(x, -0.01, 0.288);
      head.add(eye);
    }
    const smile = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.012, 6, 18, Math.PI), materials.darkTeal);
    smile.position.set(0, -0.12, 0.29);
    smile.rotation.z = Math.PI;
    head.add(smile);

    const arms = [];
    for (const side of [-1, 1]) {
      const arm = roundedBox(0.26, 0.68, 0.32, 0.12, materials.coat, side * 0.65, -0.73, 0.01, root);
      arm.rotation.z = side * -0.12;
      arms.push(arm);
    }
    roundedBox(0.19, 0.24, 0.055, 0.035, materials.badge, 0.36, -0.48, 0.3, root);
    roundedBox(0.035, 0.14, 0.018, 0.008, materials.teal, 0.36, -0.48, 0.34, root);
    roundedBox(0.12, 0.035, 0.018, 0.008, materials.teal, 0.36, -0.48, 0.34, root);

    const stethoscopePoints = [
      new THREE.Vector3(-0.18, -0.3, 0.31),
      new THREE.Vector3(-0.25, -0.58, 0.32),
      new THREE.Vector3(-0.2, -0.94, 0.32),
      new THREE.Vector3(0.06, -1.02, 0.32),
      new THREE.Vector3(0.16, -0.82, 0.32),
    ];
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(stethoscopePoints), 32, 0.023, 8, false),
      materials.darkTeal,
    );
    root.add(tube);
    for (const x of [-0.18, 0.18]) {
      const earpiece = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), materials.teal);
      earpiece.position.set(x, -0.3, 0.31);
      root.add(earpiece);
    }

    let frame = 0;
    let visible = false;
    const reducedMotion = window.matchMedia(motionQuery);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) render();
      else cancelAnimationFrame(frame);
    }, { rootMargin: "80px" });

    const render = (now = performance.now()) => {
      frame = 0;
      if (!visible || document.hidden) return;
      if (!reducedMotion.matches) {
        root.position.y = Math.sin(now * 0.0018) * 0.035;
        root.rotation.y = Math.sin(now * 0.0009) * 0.14;
        head.rotation.z = Math.sin(now * 0.0013) * 0.035;
        arms[1].rotation.z = -0.12 + Math.sin(now * 0.0024) * 0.075;
      }
      renderer.render(scene, camera);
      if (!reducedMotion.matches) frame = requestAnimationFrame(render);
    };
    const onVisibilityChange = () => {
      if (document.hidden) cancelAnimationFrame(frame);
      else if (visible) render();
    };
    const onMotionChange = () => {
      if (reducedMotion.matches) cancelAnimationFrame(frame);
      else if (visible) render();
    };
    observer.observe(host);
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotion.removeEventListener("change", onMotionChange);
      scene.traverse((object) => {
        object.geometry?.dispose();
      });
      Object.values(materials).forEach((material) => material.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <span className="chat-character-stage" ref={hostRef} aria-hidden="true" />;
}
