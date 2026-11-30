import { useEffect, useRef } from "react";
import "./card-model.css";

export default function CardModel({ kind, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const host = ref.current;
    let active = true, visible = false, subscription;
    const observer = new IntersectionObserver(async ([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !subscription) {
        try {
          const { register } = await import("./cardStudio.js");
          if (active && visible && !subscription) subscription = register(host, kind);
        } catch { return; }
      }
      subscription?.show(visible);
    });
    observer.observe(host);
    return () => { active = false; observer.disconnect(); subscription?.remove(); };
  }, [kind]);
  return <div className="card-model" ref={ref} data-icon={kind} aria-hidden="true">{children}</div>;
}
