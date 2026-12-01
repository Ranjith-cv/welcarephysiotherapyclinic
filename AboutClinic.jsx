import CardModel from "./CardModel.jsx";
import { useState, useEffect, useRef } from "react";

import AnatomyModel from "./AnatomyModel.jsx";

const STATS = [
  { k: "coin", c: "#EDB95B", tag: "VERIFIED SCORE", to: 5, dec: 1, suf: "", label: "Google rating", foot: "Based on 110 Google reviews" },
  { k: "bars", c: "#5ED9C0", tag: "LOCAL TRUST", to: 110, dec: 0, suf: "+", label: "Patient reviews", foot: "Shared by real patients" },
  { k: "gimbal", c: "#83B8FF", tag: "CLINICAL SCOPE", to: 23, dec: 0, suf: "", label: "Treatments offered", foot: "Orthopaedic to neurological care" },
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

/* ---------- premium 3D stat objects ---------- */
function Box({ w, h, d, x, y, delay }) {
  return (
    <div
      className="ab-bx ab-bar"
      style={{ width: w, height: h, left: x, top: y, animationDelay: `${delay}s` }}
    >
      <i className="ab-f ab-ft" style={{ width: w, height: h, transform: `translateZ(${d / 2}px)` }} />
      <i
        className="ab-f ab-bk"
        style={{ width: w, height: h, transform: `rotateY(180deg) translateZ(${d / 2}px)` }}
      />
      <i
        className="ab-f ab-rt"
        style={{
          width: d,
          height: h,
          left: (w - d) / 2,
          transform: `rotateY(90deg) translateZ(${w / 2}px)`,
        }}
      />
      <i
        className="ab-f ab-lf"
        style={{
          width: d,
          height: h,
          left: (w - d) / 2,
          transform: `rotateY(-90deg) translateZ(${w / 2}px)`,
        }}
      />
      <i
        className="ab-f ab-tp2"
        style={{
          width: w,
          height: d,
          top: (h - d) / 2,
          transform: `rotateX(90deg) translateZ(${h / 2}px)`,
        }}
      />
    </div>
  );
}

const STAR = "M12 3.2l2.5 5.3 5.8.8-4.2 4.1 1 5.8L12 16.5 6.9 19.2l1-5.8L3.7 9.3l5.8-.8z";

function Scene({ k }) {
  if (k === "coin") {
    return (
      <div className="ab-obj ab-coin">
        {Array.from({ length: 9 }).map((_, n) => (
          <i key={n} className="ab-disc" style={{ transform: `translateZ(${(n - 4) * 2.2}px)` }} />
        ))}
        {[0, 1].map((n) => (
          <i
            key={n}
            className="ab-cface"
            style={{ transform: `${n ? "rotateY(180deg) " : ""}translateZ(10.6px)` }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={STAR} />
            </svg>
          </i>
        ))}
      </div>
    );
  }
  if (k === "bars") {
    return (
      <div className="ab-obj ab-sway">
        {[
          [8, 36],
          [27, 52],
          [46, 44],
          [65, 70],
          [84, 90],
        ].map(([x, h], n) => (
          <Box key={n} w={14} h={h} d={14} x={x} y={100 - h} delay={n * 0.22} />
        ))}
        <i className="ab-plinth" />
      </div>
    );
  }
  return (
    <div className="ab-obj">
      <i className="ab-gring ab-g1" />
      <i className="ab-gring ab-g2" />
      <i className="ab-gring ab-g3" />
      <i className="ab-gcore" />
    </div>
  );
}

function Stat({ s, i }) {
  const ref = useRef(null);
  const [vis, on] = useIn();
  const move = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 12}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const leave = () => {
    const el = ref.current;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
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
            <span className="ab-tag">
              <i />
              {s.tag}
            </span>
            <div className="ab-mid">
              <strong>
                <Count to={s.to} dec={s.dec} suf={s.suf} go={on} />
              </strong>
              <div className="ab-sstage">
                <CardModel kind={s.k}><Scene k={s.k} /></CardModel>
              </div>
            </div>
            <span className="ab-lab">{s.label}</span>
            <div className="ab-foot">{s.foot}</div>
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
/* stat cards: dark premium glass */
.ab-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;perspective:1400px}
.ab-cw{opacity:0;transform:perspective(1100px) rotateX(32deg) translate3d(0,64px,-45px);transform-origin:50% 100%;transition:opacity .85s,transform .85s cubic-bezier(.16,1,.3,1);will-change:transform}
.ab-cw.in{opacity:1;transform:none}
.ab-flt{animation:abFlt 8s cubic-bezier(.45,0,.55,1) infinite;height:100%}
@keyframes abFlt{50%{transform:translateY(-6px)}}
.ab-sc{--rx:0deg;--ry:0deg;--mx:50%;--my:50%;position:relative;height:100%;transform-style:preserve-3d;transform:perspective(1100px) rotateX(var(--rx)) rotateY(var(--ry));transition:transform .18s ease-out;isolation:isolate}
.ab-slab{position:absolute;inset:10px 6px -10px;border-radius:24px;background:#071419;box-shadow:0 34px 50px rgba(11,31,38,.35);transform:translateZ(-16px);transition:transform .4s}
.ab-sc:hover .ab-slab{transform:translateZ(-34px)}
.ab-face{position:relative;height:100%;min-height:228px;border-radius:24px;padding:17px 18px 16px;overflow:hidden;display:flex;flex-direction:column;border:1px solid transparent;background:linear-gradient(165deg,#152e38 0%,#0b2028 56%,#07171e 100%) padding-box,linear-gradient(135deg,color-mix(in srgb,var(--c) 88%,white),rgba(255,255,255,.12) 42%,color-mix(in srgb,var(--c) 56%,#103b49)) border-box;box-shadow:inset 0 1px 0 rgba(255,255,255,.2),inset 0 -30px 50px rgba(0,0,0,.24),0 16px 32px rgba(11,31,38,.12);color:#fff;transition:box-shadow .4s ease,filter .4s ease}
.ab-cw:nth-child(2) .ab-face{background:linear-gradient(165deg,#103b42 0%,#09262c 56%,#07171e 100%) padding-box,linear-gradient(135deg,color-mix(in srgb,var(--c) 88%,white),rgba(255,255,255,.12) 42%,#167e79) border-box}
.ab-cw:nth-child(3) .ab-face{background:linear-gradient(165deg,#112d46 0%,#0a202e 56%,#07171e 100%) padding-box,linear-gradient(135deg,color-mix(in srgb,var(--c) 88%,white),rgba(255,255,255,.12) 42%,#2867aa) border-box}
.ab-sc:hover .ab-face{box-shadow:inset 0 1px 0 rgba(255,255,255,.27),inset 0 -30px 50px rgba(0,0,0,.2),0 24px 48px color-mix(in srgb,var(--c) 20%,transparent);filter:saturate(1.12)}
.ab-face::before{content:"";position:absolute;inset:0;background:radial-gradient(rgba(255,255,255,.075) 1px,transparent 1.4px) 0 0/17px 17px,radial-gradient(300px 240px at var(--mx) var(--my),color-mix(in srgb,var(--c) 24%,transparent),transparent 72%),linear-gradient(125deg,transparent 38%,rgba(255,255,255,.035) 52%,transparent 66%);background-size:17px 17px,auto,230% 230%;background-position:0 0,center,0% 0%;animation:abPrism 12s ease-in-out infinite;pointer-events:none}
@keyframes abPrism{0%,100%{background-position:0 0,center,0% 0%}50%{background-position:0 0,center,100% 100%}}
.ab-face::after{content:"";position:absolute;top:-10%;bottom:-10%;width:45%;left:-70%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.13),transparent);transform:skewX(-18deg);animation:abSheen 8s ease-in-out infinite;animation-delay:var(--d);pointer-events:none}
@keyframes abSheen{0%,60%{left:-70%}100%{left:130%}}
.ab-tag{position:relative;display:inline-flex;align-items:center;gap:8px;color:var(--c);font-weight:700;font-size:.66rem;letter-spacing:.18em}
.ab-tag i{width:7px;height:7px;border-radius:50%;background:var(--c);box-shadow:0 0 12px var(--c);animation:abDot 2s infinite}
@keyframes abDot{50%{opacity:.35}}
.ab-mid{position:relative;display:flex;align-items:center;justify-content:space-between;gap:8px;flex:1;margin:10px 0 4px}
.ab-face strong{font-size:clamp(2.2rem,3.3vw,3.1rem);line-height:1;font-weight:800;letter-spacing:-.04em;background:linear-gradient(180deg,#fff,color-mix(in srgb,var(--c) 55%,#fff));-webkit-background-clip:text;background-clip:text;color:transparent;transform:translateZ(40px);font-variant-numeric:tabular-nums}
.ab-sstage{position:relative;flex:0 0 auto;--os:.8;width:clamp(72px,7vw,88px);height:clamp(72px,7vw,88px);perspective:600px;display:grid;place-items:center;transform:translateZ(60px);animation:abFlt 5s ease-in-out infinite;transition:scale .5s cubic-bezier(.2,.8,.2,1)}
.ab-sc:hover .ab-sstage{scale:1.12}
.ab-lab{position:relative;font-weight:700;font-size:1rem;letter-spacing:-.005em}
.ab-foot{position:relative;margin-top:10px;padding-top:9px;border-top:1px solid rgba(255,255,255,.12);font-size:.8rem;color:rgba(255,255,255,.62)}
.ab-glare{position:absolute;inset:0;background:radial-gradient(240px circle at var(--mx) var(--my),rgba(255,255,255,.16),transparent 60%);opacity:0;transition:opacity .3s;pointer-events:none}
.ab-sc:hover .ab-glare{opacity:1}
/* 3D objects (100px stage) */
.ab-obj{position:relative;width:100px;height:100px;transform-style:preserve-3d;scale:var(--os,1)}
.ab-obj i,.ab-obj div{position:absolute;display:block}
.ab-coin{animation:abCoin 9s linear infinite}
@keyframes abCoin{from{transform:rotateX(-12deg) rotateY(0)}to{transform:rotateX(-12deg) rotateY(360deg)}}
.ab-disc{left:4px;top:4px;width:92px;height:92px;border-radius:50%;background:conic-gradient(from 20deg,#8f6313,#f8e0a0,#C9922B,#fff3c9,#a87a1c,#f1d489,#8f6313)}
.ab-cface{left:11px;top:11px;width:78px;height:78px;border-radius:50%;display:grid!important;place-items:center;background:radial-gradient(circle at 35% 28%,#fff3c9,#E3B24D 55%,#a87a1c);box-shadow:inset 0 0 0 3px rgba(143,99,19,.35),inset 0 2px 6px rgba(255,255,255,.6)}
.ab-cface svg{width:48px;height:48px;fill:#8f6313;filter:drop-shadow(0 1px 0 rgba(255,255,255,.6))}
.ab-sway{animation:abSw 7s ease-in-out infinite}
@keyframes abSw{0%,100%{transform:rotateX(-16deg) rotateY(-38deg)}50%{transform:rotateX(-16deg) rotateY(38deg)}}
.ab-bx{transform-style:preserve-3d;transform-origin:50% 100%}
.ab-bar{animation:abRise 3.6s ease-in-out infinite}
@keyframes abRise{0%,100%{transform:scaleY(.6)}50%{transform:scaleY(1)}}
.ab-f{left:0;top:0}
.ab-ft{background:linear-gradient(160deg,#8ff0dd,#2BA48F 55%,#0E5A51)}
.ab-bk{background:#0b4a42}
.ab-rt{background:linear-gradient(#52c9b3,#0f6a5f)}
.ab-lf{background:linear-gradient(#2d9d8b,#0b4a42)}
.ab-tp2{background:linear-gradient(#d9fff5,#8ff0dd)}
.ab-plinth{left:-6px;top:96px;width:112px;height:10px;border-radius:5px;background:linear-gradient(#cfe3df,#6e8a86);box-shadow:0 8px 14px rgba(0,0,0,.4)}
.ab-gring{border-radius:50%;background:conic-gradient(#dcecff,#5593d1,#b7d7ff,#285b92,#dcecff);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 6px),#000 calc(100% - 5px));mask:radial-gradient(farthest-side,transparent calc(100% - 6px),#000 calc(100% - 5px))}
.ab-g1{left:0;top:0;width:100px;height:100px;animation:abGy 7s linear infinite}
.ab-g2{left:13px;top:13px;width:74px;height:74px;animation:abGx 5s linear infinite}
.ab-g3{left:26px;top:26px;width:48px;height:48px;animation:abGz 3.5s linear infinite}
@keyframes abGy{to{transform:rotateY(360deg)}}@keyframes abGx{to{transform:rotateX(360deg)}}@keyframes abGz{from{transform:rotateX(70deg) rotateZ(0)}to{transform:rotateX(70deg) rotateZ(360deg)}}
.ab-gcore{left:39px;top:39px;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fff,#EDB95B 55%,#8f6313);box-shadow:0 0 26px rgba(237,185,91,.8);animation:abDot 2.4s infinite}
@media(max-width:1100px){.ab-wrap{grid-template-columns:1fr;gap:20px}.ab-cards{gap:20px}}
@media(max-width:700px){
 .ab{padding:64px 5vw}
 .ab-cards{display:grid;grid-template-columns:1fr;gap:14px;margin:0;padding:0;overflow:visible}
 .ab-cards .ab-cw{opacity:1;transform:none}
 .ab-flt{animation:none}
 .ab-face{display:grid;grid-template-columns:84px 1fr;grid-template-areas:"obj tag" "obj num" "obj lab";column-gap:16px;row-gap:0;align-items:center;min-height:0;padding:14px 18px;border-radius:22px}
 .ab-mid{display:contents}
 .ab-tag{grid-area:tag;font-size:.62rem}
 .ab-face strong{grid-area:num;font-size:2.3rem;transform:none;margin:2px 0 0}
 .ab-lab{grid-area:lab;font-size:.95rem}
 .ab-foot{display:none}
 .ab-sstage{grid-area:obj;--os:.8;width:84px;height:84px;transform:none;animation:none;justify-self:center}
 .ab-slab{inset:8px 8px -8px;border-radius:22px;transform:translateZ(-10px)}
}
@media(hover:none){.ab-glare{display:none}.ab-sc{transform:none!important}}
@media(prefers-reduced-motion:reduce){.ab *{animation:none!important;transition:none!important}.ab-cw,.ab-rise{opacity:1;transform:none}}
`;
