import { useEffect } from "react";

// Import and draw a scene only when its host is visible. A static poster remains on failure.
export function useVisibleScene(ref, load, kind, enabled = true, onUnavailable) {
  useEffect(() => {
    if (!enabled) return;
    const host = ref.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let scene, loading, visible = false, disposed = false, frame = 0, time = 0, previous = 0;

    function render(now) {
      frame = 0;
      if (disposed || !visible || document.hidden || !scene) return;
      if (!motion.matches && previous) time += Math.min(now - previous, 64) / 1000;
      previous = now;
      scene.draw(time, motion.matches);
      if (!motion.matches) invalidate();
    }
    function invalidate() {
      if (scene && visible && !document.hidden && !frame) frame = requestAnimationFrame(render);
    }
    function refresh() {
      previous = 0;
      if (!visible || document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
        return;
      }
      if (!loading) {
        loading = load().then(module => disposed ? null : module.mount(host, kind, invalidate)).then(result => {
          if (disposed) result?.dispose();
          else { scene = result; invalidate(); }
        }).catch(() => {
          if (disposed) return;
          host.removeAttribute("data-rendered");
          onUnavailable?.();
        });
      }
      invalidate();
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); });
    const size = new ResizeObserver(() => { scene?.resize(); invalidate(); });
    observer.observe(host);
    size.observe(host);
    motion.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    host.addEventListener("scroll", invalidate, true);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      size.disconnect();
      host.removeEventListener("scroll", invalidate, true);
      document.removeEventListener("visibilitychange", refresh);
      motion.removeEventListener("change", refresh);
      scene?.dispose();
    };
  }, [ref, load, kind, enabled, onUnavailable]);
}
