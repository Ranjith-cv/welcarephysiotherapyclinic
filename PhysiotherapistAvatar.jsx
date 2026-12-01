import { useEffect, useRef } from "react";
import spriteSrc from "./images/physiotherapist-avatar.webp";
import manifest from "./physiotherapist-avatar-frames.json";

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export default function PhysiotherapistAvatar({ variant = "full" }) {
  const hostRef = useRef(null);
  const isBadge = variant === "badge";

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

    const tileW = manifest.tileW || manifest.tile || 128;
    const tileH = manifest.tileH || manifest.tile || 256;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const renderW = Math.round((isBadge ? 38 : 92) * dpr);
    const renderH = Math.round((isBadge ? 38 : 92 * (tileH / tileW)) * dpr);
    canvas.width = renderW;
    canvas.height = renderH;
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
    const { columns, fps, sequence } = manifest;
    const frameDuration = 1000 / (fps || 15);

    const drawTile = (seqIndex) => {
      if (!loaded || cancelled) return;
      const tileIndex = sequence[seqIndex] ?? 0;
      if (tileIndex === lastDrawn) return;
      const sx = (tileIndex % columns) * tileW;
      const sy = Math.floor(tileIndex / columns) * tileH;
      ctx.clearRect(0, 0, renderW, renderH);
      if (isBadge) {
        // Crop centered around the head, headset, and upper coat collar
        const crop = Math.round(tileW * 0.62);
        const cx = sx + Math.round((tileW - crop) * 0.56);
        const cy = sy + 1;
        ctx.drawImage(sprite, cx, cy, crop, crop, 0, 0, renderW, renderH);
      } else {
        ctx.drawImage(sprite, sx, sy, tileW, tileH, 0, 0, renderW, renderH);
      }
      lastDrawn = tileIndex;
    };

    const tick = (now = performance.now()) => {
      rafId = 0;
      if (cancelled || !loaded || !visible || document.hidden) return;
      if (reducedMotion.matches || isBadge) {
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
  }, [isBadge]);

  return (
    <span
      className={isBadge ? "chat-head-avatar" : "chat-character-stage"}
      ref={hostRef}
      aria-hidden="true"
    />
  );
}
