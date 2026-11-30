import { useState, useEffect, useRef } from "react";

import { useVisibleScene } from "./useVisibleScene.js";
const loadModels = () => import("./equipmentScene.js");

const posters = import.meta.glob("./images/equipment/*.webp", { eager: true, query: "?url", import: "default" });

const ITEMS = [
  { k: "ultrasound", c: "#009E49", t: "Therapeutic Ultrasound", s: "Deep tissue inflammation relief" },
  { k: "electro", c: "#0C4DA2", t: "Electrotherapy Unit", s: "Circulation and pain relief" },
  { k: "glove", c: "#0D9488", t: "Robotic Hand Glove", s: "Stroke grip rehabilitation" },
  { k: "needle", c: "#D92323", t: "Dry Needling Needles", s: "Trigger-point release" },
  { k: "tape", c: "#00823B", t: "Therapeutic Tapes", s: "Kinesiology and rigid taping" },
  { k: "band", c: "#C9922B", t: "Resistance Bands", s: "Supervised strengthening" },
  { k: "strap", c: "#0284C7", t: "Stretching Aids", s: "Post-surgical stiffness recovery" },
  { k: "balance", c: "#009E49", t: "Balance Tools", s: "Balance and stability training" },
];
const ROW1 = [0, 2, 4, 6].map((i) => ITEMS[i]);
const ROW2 = [1, 3, 5, 7].map((i) => ITEMS[i]);

const GROUPS = [
  ["Therapeutic Ultrasound and Electrotherapy Units", "Used to reduce deep tissue inflammation, improve circulation, and relieve acute or chronic joint and muscle pain.", "#009E49"],
  ["Robotic Hand Rehabilitation Gloves", "Specialized assistive devices used during stroke and neurological recovery to guide finger movement and rebuild grip strength.", "#0C4DA2"],
  ["Dry Needling and Therapeutic Taping Supplies", "Precision acupuncture-style needles for trigger-point release and elastic kinesiology or rigid tapes for joint support.", "#D92323"],
  ["Exercise and Mobility Rehab Gear", "Resistance bands, stretching aids, and balance tools used for supervised strengthening and post-surgical stiffness recovery.", "#C9922B"],
];

function useIn(th = 0.1) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: th, rootMargin: "0px 0px 60px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [th]);
  return [ref, on];
}

function Tile({ it }) {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * 22}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 22}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const leave = () => {
    const el = ref.current;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };
  return (
    <div className="eq-tile" style={{ "--c": it.c }}>
      <div className="eq-tin" ref={ref} onPointerMove={move} onPointerLeave={leave}>
        <div className="eq-art" data-device={it.k} aria-hidden="true">
          <img className="eq-poster" src={posters[`./images/equipment/${it.k}.webp`]} alt="" width="196" height="196" />
          <i className="eq-floor" />
        </div>
        <h3>{it.t}</h3>
        <p>{it.s}</p>
        <i className="eq-shine" />
      </div>
    </div>
  );
}

function Row({ items, rev, dur }) {
  const set = [...items, ...items, ...items];
  return (
    <div className="eq-row">
      <div className={`eq-mq ${rev ? "rev" : ""}`} style={{ animationDuration: dur }}>
        {[0, 1].map((n) => (
          <div className="eq-set" key={n} aria-hidden={n === 1}>
            {set.map((it, i) => (
              <Tile key={`${n}-${i}`} it={it} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function EquipmentSection() {
  const [ref, on] = useIn();
  const [gref, gon] = useIn(0.08);
  const deck = useRef(null);
  useVisibleScene(deck, loadModels);
  return (
    <section id="equipment" className="eq">
      <style>{CSS}</style>
      <div className="eq-head" ref={ref}>
        <p className={`eq-eyebrow eq-rise ${on ? "in" : ""}`}>OUR EQUIPMENT</p>
        <h2>
          <span className="eq-ln">
            <span className={`eq-rise ${on ? "in" : ""}`} style={{ transitionDelay: "120ms" }}>
              Modern tools, <em>clinically used</em>
            </span>
          </span>
        </h2>
        <p className={`eq-sub eq-rise ${on ? "in" : ""}`} style={{ transitionDelay: "260ms" }}>
          Therapeutic devices, assistive technology and rehab gear used in every supervised session.
        </p>
      </div>

      <div ref={deck} className="eq-deck">
        <Row items={ROW1} dur="60s" />
        <Row items={ROW2} rev dur="68s" />
      </div>

      <div className="eq-groups" ref={gref}>
        {GROUPS.map(([t, d, c], i) => (
          <article
            key={t}
            className={`eq-grp ${gon ? "in" : ""}`}
            style={{ "--c": c, transitionDelay: `${i * 120}ms` }}
          >
            <span className="eq-gn">0{i + 1}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&family=Instrument+Serif:ital@1&display=swap');
.eq{--teal:#009E49;position:relative;background:radial-gradient(900px 420px at 50% 0%,rgba(0,158,73,.07),transparent 70%),#FAF9F5;color:#0B2138;font-family:'Plus Jakarta Sans',system-ui,sans-serif;padding:96px 0 88px;overflow:hidden;line-height:1.5;scroll-margin-top:96px;border-top:1px solid #E3E5E0}
.eq *{box-sizing:border-box}
.eq-head{text-align:center;padding:0 5vw;margin-bottom:32px}
.wc .eq-eyebrow,.eq-eyebrow{color:var(--teal);letter-spacing:.16em;font-weight:700;font-size:.85rem;margin:0 0 14px}
.wc .eq h2,.eq h2{font-size:clamp(2.2rem,4.8vw,3.9rem);line-height:1.05;letter-spacing:-.035em;font-weight:800;margin:0;color:#0B2138}
.eq-ln{display:block;overflow:hidden;padding-bottom:.12em}
.wc .eq h2 em,.eq h2 em{font-family:'Instrument Serif',serif;font-style:italic;font-weight:400;color:var(--teal);letter-spacing:0}
.eq-rise{display:block;opacity:0;transform:translateY(110%);transition:transform .9s cubic-bezier(.2,.8,.2,1),opacity .9s}
.eq-rise.in{opacity:1;transform:none}
.eq-eyebrow.eq-rise,.eq-sub.eq-rise{transform:translateY(22px)}
.eq-eyebrow.eq-rise.in,.eq-sub.eq-rise.in{transform:none}
.eq-sub{font-size:1.12rem;color:#4A5D73;max-width:620px;margin:14px auto 0}
/* marquee rows */
.eq-deck{position:relative}
.eq-models{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent)}
.eq-deck[data-rendered] .eq-poster{visibility:hidden}
.eq-poster{width:100%;height:100%;object-fit:contain;display:block}
.eq-row{overflow:hidden;padding:12px 0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent)}
.eq-mq{display:flex;width:max-content;animation:eqMq linear infinite}
.eq-mq.rev{animation-name:eqMqr}
.eq-row:hover .eq-mq,.eq-row:active .eq-mq{animation-play-state:paused}
.eq-set{display:flex;gap:14px;padding-right:14px}
@keyframes eqMq{to{transform:translateX(-50%)}}
@keyframes eqMqr{from{transform:translateX(-50%)}to{transform:translateX(0)}}
/* tile */
.eq-tile{width:188px;flex:0 0 auto;perspective:900px}
.eq-tin{--rx:0deg;--ry:0deg;--mx:50%;--my:50%;position:relative;height:100%;min-height:178px;border-radius:20px;padding:12px 12px 14px;text-align:center;background:linear-gradient(160deg,#fff,#F4F7F5);border:1px solid rgba(11,33,56,.08);box-shadow:0 18px 40px rgba(11,33,56,.07),inset 0 1px 0 #fff;transform:rotateX(var(--rx)) rotateY(var(--ry));transform-style:preserve-3d;transition:transform .25s ease-out,box-shadow .4s,border-color .4s;overflow:hidden}
.eq-tin:hover{border-color:color-mix(in srgb,var(--c) 55%,#fff);box-shadow:0 30px 60px color-mix(in srgb,var(--c) 24%,transparent),inset 0 1px 0 #fff}
.eq-art{position:relative;width:82px;height:82px;margin:0 auto 6px;transform-style:preserve-3d}
.eq-floor{position:absolute;left:18px;right:18px;bottom:-10px;height:14px;border-radius:50%;background:radial-gradient(closest-side,rgba(11,33,56,.28),transparent);transform:translateZ(-10px)}
.eq-tile h3{font-size:.96rem;line-height:1.25;font-weight:800;letter-spacing:-.01em;margin:6px 0 4px;transform:translateZ(24px);color:#0B2138}
.eq-tile p{margin:0;font-size:.81rem;color:#4A5D73;transform:translateZ(14px)}
.eq-shine{position:absolute;inset:0;background:radial-gradient(200px circle at var(--mx) var(--my),rgba(255,255,255,.75),transparent 60%);opacity:0;transition:opacity .3s;pointer-events:none}
.eq-tin:hover .eq-shine{opacity:1}
/* groups */
.eq-groups{max-width:1200px;margin:48px auto 0;padding:0 5vw;display:grid;grid-template-columns:repeat(2,1fr);gap:20px}
.eq-grp{position:relative;background:#fff;border-radius:26px;padding:26px 28px 26px 34px;border:1px solid rgba(11,33,56,.08);box-shadow:0 12px 30px rgba(11,33,56,.05);opacity:0;transform:translateY(40px);transition:opacity .8s,transform .8s cubic-bezier(.2,.8,.2,1),box-shadow .3s}
.eq-grp.in{opacity:1;transform:none}
.eq-grp:hover{box-shadow:0 22px 46px color-mix(in srgb,var(--c) 22%,transparent);transform:translateY(-5px)}
.eq-grp::before{content:"";position:absolute;left:0;top:26px;bottom:26px;width:5px;border-radius:0 4px 4px 0;background:var(--c)}
.eq-gn{color:var(--c);font-weight:800;font-size:.9rem}
.eq-grp h3{font-size:1.18rem;font-weight:800;margin:4px 0 8px;letter-spacing:-.01em;color:#0B2138}
.eq-grp p{margin:0;color:#4A5D73;font-size:.95rem}
@media(max-width:700px){
 .eq{padding:70px 0 60px}.eq-tile{width:152px}.eq-tin{min-height:160px;padding:10px}.eq-art{width:68px;height:68px}
 .eq-groups{grid-template-columns:1fr}.eq-set{gap:10px;padding-right:10px}.eq-head{margin-bottom:36px}
}
@media(hover:none){.eq-shine{display:none}.eq-tin{transform:none!important}}
@media(prefers-reduced-motion:reduce){.eq *{animation:none!important;transition:none!important}.eq-row{overflow-x:auto}.eq-rise,.eq-grp{opacity:1;transform:none}}
`;
