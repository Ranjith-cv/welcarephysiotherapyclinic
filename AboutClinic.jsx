import CardModel from "./CardModel.jsx";
import { useState, useEffect, useRef } from "react";

import AnatomyModel from "./AnatomyModel.jsx";

const STATS = [
  { k: "rating", c: "#D99A26", s1: "#F3FBF6", s2: "#D4EEDF", tag: "VERIFIED SCORE", to: 5, dec: 1, suf: "", label: "Google rating", foot: "Based on 110 Google reviews" },
  { k: "reviews", c: "#12B76A", s1: "#EEFAF4", s2: "#C9ECDB", tag: "LOCAL TRUST", to: 110, dec: 0, suf: "+", label: "Patient reviews", foot: "Shared by real patients" },
  { k: "modalities", c: "#278D70", s1: "#F1FBF8", s2: "#CFECE4", tag: "CLINICAL SCOPE", to: 23, dec: 0, suf: "", label: "Treatments offered", foot: "Orthopaedic to neurological care" },
];

function useIn(th = 0.2) {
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
      { threshold: th, rootMargin: "0px 0px 40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [th]);
  return [ref, on];
}

function Count({ to, dec, suf, go }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!go) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setV(to);
      return;
    }
    let r;
    let t0;
    const f = (t) => {
      t0 = t0 || t;
      const p = Math.min((t - t0) / 1700, 1);
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) r = requestAnimationFrame(f);
    };
    r = requestAnimationFrame(f);
    return () => cancelAnimationFrame(r);
  }, [go, to]);
  return (
    <>
      {v.toFixed(dec)}
      {suf}
    </>
  );
}

const STAR = "M12 3.2l2.5 5.3 5.8.8-4.2 4.1 1 5.8L12 16.5 6.9 19.2l1-5.8L3.7 9.3l5.8-.8z";

function Scene({ k }) {
  if (k === "rating") {
    return (
      <div className="ab-fallback-medal">
        <i className="ab-fallback-medal-orbit" />
        <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d={STAR} /></svg></span>
      </div>
    );
  }
  if (k === "reviews") {
    return (
      <div className="ab-fallback-orb">
        <i className="ab-fallback-orbit orbit-one" />
        <i className="ab-fallback-orbit orbit-two" />
        <span />
      </div>
    );
  }
  return (
    <div className="ab-fallback-dna">
      {Array.from({ length: 9 }).map((_, index) => <i key={index} style={{ "--i": index }} />)}
    </div>
  );
}

function Stat({ s, i }) {
  const ref = useRef(null);
  const [vis, on] = useIn();
  const move = (e) => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 12}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    const model = el.querySelector(".card-model");
    model?.style.setProperty("--pointer-x", `${(x - 0.5) * 2}`);
    model?.style.setProperty("--pointer-y", `${(y - 0.5) * 2}`);
  };
  const leave = () => {
    const el = ref.current;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.querySelector(".card-model")?.style.setProperty("--pointer-x", "0");
    el.querySelector(".card-model")?.style.setProperty("--pointer-y", "0");
  };
  return (
    <div
      ref={vis}
      className={`ab-cw ${on ? "in" : ""}`}
      style={{ transitionDelay: `${300 + i * 150}ms` }}
    >
      <div className="ab-flt" style={{ animationDelay: `${i * 0.9}s` }}>
        <article
          className="ab-sc"
          ref={ref}
          onPointerMove={move}
          onPointerLeave={leave}
          style={{ "--c": s.c, "--d": `${i * 2.2}s` }}
        >
          <div className="ab-slab" />
          <div className="ab-face">
            <div className="ab-stage" style={{ "--s1": s.s1, "--s2": s.s2 }}>
              <CardModel kind={s.k}><Scene k={s.k} /></CardModel>
              <span className="ab-tag"><i />{s.tag}</span>
            </div>
            <div className="ab-info">
              <span className="ab-number">
                <strong><Count to={s.to} dec={s.dec} suf="" go={on} /></strong>
                {s.suf && <b>{s.suf}</b>}
              </span>
              <span className="ab-lab">{s.label}</span>
              <p className="ab-foot">{s.foot}</p>
            </div>
            <i className="ab-glare" />
          </div>
        </article>
      </div>
    </div>
  );
}

export default function AboutClinic() {
  const [ref, on] = useIn(0.15);
  return (
    <section id="about" className="ab">
      <style>{CSS}</style>
      <div className="ab-wrap" ref={ref}>
        <AnatomyModel kind="spine" />
        <div className="ab-right">
          <p className={`ab-eyebrow ab-rise ${on ? "in" : ""}`}>ABOUT THE CLINIC</p>
          <h2>
            <span className="ab-ln">
              <span className={`ab-rise ${on ? "in" : ""}`} style={{ transitionDelay: "120ms" }}>
                A clinic people <em>recommend.</em>
              </span>
            </span>
          </h2>
          <p className={`ab-lead ab-rise ${on ? "in" : ""}`} style={{ transitionDelay: "260ms" }}>
            Welcare is a physiotherapy centre on Kunnummal Road, Kottacherry, Kanhangad. We treat the
            whole movement problem&mdash;not just the sore spot&mdash;with hands-on manual therapy,
            guided exercise, and clear home plans that fit your daily routine.
          </p>
          <hr className="ab-hr" />
          <div className="ab-cards">
            {STATS.map((s, i) => (
              <Stat key={s.k} s={s} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&family=Instrument+Serif:ital@1&display=swap');
.ab{--teal:#009E49;--gold:#C9922B;background:#FAF9F5;color:#0B2138;font-family:'Plus Jakarta Sans',system-ui,sans-serif;padding:100px 5vw;overflow:hidden;line-height:1.6;scroll-margin-top:96px}
.ab *{box-sizing:border-box}
.ab-wrap{max-width:1300px;margin:0 auto;display:grid;grid-template-columns:.8fr 1.25fr;gap:50px;align-items:center}
.wc .ab-eyebrow,.ab-eyebrow{color:var(--teal);letter-spacing:.16em;font-weight:700;font-size:.85rem;margin:0 0 14px}
.wc .ab h2,.ab h2{font-size:clamp(2.4rem,5.2vw,4.4rem);line-height:1.05;letter-spacing:-.035em;font-weight:800;margin:0;color:#0B2138}
.ab-ln{display:block;overflow:hidden;padding-bottom:.1em}
.wc .ab h2 em,.ab h2 em{font-family:'Instrument Serif',serif;font-style:italic;font-weight:400;color:var(--teal);letter-spacing:0}
.ab-rise{display:block;opacity:0;transform:translateY(110%);transition:transform .9s cubic-bezier(.2,.8,.2,1),opacity .9s}
.ab-rise.in{opacity:1;transform:none}
.ab-eyebrow.ab-rise,.ab-lead.ab-rise{transform:translateY(22px)}
.ab-eyebrow.ab-rise.in,.ab-lead.ab-rise.in{transform:none}
.ab-lead{font-size:1.2rem;color:#4A5D73;max-width:700px;margin:18px 0 28px}
.ab-hr{border:0;height:1px;background:#E2DED4;margin:0 0 34px}
/* responsive Three.js statistic cards */
.ab-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;perspective:1400px}
.ab-cw{min-width:0;opacity:0;transform:perspective(1100px) rotateX(32deg) translate3d(0,54px,-36px);transform-origin:50% 100%;transition:opacity .8s,transform .8s cubic-bezier(.16,1,.3,1);will-change:transform}
.ab-cw.in{opacity:1;transform:none}
.ab-flt{height:100%;animation:abFlt 8s ease-in-out infinite}
@keyframes abFlt{50%{transform:translateY(-5px)}}
.ab-sc{--rx:0deg;--ry:0deg;--mx:50%;--my:50%;position:relative;height:100%;transform-style:preserve-3d;transform:perspective(1200px) rotateX(var(--rx)) rotateY(var(--ry));transition:transform .16s ease-out;isolation:isolate}
.ab-slab{position:absolute;inset:12px 8px -9px;border-radius:32px;background:linear-gradient(145deg,#cbe7d7,#e7f4ec);box-shadow:0 28px 44px -24px rgba(15,120,70,.36);transform:translateZ(-14px);transition:transform .4s}
.ab-sc:hover .ab-slab{transform:translateZ(-24px)}
.ab-face{position:relative;display:flex;height:100%;flex-direction:column;overflow:hidden;padding:14px;border:1px solid #dcefe4;border-radius:34px;background:linear-gradient(160deg,#fff 0%,#fbfefc 62%,#f7fbf8 100%);box-shadow:0 1px 0 #fff inset,0 24px 50px -28px rgba(15,120,70,.32),0 4px 14px -8px rgba(15,120,70,.15);color:#0d3b2b;transition:box-shadow .4s,border-color .4s}
.ab-sc:hover .ab-face{border-color:#9fe0bf;box-shadow:0 1px 0 #fff inset,0 34px 62px -28px rgba(15,140,80,.42),0 0 0 4px rgba(18,183,106,.07)}
.ab-face::before{position:absolute;inset:0;z-index:0;pointer-events:none;background:radial-gradient(280px 190px at var(--mx) var(--my),color-mix(in srgb,var(--c) 8%,transparent),transparent 72%);content:""}
.ab-face::after{position:absolute;inset:-10% auto -10% -70%;z-index:4;width:42%;pointer-events:none;background:linear-gradient(100deg,transparent,rgba(255,255,255,.5),transparent);content:"";transform:skewX(-18deg);animation:abSheen 9s ease-in-out infinite;animation-delay:var(--d)}
@keyframes abSheen{0%,70%{left:-70%}100%{left:135%}}
.ab-stage{position:relative;z-index:1;height:250px;flex:0 0 auto;overflow:hidden;border-radius:24px;background:radial-gradient(circle at 50% 42%,#fff 0,var(--s1) 50%,var(--s2) 100%);isolation:isolate}
.ab-stage::after{position:absolute;inset:0;z-index:2;pointer-events:none;background-image:linear-gradient(rgba(18,150,90,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(18,150,90,.08) 1px,transparent 1px);background-size:26px 26px;-webkit-mask-image:radial-gradient(circle at 50% 50%,#000 0,transparent 72%);mask-image:radial-gradient(circle at 50% 50%,#000 0,transparent 72%);content:""}
.ab-stage .card-model{position:absolute;inset:0;z-index:1}
.ab-tag{position:absolute;top:14px;left:14px;z-index:3;display:inline-flex;align-items:center;gap:8px;padding:7px 13px 7px 11px;border:1px solid color-mix(in srgb,var(--c) 25%,white);border-radius:99px;background:rgba(255,255,255,.82);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:#0b7a46;font-size:.72rem;font-weight:700;letter-spacing:.1em}
.ab-tag i{width:8px;height:8px;flex:none;border-radius:50%;background:var(--c);box-shadow:0 0 0 0 color-mix(in srgb,var(--c) 56%,transparent);animation:abDot 2s infinite}
@keyframes abDot{70%{box-shadow:0 0 0 8px transparent}100%{box-shadow:0 0 0 0 transparent}}
.ab-info{position:relative;z-index:1;padding:18px 10px 10px;transform:translateZ(24px)}
.ab-number{display:flex;min-height:58px;align-items:baseline;gap:2px;color:#0d3b2b;font-variant-numeric:tabular-nums}
.ab-number strong{font:700 clamp(2.8rem,4.6vw,3.85rem)/1 'Plus Jakarta Sans',Inter,system-ui,sans-serif;letter-spacing:-.045em}
.ab-number b{color:#12b76a;font-size:clamp(2.6rem,4.3vw,3.6rem);line-height:1}
.ab-lab{display:block;margin-top:8px;color:#153d2e;font-size:1.13rem;font-weight:700;letter-spacing:-.01em}
.ab-foot{margin:9px 0 0;padding-top:9px;border-top:1px solid rgba(18,90,56,.11);color:#5b7a6d;font-size:.86rem;line-height:1.5}
.ab-glare{position:absolute;inset:0;z-index:5;pointer-events:none;background:radial-gradient(260px circle at var(--mx) var(--my),rgba(255,255,255,.42),transparent 65%);opacity:0;transition:opacity .3s}
.ab-sc:hover .ab-glare{opacity:1}
.ab-fallback-medal,.ab-fallback-orb,.ab-fallback-dna{position:relative;width:64%;height:64%;transform-style:preserve-3d}
.ab-fallback-medal{display:grid;place-items:center}
.ab-fallback-medal::before{position:absolute;width:56%;aspect-ratio:1;border:9px solid #daa640;border-radius:50%;background:radial-gradient(circle at 32% 25%,#fff0b6,#dba33c 58%,#9a671c);box-shadow:0 12px 24px #9a671c45,inset 0 0 0 3px #fff8;content:""}
.ab-fallback-medal-orbit{position:absolute;width:92%;height:62%;border:2px solid #56bb89;border-radius:50%;transform:rotateX(62deg) rotateZ(-20deg)}
.ab-fallback-medal span{position:relative;z-index:1;display:grid;width:32%;aspect-ratio:1;place-items:center}
.ab-fallback-medal svg{width:100%;fill:#8f6313;filter:drop-shadow(0 2px 2px #fff7)}
.ab-fallback-orb{display:grid;place-items:center}
.ab-fallback-orb>span{position:relative;z-index:1;width:42%;aspect-ratio:1;border:1px solid #ffffffb8;border-radius:50%;background:radial-gradient(circle at 30% 25%,#d6fff0,#4bc28e 58%,#087447);box-shadow:0 10px 28px #12b76a40,inset -7px -9px 15px #00634255}
.ab-fallback-orbit{position:absolute;width:100%;height:48%;border:2px solid #51c48c88;border-radius:50%;transform:rotateX(64deg)}
.ab-fallback-orbit::after{position:absolute;top:50%;left:0;width:8px;aspect-ratio:1;border-radius:50%;background:#dba33c;content:""}
.orbit-two{transform:rotateX(58deg) rotateY(58deg)}
.ab-fallback-dna{display:flex;flex-direction:column;align-items:center;justify-content:space-evenly}
.ab-fallback-dna i{position:relative;width:68%;height:5px;border-radius:6px;background:linear-gradient(90deg,#16845e,#a8e0c5 48%,#247ca0);box-shadow:0 2px 5px #0b7a4630}
.ab-fallback-dna i:nth-child(odd){transform:translateX(10px) rotate(6deg)}
.ab-fallback-dna i:nth-child(even){transform:translateX(-10px) rotate(-6deg)}
@media(max-width:1100px){.ab-wrap{grid-template-columns:1fr;gap:20px}.ab-cards{gap:20px}}
@media(max-width:960px){.ab-cards{grid-template-columns:1fr;max-width:480px;margin:0 auto;gap:20px}}
@media(min-width:1101px) and (max-width:1366px){.ab{padding:84px 4vw}.ab-wrap{grid-template-columns:.72fr 1.28fr;gap:32px}.ab-cards{gap:12px}.ab-face{padding:11px}.ab-stage{height:clamp(172px,16vw,210px);border-radius:20px}.ab-tag{top:11px;left:10px;gap:6px;padding:6px 9px;font-size:.61rem;letter-spacing:.07em}.ab-info{padding:15px 7px 8px}.ab-number strong{font-size:clamp(2.35rem,3.6vw,3.1rem)}.ab-number b{font-size:clamp(2.3rem,3.4vw,3rem)}.ab-lab{font-size:.96rem}.ab-foot{font-size:.76rem}}
@media(max-width:700px){.ab{padding:64px 5vw}.ab-stage{height:220px}.ab-face{padding:12px;border-radius:28px}.ab-info{padding:16px 8px 9px}.ab-number{min-height:52px}.ab-number strong{font-size:2.9rem}.ab-number b{font-size:2.7rem}.ab-lab{font-size:1.08rem}}
@media(hover:none){.ab-glare{display:none}.ab-sc{transform:none!important}}
@media(prefers-reduced-motion:reduce){.ab *{animation:none!important;transition:none!important}.ab-cw,.ab-rise{opacity:1;transform:none}}
`;
