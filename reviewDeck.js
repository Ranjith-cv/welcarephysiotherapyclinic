import { MathUtils, Object3D } from "three";

// Keep one real, accessible DOM card per review. Wrap its projected position
// offscreen, so the same card can pass the centre repeatedly without clones.
export function createReviewDeck(viewport, onCenter) {
  const cards = Array.from(viewport.firstElementChild.children);
  const pose = new Object3D();
  let position = 0, destination = null, stride = 1, half = 1;
  let frame = 0, last = 0, center = -1, visible = false;
  let automatic = false, hovering = false, dragging = false, reduced = false, dragTravel = 0;
  const count = cards.length;

  function paint() {
    const next = MathUtils.euclideanModulo(Math.round(position), count);
    if (next !== center) { center = next; onCenter(next); }
    cards.forEach((card, index) => {
      const distance = MathUtils.euclideanModulo(index - position + count / 2, count) - count / 2;
      const x = distance * stride;
      const shown = Math.abs(x) < half + stride;
      card.style.visibility = shown ? "visible" : "hidden";
      if (!shown) return;
      const d = MathUtils.clamp(x / half, -1.5, 1.5);
      const depth = Math.abs(d);
      pose.position.set(0, 0, reduced ? 0 : -depth * 80);
      pose.rotation.y = reduced ? 0 : MathUtils.degToRad(-d * 26);
      pose.scale.setScalar(reduced ? 1 : 1 - depth * .08);
      pose.updateMatrix();
      card.style.transform = `translate3d(${x}px,0,0) perspective(1100px) matrix3d(${pose.matrix.elements.join(",")})`;
      card.style.opacity = String(1 - depth * .3);
    });
  }
  function tick(now) {
    frame = 0;
    const dt = last ? Math.min(now - last, 50) : 0;
    last = now;
    if (destination !== null) {
      position = reduced ? destination : MathUtils.damp(position, destination, 10, dt / 1000);
      if (Math.abs(destination - position) < .001) { position = destination; destination = null; }
    } else if (automatic && !hovering && !dragging && !reduced) {
      position += dt * .045 / stride;
    }
    paint();
    if (destination !== null || (automatic && !hovering && !dragging && !reduced)) schedule();
  }
  function schedule() {
    if (visible && !document.hidden && !frame) frame = requestAnimationFrame(tick);
  }
  function resize() {
    half = Math.max(1, viewport.clientWidth / 2);
    stride = cards[0].offsetWidth + parseFloat(getComputedStyle(viewport).getPropertyValue("--review-gap"));
    paint();
  }
  function refresh() {
    cancelAnimationFrame(frame); frame = last = 0;
    schedule();
  }
  function setVisibility(entries) { visible = entries[0].isIntersecting; refresh(); }
  const observer = new IntersectionObserver(setVisibility);
  const size = new ResizeObserver(resize);
  viewport.classList.add("with-depth");
  resize();
  observer.observe(viewport);
  size.observe(viewport);
  document.addEventListener("visibilitychange", refresh);
  return {
    play(enabled, still) { automatic = enabled; reduced = still; refresh(); paint(); },
    hover(value) { hovering = value; refresh(); },
    dragStart() { dragging = true; dragTravel = 0; destination = null; refresh(); },
    dragBy(pixels) { position -= pixels / stride; dragTravel += Math.abs(pixels); paint(); },
    dragEnd() {
      if (!dragging) return;
      dragging = false;
      if (dragTravel > 5) destination = Math.round(position);
      refresh();
    },
    step(delta) { destination = Math.round(destination ?? position) + delta; refresh(); },
    dispose() {
      observer.disconnect(); size.disconnect(); cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", refresh);
      viewport.classList.remove("with-depth");
      cards.forEach(card => card.removeAttribute("style"));
    },
  };
}
