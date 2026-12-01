import { useCallback, useRef, useState } from "react";
import { useVisibleScene } from "./useVisibleScene.js";
import spinePoster from "./images/anatomy/spine-poster.webp";
import kneePoster from "./images/anatomy/knee-poster.webp";
import spineMotion from "./images/anatomy/spine-motion.webp";
import kneeMotion from "./images/anatomy/knee-motion.webp";
import "./anatomy.css";

const load = () => import("./anatomyScene.js");
export default function AnatomyModel({ kind, showCaption = true }) {
  const ref = useRef(null);
  const [interactive, setInteractive] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const fallback = useCallback(() => { setUnavailable(true); setInteractive(false); }, []);
  useVisibleScene(ref, load, kind, interactive, fallback);
  const title = kind === "spine" ? "Lower spine" : "Knee flexion";
  return (
    <figure className="anatomy">
      <div className="anatomy-stage" data-model={kind} ref={ref} role="group" tabIndex={interactive ? 0 : undefined}
        aria-label={interactive ? title + ". Drag or use the arrow keys to rotate." : title}>
        <picture>
          <source media="(prefers-reduced-motion: no-preference)" srcSet={kind === "spine" ? spineMotion : kneeMotion} />
          <img src={kind === "spine" ? spinePoster : kneePoster} alt="" width="400" height="400" />
        </picture>
      </div>
      {showCaption && <>
        <figcaption><strong>{title}</strong>
          {!unavailable && <button type="button" aria-pressed={interactive} onClick={() => setInteractive(value => !value)}>
            {interactive ? "Return to preview" : "Rotate in 3D"}
          </button>}
        </figcaption>
        <small>Adapted from <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html">BodyParts3D</a> © DBCLS · <a href="https://creativecommons.org/licenses/by-sa/2.1/jp/">CC BY-SA 2.1 JP</a></small>
      </>}
    </figure>
  );
}
