import { MathUtils, Object3D } from "three";

// Apply the Three.js world transforms to HTML so every quote stays selectable and sharp.
export function createReviewDeck(host, initial) {
  const cards = Array.from(host.children);
  const pose = new Object3D();
  let position = initial, frame = 0;
  let width = host.clientWidth;
  function paint() {
    cards.forEach((card, index) => {
      const offset = MathUtils.euclideanModulo(index - position + cards.length / 2, cards.length) - cards.length / 2;
      const depth = Math.abs(offset);
      card.style.visibility = depth < 2 ? "visible" : "hidden";
      if (depth >= 2) return;
      pose.position.set(offset * width * .105, depth * 7, -depth * 112);
      pose.rotation.set(depth * .025, -offset * .17, offset * .036);
      pose.updateMatrix();
      card.style.transform = `matrix3d(${pose.matrix.elements.join(",")})`;
      card.style.zIndex = String(100 - Math.round(depth * 40));
      card.style.opacity = String(Math.min(1, 2 - depth));
    });
  }
  const size = new ResizeObserver(() => { width = host.clientWidth; paint(); });
  size.observe(host);
  paint();
  return {
    move(target, instant) {
      cancelAnimationFrame(frame);
      const from = position;
      const start = performance.now();
      function step(now) {
        const t = instant ? 1 : MathUtils.clamp((now - start) / 620, 0, 1);
        position = MathUtils.lerp(from, target, MathUtils.smootherstep(t, 0, 1));
        paint();
        if (t < 1) frame = requestAnimationFrame(step);
      }
      step(start);
    },
    dispose() {
      cancelAnimationFrame(frame);
      size.disconnect();
      cards.forEach(card => card.removeAttribute("style"));
    },
  };
}
