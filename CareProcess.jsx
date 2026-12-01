import { useState, useEffect, useRef } from "react";

const CALL = "tel:04672200488";
const WA = "https://wa.me/919633336625";

const IC = {
  phone: [
    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z",
  ],
  clock: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 6v6l4 2"],
  steth: [
    "M11 2v2",
    "M5 2v2",
    "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1",
    "M8 15a6 6 0 0 0 12 0v-3",
    "M20 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  ],
  home: ["M3 10l9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", "M9 22V12h6v10"],
  clip: [
    "M9 2h6a1 1 0 0 1 1 1v2H8V3a1 1 0 0 1 1-1z",
    "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
    "M9 12h6",
    "M9 16h4",
  ],
  cal: [
    "M8 2v4",
    "M16 2v4",
    "M3 8h18",
    "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
    "m9 15 2 2 4-4",
  ],
  act: ["M22 12h-4l-3 9L9 3l-3 9H2"],
  trend: ["M22 7l-8.5 8.5-5-5L2 17", "M16 7h6v6"],
  wa: ["M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.5A8.4 8.4 0 1 1 21 11.5z"],
};

const Ic = ({ n, s = 20 }) => (
  <svg
    viewBox="0 0 24 24"
    width={s}
    height={s}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {IC[n].map((d, i) => (
      <path key={i} d={d} />
    ))}
  </svg>
);

const STEPS = [
  {
    n: "01",
    k: "book",
    c: "#009E49",
    t: "Appointment Booking",
    chip: "Mon to Sat, 9:00 AM to 6:00 PM",
    items: [
      [
        "phone",
        "Schedule a slot",
        "Appointments are recommended. Call 0467-2200488 or message +91 96333 36625 on WhatsApp.",
      ],
      [
        "clock",
        "Clinic hours",
        "Regular physiotherapy sessions run Monday through Saturday from 9:00 AM to 6:00 PM.",
      ],
      [
        "steth",
        "Sunday orthopaedic bookings",
        "Consultations with visiting orthopaedic surgeon Dr. Deekshith Shetty K. are scheduled separately on Sundays through the same contact numbers.",
      ],
      [
        "home",
        "Home visits",
        "Patients with severe mobility issues can request in-home physiotherapy during the initial booking call.",
      ],
    ],
  },
  {
    n: "02",
    k: "assess",
    c: "#C9922B",
    t: "Initial Assessment",
    chip: "Often 7 to 10 sessions",
    items: [
      [
        "clip",
        "Evaluation",
        "A physiotherapist reviews your medical history, previous scans or prescriptions, and current pain or mobility limitations.",
      ],
      [
        "cal",
        "Custom plan",
        "Based on your condition, the team outlines a personalised treatment schedule, often spanning 7 to 10 sessions depending on severity.",
      ],
    ],
  },
  {
    n: "03",
    k: "treat",
    c: "#0C4DA2",
    t: "Treatment and Follow-Up",
    chip: "Modalities plus guided exercise",
    items: [
      [
        "act",
        "Guided sessions",
        "Each visit combines targeted modalities, such as ultrasound, electrotherapy, dry needling or manual therapy, with supervised stretching and strengthening exercises.",
      ],
      [
        "trend",
        "Progress tracking",
        "Therapists adjust exercise intensity as swelling decreases and flexibility improves, and give you home-care routines to prevent future injury.",
      ],
    ],
  },
];

function useIn(th = 0.08) {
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

function Scene({ k }) {
  if (k === "book") {
    return (
      <div className="cp-obj cp-sway">
        {[0, 1, 2].map((n) => (
          <i key={n} className="cp-rw" style={{ animationDelay: `${n * 0.9}s` }} />
        ))}
        <div className="cp-phone">
          {[-6, -3, 0, 3].map((z) => (
            <i key={z} className="cp-ph" style={{ transform: `translateZ(${z}px)` }} />
          ))}
          <div className="cp-scr">
            <b className="cp-m cp-m1" />
            <b className="cp-m cp-m2" />
            <b className="cp-m cp-m3" />
            <span className="cp-callb">
              <Ic n="phone" s={16} />
            </span>
          </div>
        </div>
        <div className="cp-cal">
          <b>{" "}</b>
          <i className="cp-today" />
        </div>
        <span className="cp-bub cp-b1">
          <Ic n="wa" s={20} />
        </span>
      </div>
    );
  }
  if (k === "assess") {
    return (
      <div className="cp-obj cp-sway">
        {[-20, 0, 20].map((z, n) => (
          <i
            key={z}
            className="cp-sheet"
            style={{ transform: `translateZ(${z}px)`, opacity: 0.5 + n * 0.25 }}
          />
        ))}
        <div className="cp-sheet front">
          {[0, 1, 2].map((n) => (
            <span key={n} className="cp-row3" style={{ top: 22 + n * 30 }}>
              <u className="cp-tk" style={{ animationDelay: `${n * 0.8}s` }} />
              <u className="cp-ln3" />
            </span>
          ))}
        </div>
        <i className="cp-clip3" />
        <i className="cp-beam" />
      </div>
    );
  }
  return (
    <div className="cp-obj cp-spin">
      <i className="cp-core" />
      {Array.from({ length: 10 }).map((_, n) => (
        <b
          key={n}
          className="cp-st"
          style={{
            transform: `rotateY(${n * 36}deg) translateZ(92px)`,
            animationDelay: `${n * 0.4}s`,
          }}
        />
      ))}
      {[0, 1].map((n) => (
        <i key={n} className="cp-rw flat" style={{ animationDelay: `${n * 1.2}s` }} />
      ))}
    </div>
  );
}

function Step({ s, i, active }) {
  const [ref, on] = useIn(0.08);
  const vis = useRef(null);
  const move = (e) => {
    const el = vis.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * 14}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 14}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const leave = () => {
    const el = vis.current;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };
  return (
    <div
      ref={ref}
      className={`cp-step ${i % 2 ? "alt" : ""} ${on ? "in" : ""} ${active ? "act" : ""}`}
      style={{ "--c": s.c }}
    >
      <div className="cp-vwrap">
        <div className="cp-vis" ref={vis} onPointerMove={move} onPointerLeave={leave}>
          <span className="cp-ghost">{s.n}</span>
          <div className="cp-stagebig">
            <Scene k={s.k} />
          </div>
          <i className="cp-glare" />
        </div>
      </div>
      <div className="cp-node">
        <i />
      </div>
      <div className="cp-info">
        <div className="cp-itop">
          <span className="cp-stepno">STEP {s.n}</span>
          <span className="cp-chip">{s.chip}</span>
        </div>
        <h3>{s.t}</h3>
        <ul>
          {s.items.map(([ic, h, d], j) => (
            <li key={h} style={{ transitionDelay: `${180 + j * 90}ms` }}>
              <span className="cp-ico">
                <Ic n={ic} />
              </span>
              <div>
                <strong>{h}</strong>
                <p>{d}</p>
              </div>
            </li>
          ))}
        </ul>
        {i === 0 && (
          <div className="cp-btns">
            <a className="cp-btn" href={CALL}>
              <Ic n="phone" s={18} /> Call 0467-2200488
            </a>
            <a className="cp-btn alt" href={WA} target="_blank" rel="noreferrer">
              <Ic n="wa" s={18} /> WhatsApp +91 96333 36625
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CareProcess() {
  const [head, on] = useIn();
  const box = useRef(null);
  const progressRef = useRef(null);
  const [act, setAct] = useState([false, false, false]);
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const el = box.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const nextP = Math.max(0, Math.min(1, (vh * 0.65 - rect.top) / Math.max(rect.height, 1)));
        if (progressRef.current) progressRef.current.style.height = `${(nextP * 100).toFixed(2)}%`;
        const nextAct = [...el.querySelectorAll(".cp-step")].map((node) => node.getBoundingClientRect().top < vh * 0.68);
        setAct((previous) => previous.every((value, index) => value === nextAct[index]) ? previous : nextAct);
      });
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);
  return (
    <section id="care" className="cp" aria-labelledby="cp-heading">
      <style>{CSS}</style>
      <div className="cp-wrap">
        <div className="cp-top" ref={head}>
          <p className={`cp-eyebrow cp-rise ${on ? "in" : ""}`}>OUR TREATMENT PROCESS</p>
          <h2 id="cp-heading">
            <span className="cp-ln">
              <span className={`cp-rise ${on ? "in" : ""}`} style={{ transitionDelay: "120ms" }}>
                How your <em>care works</em>
              </span>
            </span>
          </h2>
          <p className={`cp-sub cp-rise ${on ? "in" : ""}`} style={{ transitionDelay: "260ms" }}>
            Starting care at Welcare means booking by phone or WhatsApp, a physical evaluation, and a
            personalised multi-session treatment plan.
          </p>
        </div>
        <div className="cp-steps" ref={box}>
          <div className="cp-rail">
            <i ref={progressRef} />
          </div>
          {STEPS.map((s, i) => (
            <Step key={s.n} s={s} i={i} active={act[i]} />
          ))}
        </div>
        <div className="cp-cta">
          <div>
            <h3>Ready to start your recovery?</h3>
            <p>
              Book a slot by phone or WhatsApp. Home visits can be requested during the booking
              call.
            </p>
          </div>
          <div className="cp-btns">
            <a className="cp-btn" href={CALL}>
              Call 0467-2200488
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&family=Instrument+Serif:ital@1&display=swap');
.cp{--teal:#009E49;--gold:#C9922B;background:#F3F2EC;color:#0B2138;font-family:'Plus Jakarta Sans',system-ui,sans-serif;padding:100px 5vw;overflow:hidden;line-height:1.55;scroll-margin-top:96px;border-top:1px solid #E3E5E0}
.cp *{box-sizing:border-box}
.cp-wrap{max-width:1250px;margin:0 auto}
.wc .cp-eyebrow,.cp-eyebrow{color:var(--teal);letter-spacing:.16em;font-weight:700;font-size:.85rem;margin:0 0 14px}
.wc .cp h2,.cp h2{font-size:clamp(2.5rem,5.4vw,4.3rem);line-height:1.05;letter-spacing:-.035em;font-weight:800;margin:0;color:#0B2138}
.cp-ln{display:block;overflow:hidden;padding-bottom:.12em}
.wc .cp h2 em,.cp h2 em{font-family:'Instrument Serif',serif;font-style:italic;font-weight:400;color:var(--teal);letter-spacing:0}
.cp-rise{display:block;opacity:0;transform:translateY(110%);transition:transform .9s cubic-bezier(.2,.8,.2,1),opacity .9s}
.cp-rise.in{opacity:1;transform:none}
.cp-eyebrow.cp-rise,.cp-sub.cp-rise{transform:translateY(22px)}.cp-eyebrow.cp-rise.in,.cp-sub.cp-rise.in{transform:none}
.cp-sub{font-size:1.12rem;color:#4A5D73;max-width:660px;margin:14px 0 0}
.cp-steps{position:relative;margin-top:70px;display:grid;gap:70px}
.cp-rail{position:absolute;left:50%;top:0;bottom:0;width:4px;margin-left:-2px;background:#DDDAD0;border-radius:2px}
.cp-rail i{position:absolute;left:0;top:0;width:100%;background:linear-gradient(#009E49,#0C4DA2);border-radius:2px;transition:height .15s linear;box-shadow:0 0 16px rgba(12,77,162,.35)}
.cp-step{position:relative;display:grid;grid-template-columns:1fr 70px 1fr;align-items:center;gap:0}
.cp-step .cp-vwrap{grid-column:1;grid-row:1;padding-right:34px;opacity:0;transform:perspective(900px) translateX(-90px) rotateY(18deg);transition:opacity .9s,transform 1s cubic-bezier(.2,.8,.2,1)}
.cp-step .cp-info{grid-column:3;grid-row:1;padding-left:34px;opacity:0;transform:perspective(900px) translateX(90px) rotateY(-18deg);transition:opacity .9s .15s,transform 1s .15s cubic-bezier(.2,.8,.2,1)}
.cp-step.alt .cp-vwrap{grid-column:3;padding:0 0 0 34px;transform:perspective(900px) translateX(90px) rotateY(-18deg)}
.cp-step.alt .cp-info{grid-column:1;padding:0 34px 0 0;transform:perspective(900px) translateX(-90px) rotateY(18deg)}
.cp-step.in .cp-vwrap,.cp-step.in .cp-info{opacity:1;transform:none}
.cp-node{grid-column:2;grid-row:1;display:grid;place-items:center;z-index:2}
.cp-node i{width:30px;height:30px;border-radius:50%;background:#fff;border:4px solid #CFCABD;transition:.5s;box-shadow:0 0 0 8px #F3F2EC}
.cp-step.act .cp-node i{border-color:var(--c);background:radial-gradient(circle at 30% 30%,#fff,var(--c) 70%);box-shadow:0 0 0 8px #F3F2EC,0 0 26px var(--c);transform:scale(1.25)}
/* visual panel */
.cp-vis{--rx:0deg;--ry:0deg;--mx:50%;--my:50%;position:relative;border-radius:36px;overflow:hidden;min-height:340px;display:grid;place-items:center;background:linear-gradient(155deg,#fff,color-mix(in srgb,var(--c) 12%,#fff));border:1.5px solid color-mix(in srgb,var(--c) 38%,#fff);box-shadow:0 30px 60px color-mix(in srgb,var(--c) 16%,transparent),inset 0 1px 0 #fff;transform:perspective(1000px) rotateX(var(--rx)) rotateY(var(--ry));transition:transform .25s ease-out,box-shadow .4s}
.cp-vis::before{content:"";position:absolute;width:280px;height:280px;border-radius:50%;background:var(--c);filter:blur(80px);opacity:.18}
.cp-ghost{position:absolute;right:22px;top:6px;font-size:9rem;font-weight:800;letter-spacing:-.06em;line-height:1;color:color-mix(in srgb,var(--c) 13%,transparent)}
.cp-glare{position:absolute;inset:0;background:radial-gradient(260px circle at var(--mx) var(--my),rgba(255,255,255,.7),transparent 60%);opacity:0;transition:opacity .3s;pointer-events:none}
.cp-vis:hover .cp-glare{opacity:1}
.cp-stagebig{position:relative;width:100%;height:340px;perspective:900px;display:grid;place-items:center}
/* info */
.cp-itop{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.cp-stepno{color:var(--c);font-weight:800;letter-spacing:.14em;font-size:.8rem}
.cp-chip{background:color-mix(in srgb,var(--c) 13%,#fff);color:var(--c);font-weight:700;font-size:.8rem;padding:6px 14px;border-radius:99px}
.wc .cp-info h3,.cp-info h3{font-size:clamp(1.8rem,3.2vw,2.5rem);font-weight:800;letter-spacing:-.025em;line-height:1.1;margin:12px 0 22px;color:#0B2138}
.cp-info ul{list-style:none;margin:0;padding:0;display:grid;gap:14px}
.cp-info li{display:flex;gap:16px;background:#fff;border:1px solid rgba(11,33,56,.08);border-radius:22px;padding:16px 18px;box-shadow:0 10px 26px rgba(11,33,56,.05);opacity:0;transform:translateY(24px);transition:opacity .7s,transform .7s cubic-bezier(.2,.8,.2,1),box-shadow .3s,border-color .3s}
.cp-step.in li{opacity:1;transform:none}
.cp-info li:hover{transform:translateY(-4px) translateX(4px);border-color:var(--c);box-shadow:0 18px 40px color-mix(in srgb,var(--c) 20%,transparent)}
.cp-ico{flex:0 0 auto;width:46px;height:46px;border-radius:15px;display:grid;place-items:center;color:#fff;background:linear-gradient(150deg,color-mix(in srgb,var(--c) 65%,#fff),var(--c) 55%,color-mix(in srgb,var(--c) 70%,#000));box-shadow:0 8px 18px color-mix(in srgb,var(--c) 35%,transparent),inset 0 1px 0 rgba(255,255,255,.5)}
.cp-info strong{display:block;font-weight:800;font-size:1.05rem;color:#0B2138}
.cp-info li p{margin:3px 0 0;color:#4A5D73;font-size:.96rem}
.cp-btns{display:flex;gap:12px;flex-wrap:wrap;margin-top:20px}
.wc .cp-btn,.cp-btn{display:inline-flex;align-items:center;gap:9px;background:#0C4DA2;color:#fff!important;font-weight:700;padding:14px 22px;border-radius:99px;text-decoration:none;box-shadow:0 12px 26px rgba(12,77,162,.3);transition:transform .25s,box-shadow .25s}
.cp-btn:hover{transform:translateY(-3px)}
.wc .cp-btn.alt,.cp-btn.alt{background:#009E49;box-shadow:0 12px 26px rgba(0,158,73,.3)}
.cp-cta{margin-top:80px;border-radius:34px;padding:38px 42px;background:linear-gradient(135deg,#0B2138,#0C4DA2);color:#fff;display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap;box-shadow:0 30px 60px rgba(11,33,56,.24)}
.wc .cp-cta h3,.cp-cta h3{font-size:1.8rem;font-weight:800;margin:0 0 6px;letter-spacing:-.02em;color:#fff}
.cp-cta p{margin:0;opacity:.88;max-width:520px;color:#E2E8F0}
.cp-cta .cp-btns{margin-top:0}
.wc .cp-cta .cp-btn,.cp-cta .cp-btn{background:#009E49;color:#fff!important;box-shadow:0 12px 26px rgba(0,158,73,.38)}
/* 3D scenes */
.cp-obj{position:relative;width:0;height:0;transform-style:preserve-3d}
.cp-obj i,.cp-obj b,.cp-obj div,.cp-obj span{position:absolute;display:block}
.cp-sway{animation:cpSw 7s ease-in-out infinite}
@keyframes cpSw{0%,100%{transform:rotateX(-8deg) rotateY(-30deg)}50%{transform:rotateX(-8deg) rotateY(30deg)}}
.cp-spin{animation:cpSp 18s linear infinite}
@keyframes cpSp{from{transform:rotateX(-16deg) rotateY(0)}to{transform:rotateX(-16deg) rotateY(360deg)}}
.cp-rw{left:-100px;top:10px;width:200px;height:200px;border-radius:50%;border:2px solid var(--c);transform:rotateX(70deg);opacity:0;animation:cpRp 2.8s ease-out infinite}
.cp-rw.flat{top:-100px}
@keyframes cpRp{from{transform:rotateX(70deg) scale(.2);opacity:.9}to{transform:rotateX(70deg) scale(1.1);opacity:0}}
.cp-phone{left:-42px;top:-80px;width:84px;height:160px;transform-style:preserve-3d}
.cp-ph{inset:0;border-radius:20px;background:linear-gradient(160deg,#33464d,#0f1b20)}
.cp-scr{inset:5px;border-radius:15px;transform:translateZ(5px);background:linear-gradient(160deg,#16C167,#007636);overflow:hidden}
.cp-m{height:14px;border-radius:8px;background:rgba(255,255,255,.9);animation:cpMsg 3.2s ease-in-out infinite}
.cp-m1{left:8px;top:18px;width:44px}.cp-m2{right:8px;left:auto;top:40px;width:38px;background:#EDB95B;animation-delay:.5s}.cp-m3{left:8px;top:62px;width:50px;animation-delay:1s}
@keyframes cpMsg{0%,100%{opacity:.35;transform:translateY(6px)}30%,70%{opacity:1;transform:none}}
.cp-callb{left:50%;bottom:12px;margin-left:-19px;width:38px;height:38px;border-radius:50%;background:#009E49;color:#fff;display:grid!important;place-items:center;box-shadow:0 0 0 0 rgba(0,158,73,.7);animation:cpRing 1.8s infinite}
@keyframes cpRing{to{box-shadow:0 0 0 16px rgba(0,158,73,0)}}
.cp-cal{left:36px;top:-76px;width:70px;height:78px;border-radius:14px;background:#fff;transform:translateZ(60px);box-shadow:0 14px 26px rgba(11,33,56,.25);overflow:hidden;animation:cpBobz 3.4s ease-in-out infinite}
.cp-cal b{left:0;top:0;right:0;height:20px;background:linear-gradient(#16C167,#00823B)}
.cp-cal::after{content:"";position:absolute;left:8px;right:8px;top:28px;bottom:8px;background:radial-gradient(circle,#c8d9d6 2.2px,transparent 3px) 0 0/12px 12px}
.cp-today{left:34px;top:40px;width:12px;height:12px;border-radius:50%;background:#C9922B;box-shadow:0 0 12px #C9922B;animation:cpPl 1.6s infinite;z-index:2}
@keyframes cpPl{50%{transform:scale(1.5)}}
@keyframes cpBobz{50%{margin-top:-12px}}
.cp-bub{left:-112px;top:-60px;width:52px;height:52px;border-radius:50%;background:#009E49;color:#fff;display:grid!important;place-items:center;transform:translateZ(70px);box-shadow:0 12px 24px rgba(0,158,73,.4);animation:cpBobz 2.8s ease-in-out infinite}
.cp-sheet{left:-54px;top:-70px;width:108px;height:140px;border-radius:14px;border:2px solid var(--c);background:linear-gradient(#fff,#FBF3E1);box-shadow:0 10px 24px color-mix(in srgb,var(--c) 30%,transparent)}
.cp-sheet.front{transform:translateZ(22px);background:#fff;overflow:hidden}
.cp-row3{position:absolute;left:12px;right:12px;height:18px}
.cp-tk{position:absolute;left:0;top:0;width:18px;height:18px;border-radius:50%;background:var(--c);animation:cpTk 3.2s ease-in-out infinite}
.cp-tk::after{content:"";position:absolute;left:5px;top:3px;width:5px;height:9px;border:solid #fff;border-width:0 2.5px 2.5px 0;transform:rotate(45deg)}
.cp-ln3{position:absolute;left:26px;right:0;top:7px;height:5px;border-radius:3px;background:#E8DFC8}
@keyframes cpTk{0%,12%{transform:scale(0)}30%,85%{transform:scale(1)}100%{transform:scale(0)}}
.cp-clip3{left:-24px;top:-82px;width:48px;height:18px;border-radius:9px;background:linear-gradient(#f3d28a,#C9922B);transform:translateZ(26px)}
.cp-beam{left:-60px;top:-70px;width:120px;height:4px;border-radius:2px;background:linear-gradient(90deg,transparent,#C9922B,transparent);box-shadow:0 0 18px #C9922B;transform:translateZ(36px);animation:cpBm 2.8s ease-in-out infinite alternate}
@keyframes cpBm{to{top:66px}}
.cp-core{left:-22px;top:-22px;width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fff,#60A5FA 55%,#0C4DA2);box-shadow:0 0 40px #0C4DA2}
.cp-st{left:-17px;top:-32px;width:34px;height:64px;border-radius:10px;border:2px solid var(--c);background:rgba(255,255,255,.75);animation:cpLit 4s ease-in-out infinite}
@keyframes cpLit{0%,100%{background:rgba(255,255,255,.75);box-shadow:none}15%,35%{background:linear-gradient(#93C5FD,#0C4DA2);box-shadow:0 0 22px rgba(12,77,162,.6);border-color:#0C4DA2}}
@media(max-width:900px){
 .cp-rail{left:25px;margin-left:0}
 .cp-step{grid-template-columns:50px 1fr;gap:16px 0}
 .cp-step .cp-vwrap,.cp-step.alt .cp-vwrap{grid-column:2;grid-row:1;padding:0;transform:translateY(60px)}
 .cp-step .cp-info,.cp-step.alt .cp-info{grid-column:2;grid-row:2;padding:0;transform:translateY(50px)}
 .cp-node{grid-column:1;grid-row:1/3;align-self:start;padding-top:140px}
 .cp-vis{min-height:280px}.cp-stagebig{height:280px}.cp-obj{transform:scale(.85)}.cp-ghost{font-size:6rem}
 .cp-steps{gap:56px;margin-top:50px}.cp-cta{padding:30px 24px}
}
@media(max-width:520px){.cp{padding:70px 5vw}.cp-btn{width:100%;justify-content:center}.cp-cta .cp-btns{width:100%}}
@media(hover:none){.cp-glare{display:none}.cp-vis{transform:none!important}}
@media(prefers-reduced-motion:reduce){.cp *{animation:none!important;transition:none!important}.cp-rise,.cp-vwrap,.cp-info,.cp-info li{opacity:1!important;transform:none!important}}
`;
