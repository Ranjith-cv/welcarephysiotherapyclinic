import { useEffect, useRef } from "react";
import spriteSrc from "./images/physiotherapist-avatar.webp";
import manifest from "./physiotherapist-avatar-frames.json";

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export default function PhysiotherapistAvatar() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) {
      host.dataset.fallback = "true";
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const renderSize = Math.round(64 * dpr);
    canvas.width = renderSize;
    canvas.height = renderSize;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    host.appendChild(canvas);

    const sprite = new Image();
    sprite.decoding = "async";

    let rafId = 0;
    let visible = false;
    let loaded = false;
    let cancelled = false;
    let lastDrawn = -1;
    let startAt = 0;
    const reducedMotion = window.matchMedia(MOTION_QUERY);
    const { tile, columns, fps, sequence } = manifest;
    const frameDuration = 1000 / (fps || 15);

    const drawTile = (seqIndex) => {
      if (!loaded || cancelled) return;
      const tileIndex = sequence[seqIndex] ?? 0;
      if (tileIndex === lastDrawn) return;
      const sx = (tileIndex % columns) * tile;
      const sy = Math.floor(tileIndex / columns) * tile;
      ctx.clearRect(0, 0, renderSize, renderSize);
      ctx.drawImage(sprite, sx, sy, tile, tile, 0, 0, renderSize, renderSize);
      lastDrawn = tileIndex;
    };

    const tick = (now = performance.now()) => {
      rafId = 0;
      if (cancelled || !loaded || !visible || document.hidden) return;
      if (reducedMotion.matches) {
        drawTile(0);
        return;
      }
      const elapsed = Math.max(0, now - startAt);
      const seqIndex = Math.floor(elapsed / frameDuration) % sequence.length;
      drawTile(seqIndex);
      rafId = requestAnimationFrame(tick);
    };

    const startOrStop = () => {
      if (visible && !document.hidden && loaded) {
        if (!rafId) tick();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    sprite.onload = () => {
      if (cancelled) return;
      loaded = true;
      startAt = performance.now();
      drawTile(0);
      startOrStop();
    };
    sprite.onerror = () => {
      if (cancelled) return;
      canvas.remove();
      host.dataset.fallback = "true";
    };
    sprite.src = spriteSrc;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        startOrStop();
      },
      { rootMargin: "80px" }
    );
    observer.observe(host);

    const onVisibility = () => startOrStop();
    const onMotion = () => {
      lastDrawn = -1;
      startOrStop();
    };
    document.addEventListener("visibilitychange", onVisibility);
    reducedMotion.addEventListener("change", onMotion);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      reducedMotion.removeEventListener("change", onMotion);
      sprite.onload = null;
      sprite.onerror = null;
      sprite.src = "";
      canvas.remove();
    };
  }, []);

  return <span className="chat-character-stage" ref={hostRef} aria-hidden="true" />;
}
