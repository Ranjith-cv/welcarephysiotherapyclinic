import { useRef } from "react";
import { useVisibleScene } from "./useVisibleScene.js";
import spinePoster from "./images/anatomy/spine-poster.webp";
import kneePoster from "./images/anatomy/knee-poster.webp";
import "./anatomy.css";

const load = () => import("./anatomyScene.js");
export default function AnatomyModel({ kind }) {
  const ref = useRef(null);
  useVisibleScene(ref, load, kind);
  const title = kind === "spine" ? "Lower spine" : "Knee flexion";
  return (
    <figure className="anatomy">
      <div className="anatomy-stage" data-model={kind} ref={ref} role="group" tabIndex={0}
        aria-label={title + ". Drag or use the left and right arrow keys to rotate."}>
        <img src={kind === "spine" ? spinePoster : kneePoster} alt="" loading="lazy" />
      </div>
      <figcaption><strong>{title}</strong><span>Drag to rotate</span></figcaption>
      <small>Adapted from <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html">BodyParts3D</a> © DBCLS · <a href="https://creativecommons.org/licenses/by-sa/2.1/jp/">CC BY-SA 2.1 JP</a></small>
    </figure>
  );
}
