import { useEffect, useRef } from "react";
import "./card-model.css";

export default function CardModel({ kind, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const host = ref.current;
    let active = true, visible = false, subscription;
    const fallbackTimer = window.setTimeout(() => {
      if (active && !host.dataset.rendered) host.dataset.fallback = "true";
    }, 1800);
    host.dataset.loading = "true";
    const load = async () => {
      try {
        const { register } = await import("./cardStudio.js");
        if (active && visible && !subscription) subscription = register(host, kind);
        subscription?.show(visible);
      } catch {
        if (active) {
          host.removeAttribute("data-loading");
          host.dataset.fallback = "true";
        }
      }
    };
    if (!("IntersectionObserver" in window)) {
      visible = true;
      load();
      return () => { active = false; window.clearTimeout(fallbackTimer); subscription?.remove(); };
    }
    const observer = new IntersectionObserver(async ([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !subscription) {
        await load();
      }
      subscription?.show(visible);
    });
    observer.observe(host);
    return () => { active = false; window.clearTimeout(fallbackTimer); observer.disconnect(); subscription?.remove(); };
  }, [kind]);
  return <div className="card-model" ref={ref} data-icon={kind} data-loading="true" aria-hidden="true">{children}</div>;
}
