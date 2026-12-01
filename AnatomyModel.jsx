import { useCallback, useRef, useState } from "react";
import { useVisibleScene } from "./useVisibleScene.js";
import spinePoster from "./images/anatomy/spine-poster.webp";
import kneePoster from "./images/anatomy/knee-poster.webp";
import spineMotion from "./images/anatomy/spine-motion.webp";
import kneeMotion from "./images/anatomy/knee-motion.webp";
import "./anatomy.css";

const load = () => import("./anatomyScene.js");
export default function AnatomyModel({ kind }) {
  const ref = useRef(null);
  const [unavailable, setUnavailable] = useState(false);
  const fallback = useCallback(() => { setUnavailable(true); }, []);
  useVisibleScene(ref, load, kind, false, fallback);
  const title = kind === "spine" ? "Lower spine" : "Knee flexion";
  return (
    <figure className="anatomy" data-unavailable={unavailable ? "true" : undefined}>
      <div className="anatomy-stage" data-model={kind} ref={ref} role="img" aria-label={title}>
        <picture>
          <source media="(prefers-reduced-motion: no-preference)" srcSet={kind === "spine" ? spineMotion : kneeMotion} />
          <img src={kind === "spine" ? spinePoster : kneePoster} alt="" width="400" height="400" />
        </picture>
      </div>
    </figure>
  );
}
