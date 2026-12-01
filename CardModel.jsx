import { useEffect, useRef } from "react";
import "./card-model.css";

let studioPromise;
function loadStudio() {
  if (!studioPromise) {
    studioPromise = import("./cardStudio.js").catch((error) => {
      studioPromise = null;
      throw error;
    });
  }
  return studioPromise;
}

// Warm the shared Three.js studio once initial hero paint settles so card
// canvases already display their 3D icon instead of flashing the CSS fallback.
function warmStudio() {
  if (typeof window === "undefined") return;
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(() => { loadStudio().catch(() => {}); }, { timeout: 1200 });
  } else {
    window.setTimeout(() => { loadStudio().catch(() => {}); }, 250);
  }
}

export default function CardModel({ kind, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const host = ref.current;
    let active = true;
    let visible = false;
    let subscription;
    let loadingStarted = false;
    let fallbackTimer = 0;

    const armFallback = () => {
      if (fallbackTimer) return;
      fallbackTimer = window.setTimeout(() => {
        if (active && !host.dataset.rendered) {
          host.removeAttribute("data-loading");
          host.dataset.fallback = "true";
        }
      }, 6000);
    };

    const ensureLoaded = async () => {
      if (loadingStarted || subscription) return;
      loadingStarted = true;
      armFallback();
      try {
        const { register } = await loadStudio();
        if (!active || subscription) return;
        subscription = register(host, kind);
        window.clearTimeout(fallbackTimer);
        fallbackTimer = 0;
        subscription.show(visible);
      } catch {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = 0;
        if (active) {
          host.removeAttribute("data-loading");
          host.dataset.fallback = "true";
        }
      }
    };

    host.dataset.loading = "true";
    host.removeAttribute("data-fallback");
    warmStudio();

    if (!("IntersectionObserver" in window)) {
      visible = true;
      ensureLoaded();
      return () => {
        active = false;
        window.clearTimeout(fallbackTimer);
        subscription?.remove();
      };
    }

    // Preload and draw frame 0 ahead of scroll; animate continuously only near view.
    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          preloadObserver.disconnect();
          ensureLoaded();
        }
      },
      { rootMargin: "1400px 0px" }
    );

    const visibleObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !subscription) ensureLoaded();
        subscription?.show(visible);
      },
      { rootMargin: "120px 0px" }
    );

    preloadObserver.observe(host);
    visibleObserver.observe(host);

    return () => {
      active = false;
      window.clearTimeout(fallbackTimer);
      preloadObserver.disconnect();
      visibleObserver.disconnect();
      subscription?.remove();
    };
  }, [kind]);
  return <div className="card-model" ref={ref} data-icon={kind} data-loading="true" aria-hidden="true">{children}</div>;
}
