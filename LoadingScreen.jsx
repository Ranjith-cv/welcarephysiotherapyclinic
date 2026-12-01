import { useEffect, useRef, useState } from "react";
import clinicLogo from "./welcare-logo.webp";
import "./loading-screen.css";

const MINIMUM_SCREEN_TIME = 1200;

function waitForImage(image) {
  if (image.complete && image.naturalWidth) return Promise.resolve();
  if (typeof image.decode === "function") return image.decode();
  return new Promise((resolve, reject) => {
    image.onload = resolve;
    image.onerror = reject;
  });
}

export default function LoadingScreen({ onComplete }) {
  const canvasRef = useRef(null);
  const [animationReady, setAnimationReady] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    const startedAt = performance.now();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const previousOverflow = document.body.style.overflow;
    const controller = new AbortController();
    let pageReady = document.readyState === "complete";
    let animationComplete = false;
    let frameRequest = 0;
    let minimumTimer = 0;
    let finishTimer = 0;
    let removeTimer = 0;
    let animationTimeout = 0;
    let cancelled = false;
    let bailedOut = false;

    document.body.style.overflow = "hidden";

    const finishIfReady = () => {
      if (!pageReady || !animationComplete || finishTimer) return;
      const remaining = Math.max(0, MINIMUM_SCREEN_TIME - (performance.now() - startedAt));
      finishTimer = window.setTimeout(() => {
        if (cancelled) return;
        setLeaving(true);
        removeTimer = window.setTimeout(onComplete, 360);
      }, remaining);
    };
    const handlePageLoad = () => {
      pageReady = true;
      finishIfReady();
    };
    window.addEventListener("load", handlePageLoad, { once: true });

    const finishWithFallback = () => {
      animationComplete = true;
      finishIfReady();
    };

    if (prefersReducedMotion || !context) {
      minimumTimer = window.setTimeout(finishWithFallback, MINIMUM_SCREEN_TIME);
    } else {
      animationTimeout = window.setTimeout(() => {
        bailedOut = true;
        controller.abort();
        setAnimationReady(false);
        finishWithFallback();
      }, 8000);
      const play = async () => {
        try {
          const response = await fetch(`${import.meta.env.BASE_URL}welcare-loading.json`, { cache: "force-cache", signal: controller.signal });
          if (!response.ok) throw new Error("Loading animation could not be fetched");
          const animation = await response.json();
          if (cancelled || bailedOut) return;
          const assets = new Map(animation.assets.map((asset) => [asset.id, asset]));
          const images = new Map();
          const layers = animation.layers.filter((layer) => layer.ty === 2);
          const segments = [];
          for (const layer of layers) {
            const previous = segments[segments.length - 1];
            if (previous && previous.refId === layer.refId && previous.end === layer.ip) previous.end = layer.op;
            else segments.push({ refId: layer.refId, start: layer.ip, end: layer.op });
          }

          const getImage = (id) => {
            if (images.has(id)) return images.get(id);
            const asset = assets.get(id);
            if (!asset?.p?.startsWith("data:image/")) throw new Error("Unsupported Lottie image asset");
            const image = new Image();
            image.decoding = "async";
            images.set(id, image);
            image.src = asset.p;
            return image;
          };
          const preloadRange = async (from, to) => {
            const ids = new Set(layers.filter((layer) => layer.op > from && layer.ip < to).map((layer) => layer.refId));
            await Promise.all([...ids].map((id) => waitForImage(getImage(id))));
          };
          const drawFrame = (frame) => {
            context.clearRect(0, 0, animation.w, animation.h);
            const index = Math.max(0, segments.findIndex((segment) => frame < segment.end));
            const current = segments[index];
            const previous = segments[index - 1];
            const currentImage = images.get(current?.refId);
            const previousImage = previous && images.get(previous.refId);
            if (!currentImage?.complete || !currentImage.naturalWidth) return false;
            if (previous && (!previousImage?.complete || !previousImage.naturalWidth)) return false;

            const blend = previous
              ? Math.max(0, Math.min(1, (frame - current.start + 1) / (current.end - current.start)))
              : 1;
            context.globalAlpha = previous ? 1 - blend : 1;
            if (previous) context.drawImage(previousImage, 0, 0, animation.w, animation.h);
            context.globalAlpha = blend;
            context.drawImage(currentImage, 0, 0, animation.w, animation.h);
            context.globalAlpha = 1;
            return true;
          };

          canvas.width = animation.w;
          canvas.height = animation.h;
          context.imageSmoothingEnabled = true;
          context.imageSmoothingQuality = "high";
          let warmedThrough = animation.ip;
          const initialWarm = Math.min(animation.op, animation.ip + 18);
          await preloadRange(animation.ip, initialWarm);
          if (cancelled || bailedOut) return;
          warmedThrough = initialWarm;

          const frameInterval = 1000 / 60;
          const animationStarted = performance.now();
          let lastFrame = -1;
          let lastDrawAt = 0;
          setAnimationReady(true);

          const render = (now) => {
            if (cancelled) return;
            const frame = Math.min(animation.op - 1, animation.ip + Math.floor(((now - animationStarted) / 1000) * animation.fr));
            if (frame !== lastFrame && now - lastDrawAt >= frameInterval - 1) {
              if (drawFrame(frame)) {
                lastFrame = frame;
                lastDrawAt = now;
              }
            }

            if (frame + 7 >= warmedThrough && warmedThrough < animation.op) {
              const nextWarm = Math.min(animation.op, frame + 22);
              const from = warmedThrough;
              warmedThrough = nextWarm;
              preloadRange(from, nextWarm).catch(() => {});
            }

            if (frame >= animation.op - 1) {
              if (lastFrame === frame) {
                animationComplete = true;
                window.clearTimeout(animationTimeout);
                finishIfReady();
                return;
              }
            }
            frameRequest = requestAnimationFrame(render);
          };

          frameRequest = requestAnimationFrame(render);
        } catch {
          if (!cancelled && !bailedOut) {
            window.clearTimeout(animationTimeout);
            minimumTimer = window.setTimeout(finishWithFallback, MINIMUM_SCREEN_TIME);
          }
        }
      };
      play();
    }

    return () => {
      cancelled = true;
      controller.abort();
      window.removeEventListener("load", handlePageLoad);
      cancelAnimationFrame(frameRequest);
      window.clearTimeout(minimumTimer);
      window.clearTimeout(animationTimeout);
      window.clearTimeout(finishTimer);
      window.clearTimeout(removeTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete]);

  return (
    <div className={`loading-screen${animationReady ? " has-lottie" : ""}${leaving ? " is-leaving" : ""}`} role="status" aria-live="polite">
      <div className="loading-screen-content">
        <div className="loading-screen-mark">
          <img className="loading-screen-fallback" src={clinicLogo} alt="Welcare Physiotherapy Clinic" />
          <canvas ref={canvasRef} className="loading-screen-lottie" aria-hidden="true" />
        </div>
        <p className="loading-screen-caption">Welcare Physiotherapy Clinic</p>
        <span className="loading-screen-progress" aria-hidden="true"><i /></span>
      </div>
    </div>
  );
}
