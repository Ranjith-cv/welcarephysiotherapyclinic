import { useState, useEffect, useRef } from "react";

const CARDS = [
  { n: "01", k: "scan", c: "#009E49", t: "Whole-movement diagnosis", d: "We look beyond the sore spot to evaluate posture, joint alignment, and movement patterns so recovery actually lasts." },
  { n: "02", k: "duo", c: "#0C4DA2", t: "One-to-one clinical focus", d: "Every session moves at your pace with hands-on guidance, clear explanations, and practical home exercise plans." },
  { n: "03", k: "ring", c: "#D92323", t: "23 specialized treatments", d: "From orthopaedic rehab and neurological care to hydrotherapy and heat therapy, all under one roof in Kanhangad." },
  { n: "04", k: "star", c: "#C9922B", t: "5.0\u2605 Google reputation", d: "Trusted by patients across Kottacherry and Kanhangad with a 5.0 average rating across 110 verified Google reviews." },
];

function useIn() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return [ref, on];
}

function Scene({ k }) {
  if (k === "scan") return (
    <div className="obj slow">
      {[0, 1, 2, 3, 4].map((n) => <b key={n} className="vt" style={{ top: 8 + n * 22, width: 52 - Math.abs(n - 2) * 6, left: 34 + Math.abs(n - 2) * 3 }} />)}
      <i className="scanplane" />
    </div>);
  if (k === "duo") return (
    <div className="obj fast">
      <i className="beam" /><i className="ball a" /><i className="ball b" /><i className="halo2" />
    </div>);
  if (k === "ring") return (
    <div className="obj slow">
      <i className="coreb" />
      {Array.from({ length: 12 }).map((_, n) => <b key={n} className="tile" style={{ transform: `rotateY(${n * 30}deg) translateZ(82px)`, borderColor: `hsl(${255 + n * 6} 80% 72%)` }} />)}
    </div>);
  return (
    <div className="obj fast">
      {[-12, -8, -4, 0, 4, 8, 12].map((z) => <i key={z} className="starl" style={{ transform: `translateZ(${z}px)`, opacity: z === 0 || Math.abs(z) === 12 ? 1 : 0.7 }} />)}
    </div>);
}

function Card({ s, i }) {
  const ref = useRef(null);
  const [vis, on] = useIn();
  const move = (e) => {
    const el = ref.current; const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * 16}deg`); el.style.setProperty("--rx", `${(0.5 - y) * 16}deg`);
    el.style.setProperty("--mx", `${x * 100}%`); el.style.setProperty("--my", `${y * 100}%`);
  };
  const leave = () => { const el = ref.current; el.style.setProperty("--ry", "0deg"); el.style.setProperty("--rx", "0deg"); };
  return (
    <div ref={vis} className={`cw ${on ? "in" : ""}`} style={{ transitionDelay: `${i * 140}ms` }}>
      <article className="card" ref={ref} onPointerMove={move} onPointerLeave={leave} style={{ "--c": s.c }}>
        <div className="card-in">
          <div className="stage"><Scene k={s.k} /></div>
          <div className="txt">
            <span className="num">{s.n}</span>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </div>
          <span className="glare" />
        </div>
      </article>
    </div>
  );
}

export default function WhyChooseWelcare() {
  const [ref, on] = useIn();
  const [sy, setSy] = useState(0);
  const sec = useRef(null);
  useEffect(() => {
    const f = () => { const r = sec.current?.getBoundingClientRect(); if (r) setSy(r.top); };
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <section id="why-us" className="why" ref={sec}>
      <style>{CSS}</style>
      <div className="wrap">
        <div className="left" ref={ref}>
          <p className={`eyebrow rise ${on ? "in" : ""}`}>WHY CHOOSE WELCARE</p>
          <h2>
            {["Built around clinical", "clarity and lasting", "relief"].map((l, i) => (
              <span className="ln" key={l}><span className={`rise ${on ? "in" : ""}`} style={{ transitionDelay: `${120 + i * 140}ms` }}>
                {i === 1 ? <><em>clarity</em> and lasting</> : l}
              </span></span>
            ))}
          </h2>
          <p className={`sub rise ${on ? "in" : ""}`} style={{ transitionDelay: "560ms" }}>Every visit combines root-cause movement assessment with unhurried, one-to-one hands-on rehabilitation.</p>
          <div className={`pills rise ${on ? "in" : ""}`} style={{ transitionDelay: "680ms" }}>
            <span>5.0 {"\u2605"} Google Rated</span><span>23 Modalities</span>
          </div>

          <div className="kstage" style={{ transform: `translateY(${Math.max(Math.min(sy * 0.06, 30), -30)}px)` }}>
            <div className="knee">
              <i className="halo" />
              <div className="femur" />
              <i className="cond c1" /><i className="cond c2" />
              <i className="lig" />
              <div className="shin"><div className="tibia" /></div>
              <i className="patella" />
            </div>
            <i className="floor" />
            <span className="kt k1">Joint alignment</span>
            <span className="kt k2">Posture</span>
            <span className="kt k3">Movement patterns</span>
          </div>
        </div>
        <div className="right">
          {CARDS.map((s, i) => <Card key={s.n} s={s} i={i} />)}
        </div>
      </div>
    </section>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&family=Instrument+Serif:ital@1&display=swap');
.why{--teal:#009E49;--gold:#0C4DA2;background:radial-gradient(900px 500px at 15% 80%,rgba(0,158,73,.08),transparent 60%),radial-gradient(800px 500px at 90% 0%,rgba(12,77,162,.07),transparent 60%),#FAF9F5;color:#0B2138;font-family:'Plus Jakarta Sans',system-ui,sans-serif;padding:90px 5vw;overflow:hidden;line-height:1.6;scroll-margin-top:96px;border-top:1px solid #E3E5E0;border-bottom:1px solid #E3E5E0}
.why *{box-sizing:border-box}
.why .wrap{max-width:1250px;margin:0 auto;display:grid;grid-template-columns:1fr 1.15fr;gap:48px;align-items:start}
.why .eyebrow{color:var(--teal);letter-spacing:.14em;font-weight:700;font-size:.85rem;margin:0 0 16px}
.wc .why h2,.why h2{font-size:clamp(2.4rem,5vw,4.1rem);line-height:1.04;letter-spacing:-.035em;font-weight:800;margin:0;color:#0B2138}
.why .ln{display:block;overflow:hidden;padding-bottom:.08em}
.wc .why h2 em,.why h2 em{font-family:'Instrument Serif',serif;font-style:italic;font-weight:400;color:var(--gold);letter-spacing:0;padding-right:.06em}
.why .rise{display:block;opacity:0;transform:translateY(110%);transition:transform .9s cubic-bezier(.2,.8,.2,1),opacity .9s}
.why .rise.in{opacity:1;transform:none}
.why .eyebrow.rise,.why .sub.rise,.why .pills.rise{transform:translateY(24px)}
.why .eyebrow.rise.in,.why .sub.rise.in,.why .pills.rise.in{transform:none}
.why .sub{font-size:1.1rem;color:#4A5D73;max-width:520px;margin:22px 0 26px}
.why .pills{display:flex;gap:12px;flex-wrap:wrap}
.why .pills span{border:1px solid rgba(12,77,162,.24);background:#FFFFFF;color:#0B2138;font-weight:700;padding:12px 20px;border-radius:99px;box-shadow:0 6px 18px rgba(11,33,56,.06);transition:.3s}
.why .pills span:hover{background:#EEF4FC;border-color:#0C4DA2;transform:translateY(-3px)}
/* knee */
.why .kstage{position:relative;height:460px;margin-top:10px;perspective:1100px;display:grid;place-items:center}
.why .knee{position:relative;width:200px;height:400px;transform-style:preserve-3d;animation:whyKsw 10s ease-in-out infinite}
@keyframes whyKsw{0%,100%{transform:rotateX(6deg) rotateY(-42deg)}50%{transform:rotateX(6deg) rotateY(42deg)}}
.why .knee>*{position:absolute;display:block}
.why .femur{left:65px;top:0;width:70px;height:190px;border-radius:35px 35px 18px 18px;background:linear-gradient(90deg,#c5bdb0,#f5f0e6 45%,#b4ac9c);box-shadow:inset 0 -14px 20px rgba(0,0,0,.14)}
.why .cond{width:56px;height:56px;border-radius:50%;top:160px;background:radial-gradient(circle at 35% 30%,#fff,#eae4d6 50%,#aca392);transform:translateZ(6px)}
.why .c1{left:46px}.why .c2{left:98px}
.why .lig{left:90px;top:196px;width:20px;height:46px;border-radius:8px;background:linear-gradient(var(--teal),#007636);box-shadow:0 0 20px rgba(0,158,73,.45);transform:translateZ(10px)}
.why .shin{left:0;top:208px;width:200px;height:200px;transform-origin:100px 14px;animation:whyKflex 5s ease-in-out infinite}
@keyframes whyKflex{0%,100%{transform:rotateZ(0)}50%{transform:rotateZ(-46deg)}}
.why .tibia{position:absolute;left:68px;top:0;width:64px;height:190px;border-radius:18px 18px 32px 32px;background:linear-gradient(90deg,#bbb2a2,#f2ece0 45%,#aaa191)}
.why .patella{left:72px;top:170px;width:56px;height:60px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#bbf7d0,var(--teal) 60%,#00662e);box-shadow:0 0 28px rgba(0,158,73,.45);transform:translateZ(50px);animation:whyPulsep 3s ease-in-out infinite}
@keyframes whyPulsep{50%{box-shadow:0 0 42px rgba(0,158,73,.72);filter:brightness(1.08)}}
.why .halo{left:-60px;top:140px;width:320px;height:320px;border-radius:50%;border:2px solid rgba(0,158,73,.36);box-shadow:0 0 28px rgba(0,158,73,.2),inset 0 0 28px rgba(0,158,73,.12);animation:whyHalo 9s linear infinite}
@keyframes whyHalo{from{transform:rotateX(76deg) rotateZ(0)}to{transform:rotateX(76deg) rotateZ(360deg)}}
.why .floor{position:absolute;bottom:6px;width:300px;height:50px;border-radius:50%;background:radial-gradient(closest-side,rgba(0,158,73,.28),transparent);animation:whyPulsep 4s infinite}
.why .kt{position:absolute;background:rgba(255,255,255,.92);border:1px solid rgba(11,33,56,.12);color:#0B2138;box-shadow:0 8px 20px rgba(11,33,56,.08);backdrop-filter:blur(6px);padding:7px 15px;border-radius:99px;font-size:.82rem;font-weight:600;animation:whyBob 4.5s ease-in-out infinite}
.why .k1{top:14%;left:2%}.why .k2{top:46%;right:0;animation-delay:1s}.why .k3{bottom:16%;left:0;animation-delay:2s}
@keyframes whyBob{50%{transform:translateY(-12px)}}
/* cards */
.why .right{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.why .cw{opacity:0;transform:perspective(900px) rotateX(36deg) translateY(70px);transform-origin:50% 100%;transition:opacity .9s,transform .9s cubic-bezier(.2,.8,.2,1)}
.why .cw.in{opacity:1;transform:none}
.why .card{--rx:0deg;--ry:0deg;--mx:50%;--my:50%;perspective:1000px;height:100%}
.why .card-in{position:relative;height:100%;border-radius:28px;overflow:hidden;background:linear-gradient(155deg,#FFFFFF,#F5F8F6);border:1px solid rgba(11,33,56,.11);box-shadow:0 20px 44px rgba(11,33,56,.08),inset 0 1px 0 #FFFFFF;transform:rotateX(var(--rx)) rotateY(var(--ry));transition:transform .25s ease-out,border-color .3s,box-shadow .3s;display:flex;flex-direction:column}
.why .card:hover .card-in{border-color:var(--c);box-shadow:0 24px 52px rgba(11,33,56,.14)}
.why .card-in::before{content:"";position:absolute;width:240px;height:240px;border-radius:50%;background:var(--c);filter:blur(76px);opacity:.16;top:-90px;right:-70px;transition:opacity .4s}
.why .card:hover .card-in::before{opacity:.28}
.why .glare{position:absolute;inset:0;background:radial-gradient(240px circle at var(--mx) var(--my),rgba(255,255,255,.55),transparent 60%);opacity:0;transition:opacity .3s;pointer-events:none}
.why .card:hover .glare{opacity:1}
.why .stage{position:relative;height:170px;perspective:700px;display:grid;place-items:center}
.why .txt{position:relative;padding:0 26px 28px}
.why .num{color:var(--c);font-weight:800;font-size:.95rem}
.why .card h3{font-size:1.35rem;line-height:1.2;font-weight:800;letter-spacing:-.02em;margin:8px 0 10px;color:#0B2138}
.why .card p{margin:0;color:#4A5D73;font-size:.95rem}
/* 3D scenes */
.why .obj{position:relative;width:120px;height:120px;transform-style:preserve-3d;animation:whySpin 14s linear infinite}
.why .obj.slow{animation-duration:20s}.why .obj.fast{animation-duration:8s}
@keyframes whySpin{from{transform:rotateX(-14deg) rotateY(0)}to{transform:rotateX(-14deg) rotateY(360deg)}}
.why .obj i,.why .obj b{position:absolute;display:block}
.why .vt{height:15px;border-radius:7px;background:linear-gradient(90deg,#d9fff5,#7bead3);box-shadow:0 0 12px rgba(43,196,168,.5)}
.why .scanplane{left:-14px;top:-6px;width:148px;height:148px;border:1.5px solid var(--c);background:rgba(43,196,168,.14);box-shadow:0 0 26px var(--c);transform:rotateX(80deg);animation:whyScn 2.8s ease-in-out infinite alternate}
@keyframes whyScn{to{top:104px}}
.why .ball{border-radius:50%;box-shadow:0 0 30px var(--c)}
.why .a{left:-6px;top:34px;width:52px;height:52px;background:radial-gradient(circle at 35% 30%,#fff,var(--c) 55%,#1a4f9a)}
.why .b{left:84px;top:44px;width:34px;height:34px;background:radial-gradient(circle at 35% 30%,#fff,#EDB95B 60%,#a06d10);box-shadow:0 0 26px #EDB95B}
.why .beam{left:40px;top:58px;width:50px;height:4px;border-radius:2px;background:linear-gradient(90deg,var(--c),#EDB95B);box-shadow:0 0 14px var(--c)}
.why .halo2{inset:-18px;border-radius:50%;border:2px solid var(--c);opacity:.6;transform:rotateX(78deg);box-shadow:0 0 20px var(--c)}
.why .coreb{left:42px;top:42px;width:36px;height:36px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fff,var(--c) 55%,transparent 78%);box-shadow:0 0 44px var(--c)}
.why .tile{left:43px;top:26px;width:34px;height:60px;border:2px solid;border-radius:8px;background:rgba(255,255,255,.07);box-shadow:0 0 14px rgba(178,141,255,.35)}
.why .starl{left:0;top:0;width:120px;height:120px;background:linear-gradient(135deg,#fff3c9,var(--c) 55%,#a06d10);clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);filter:drop-shadow(0 0 14px var(--c))}
@media(max-width:980px){.why .wrap{grid-template-columns:1fr}.why .kstage{height:400px;transform:none!important}}
@media(max-width:560px){.why .right{grid-template-columns:1fr}.why{padding:70px 5vw}}
@media(prefers-reduced-motion:reduce){.why *{animation:none!important;transition:none!important}.why .cw,.why .rise{opacity:1;transform:none}}
`;
