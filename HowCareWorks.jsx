import { useState, useEffect, useRef } from "react";

const STEPS = [
  {
    num: "01",
    title: "Assess",
    desc: "We listen, examine movement and find where the problem starts.",
    accent: "#157A6E",
    accentSoft: "rgba(21, 122, 110, 0.16)",
    accentGlow: "rgba(21, 122, 110, 0.24)",
    threshold: 0.1,
    scene: "assess",
  },
  {
    num: "02",
    title: "Plan",
    desc: "A treatment plan built around your goals, work and daily routine.",
    accent: "#2563EB",
    accentSoft: "rgba(37, 99, 235, 0.15)",
    accentGlow: "rgba(37, 99, 235, 0.24)",
    threshold: 0.35,
    scene: "plan",
  },
  {
    num: "03",
    title: "Treat",
    desc: "Manual therapy, exercise, heat, massage or hydrotherapy as needed.",
    accent: "#7C3AED",
    accentSoft: "rgba(124, 58, 237, 0.15)",
    accentGlow: "rgba(124, 58, 237, 0.24)",
    threshold: 0.6,
    scene: "treat",
  },
  {
    num: "04",
    title: "Move on",
    desc: "Home exercises and follow-ups so the relief lasts.",
    accent: "#C9922B",
    accentSoft: "rgba(201, 146, 43, 0.18)",
    accentGlow: "rgba(201, 146, 43, 0.26)",
    threshold: 0.85,
    scene: "moveon",
  },
];

const HELIX_SLICES = Array.from({ length: 18 }, (_, i) => i);
const VERTEBRAE = [0, 1, 2, 3, 4];
const PLAN_SHEETS = [
  { z: -14, cls: "s-back" },
  { z: 0, cls: "s-mid" },
  { z: 14, cls: "s-front" },
];
const PILLARS = [
  { h: 24, left: 16, z: 6 },
  { h: 38, left: 40, z: 2 },
  { h: 52, left: 64, z: -2 },
  { h: 68, left: 88, z: -6 },
];

function StepScene({ kind }) {
  if (kind === "assess") {
    return (
      <div className="hcw-3d-stage" aria-hidden="true">
        <div className="sc1-wrap">
          <div className="sc1-stack">
            {VERTEBRAE.map((n) => (
              <div
                key={n}
                className="sc1-vert"
                style={{ "--vw": `${48 - Math.abs(n - 2) * 5}px` }}
              />
            ))}
          </div>
          <div className="sc1-mag">
            <div className="sc1-lens" />
            <div className="sc1-handle" />
          </div>
        </div>
      </div>
    );
  }

  if (kind === "plan") {
    return (
      <div className="hcw-3d-stage" aria-hidden="true">
        <div className="sc2-wrap">
          <div className="sc2-sheets">
            {PLAN_SHEETS.map((sheet) => (
              <div
                key={sheet.cls}
                className={`sc2-sheet ${sheet.cls}`}
                style={{ transform: `translateZ(${sheet.z}px)` }}
              >
                <div className="sc2-line w75" />
                <div className="sc2-line w90" />
                <div className="sc2-line w60" />
              </div>
            ))}
          </div>
          <div className="sc2-check-badge">
            <div className="sc2-check-mark" />
          </div>
        </div>
      </div>
    );
  }

  if (kind === "treat") {
    return (
      <div className="hcw-3d-stage" aria-hidden="true">
        <div className="sc3-wrap">
          <div className="sc3-plane">
            <div className="sc3-ring r1" />
            <div className="sc3-ring r2" />
          </div>
          <div className="sc3-core" />
          <div className="sc3-orbit o-heat">
            <div className="sc3-orb orb-heat" />
          </div>
          <div className="sc3-orbit o-water">
            <div className="sc3-orb orb-water" />
          </div>
          <div className="sc3-orbit o-massage">
            <div className="sc3-orb orb-massage" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="hcw-3d-stage" aria-hidden="true">
      <div className="sc4-wrap">
        <div className="sc4-pillars">
          {PILLARS.map((p, idx) => (
            <div
              key={p.h}
              className={`sc4-pillar p-${idx + 1}`}
              style={{
                height: `${p.h}px`,
                left: `${p.left}px`,
                transform: `translateZ(${p.z}px)`,
              }}
            >
              <div className="sc4-face-front" />
              <div className="sc4-face-back" />
            </div>
          ))}
          <div className="sc4-ball" />
        </div>
      </div>
    </div>
  );
}

export default function HowCareWorks() {
  const sectionRef = useRef(null);
  const progressFillRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const [activeProgress, setActiveProgress] = useState(-1);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setRevealed(true);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px 80px 0px" }
    );
    io.observe(el);

    let frame = 0;
    const updateProgress = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const raw = (vh * 0.8 - rect.top) / Math.max(rect.height * 0.92, 300);
        const progress = Math.max(0, Math.min(1, raw));
        if (progressFillRef.current) progressFillRef.current.style.width = `${(progress * 100).toFixed(2)}%`;
        const nextActive = STEPS.reduce((active, step, index) => progress >= step.threshold ? index : active, -1);
        setActiveProgress((previous) => previous === nextActive ? previous : nextActive);
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const handleCardMove = (e) => {
    const tiltEl = e.currentTarget;
    const rect = tiltEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const ry = (px - 0.5) * 14; // -7deg to +7deg
    const rx = (0.5 - py) * 14; // -7deg to +7deg
    tiltEl.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    tiltEl.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    tiltEl.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    tiltEl.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  };

  const handleCardLeave = (e) => {
    const tiltEl = e.currentTarget;
    tiltEl.style.setProperty("--rx", "0deg");
    tiltEl.style.setProperty("--ry", "0deg");
    tiltEl.style.setProperty("--mx", "50%");
    tiltEl.style.setProperty("--my", "35%");
  };

  return (
    <section
      id="care"
      ref={sectionRef}
      className={`hcw-root ${revealed ? "is-revealed" : ""}`}
      aria-labelledby="hcw-heading"
    >
      <style>{CSS}</style>
      <div className="hcw-container">
        <header className="hcw-header">
          <div className="hcw-header-copy">
            <div className="hcw-eyebrow">OUR TREATMENT PROCESS</div>
            <h2 id="hcw-heading" className="hcw-heading">
              <span className="hcw-mask">
                <span className="hcw-rise">
                  How your <em className="hcw-serif">care works</em>
                </span>
              </span>
            </h2>
            <p className="hcw-subtitle">
              A clear four-step pathway from initial assessment to confident long-term mobility.
            </p>
          </div>

          <div className="hcw-helix-wrap" aria-hidden="true">
            <div className="hcw-helix-track">
              {HELIX_SLICES.map((i) => (
                <div
                  key={i}
                  className="hcw-helix-slice"
                  style={{
                    left: `${i * 15}px`,
                    transform: `rotateX(${i * 28}deg)`,
                  }}
                >
                  <div className="hcw-helix-rod" />
                  <div className="hcw-helix-dot is-teal" />
                  <div className="hcw-helix-dot is-gold" />
                </div>
              ))}
            </div>
          </div>
        </header>

        <div className="hcw-progress-track" aria-hidden="true">
          <div
            className="hcw-progress-fill"
            ref={progressFillRef}
          >
            <span className="hcw-progress-dot" />
          </div>
        </div>

        <div className="hcw-grid">
          {STEPS.map((step, idx) => {
            const isActive = idx <= activeProgress;
            return (
              <div
                key={step.num}
                className="hcw-card-reveal"
                style={{ transitionDelay: `${idx * 110}ms` }}
              >
                <article
                  tabIndex={0}
                  className={`hcw-card ${isActive ? "is-active" : ""}`}
                  style={{
                    "--accent": step.accent,
                    "--accent-soft": step.accentSoft,
                    "--accent-glow": step.accentGlow,
                  }}
                  onPointerMove={handleCardMove}
                  onPointerLeave={handleCardLeave}
                >
                  <div className="hcw-card-glow" aria-hidden="true" />
                  <div className="hcw-highlight" aria-hidden="true" />

                  <div className="hcw-scene-box">
                    <div className="hcw-scene-tint" aria-hidden="true" />
                    <StepScene kind={step.scene} />
                  </div>

                  <div className="hcw-step-row">
                    <span className="hcw-badge">{step.num}</span>
                    <span className="hcw-step-line" aria-hidden="true" />
                  </div>

                  <h3 className="hcw-card-title">{step.title}</h3>
                  <p className="hcw-card-desc">{step.desc}</p>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap');

.hcw-root {
  --hcw-cream: #F3F2EC;
  --hcw-teal: #009E49;
  --hcw-gold: #0C4DA2;
  --hcw-ink: #0B2138;
  background: var(--hcw-cream);
  color: var(--hcw-ink);
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  padding: 96px 0;
  overflow-x: clip;
  scroll-margin-top: 96px;
}
.hcw-root * {
  box-sizing: border-box;
}

.hcw-container {
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 clamp(18px, 4vw, 36px);
}

/* Header + DNA Double Helix */
.hcw-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}
.hcw-header-copy {
  max-width: 620px;
}

.hcw-eyebrow {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--hcw-teal);
  margin-bottom: 12px;
}

.wc .hcw-root .hcw-heading,
.hcw-heading {
  margin: 0;
  font-weight: 800;
  font-size: clamp(2.15rem, 4.3vw, 3.25rem);
  line-height: 1.08;
  letter-spacing: -0.035em;
  color: var(--hcw-ink);
}
.hcw-mask {
  display: block;
  overflow: hidden;
  padding-bottom: 0.08em;
}
.hcw-rise {
  display: block;
  opacity: 0;
  transform: translateY(105%);
  transition: transform 0.85s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.7s ease;
}
.hcw-root.is-revealed .hcw-rise {
  opacity: 1;
  transform: translateY(0);
}

.hcw-serif {
  font-family: 'Instrument Serif', Georgia, serif;
  font-style: italic;
  font-weight: 400;
  color: var(--hcw-teal);
  letter-spacing: 0;
}

.hcw-subtitle {
  margin: 14px 0 0;
  font-size: 1rem;
  line-height: 1.6;
  color: rgba(11, 31, 38, 0.72);
  max-width: 540px;
}

/* CSS 3D Horizontal DNA Double Helix (18 slices, 28deg step around X) */
.hcw-helix-wrap {
  width: 280px;
  height: 92px;
  perspective: 900px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.hcw-helix-track {
  position: relative;
  width: 266px;
  height: 54px;
  transform-style: preserve-3d;
  animation: hcwHelixSpin 7.5s linear infinite;
}
.hcw-helix-slice {
  position: absolute;
  top: 0;
  width: 10px;
  height: 54px;
  transform-style: preserve-3d;
}
.hcw-helix-rod {
  position: absolute;
  top: 6px;
  left: 4px;
  width: 1.5px;
  height: 42px;
  background: linear-gradient(180deg, rgba(21, 122, 110, 0.55), rgba(201, 146, 43, 0.55));
}
.hcw-helix-dot {
  position: absolute;
  left: 1px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.hcw-helix-dot.is-teal {
  top: 0;
  background: var(--hcw-teal);
  box-shadow: 0 0 8px rgba(21, 122, 110, 0.5);
}
.hcw-helix-dot.is-gold {
  bottom: 0;
  background: var(--hcw-gold);
  box-shadow: 0 0 8px rgba(201, 146, 43, 0.55);
}
@keyframes hcwHelixSpin {
  from { transform: rotateY(-10deg) rotateX(0deg); }
  to { transform: rotateY(-10deg) rotateX(360deg); }
}

/* Scroll Progress Line */
.hcw-progress-track {
  position: relative;
  margin-top: 30px;
  width: 100%;
  height: 4px;
  border-radius: 999px;
  background: rgba(21, 122, 110, 0.14);
}
.hcw-progress-fill {
  position: relative;
  height: 100%;
  min-width: 12px;
  border-radius: 999px;
  background: linear-gradient(90deg, #157A6E 0%, #C9922B 100%);
  transition: width 0.08s linear;
}
.hcw-progress-dot {
  position: absolute;
  right: -5px;
  top: 50%;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--hcw-gold);
  transform: translateY(-50%);
  box-shadow: 0 0 0 4px rgba(201, 146, 43, 0.25);
  animation: hcwDotPulse 1.9s ease-in-out infinite;
}
@keyframes hcwDotPulse {
  0%, 100% { box-shadow: 0 0 0 3px rgba(201, 146, 43, 0.24); }
  50% { box-shadow: 0 0 0 8px rgba(201, 146, 43, 0.08), 0 0 14px rgba(201, 146, 43, 0.55); }
}

/* Cards Grid */
.hcw-grid {
  margin-top: 32px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
  align-items: stretch;
}

.hcw-card-reveal {
  opacity: 0;
  transform: perspective(950px) rotateX(28deg) translateY(48px);
  transform-origin: center bottom;
  transition: opacity 0.8s ease, transform 0.85s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.hcw-root.is-revealed .hcw-card-reveal {
  opacity: 1;
  transform: perspective(950px) rotateX(0deg) translateY(0);
}

.hcw-card {
  position: relative;
  height: 100%;
  background: #FFFFFF;
  border: 1.5px solid rgba(21, 122, 110, 0.16);
  border-radius: 32px;
  padding: 24px 24px 28px;
  box-shadow: 0 14px 36px rgba(11, 31, 38, 0.06);
  display: flex;
  flex-direction: column;
  --rx: 0deg;
  --ry: 0deg;
  --mx: 50%;
  --my: 35%;
  transform: perspective(900px) rotateX(var(--rx)) rotateY(var(--ry));
  transition: transform 0.22s ease-out, border-color 0.35s ease, box-shadow 0.35s ease;
  overflow: hidden;
}
.hcw-card:hover {
  transition: transform 0.08s linear, border-color 0.35s ease, box-shadow 0.35s ease;
}
.hcw-card.is-active {
  border-color: var(--accent);
  box-shadow: 0 22px 46px var(--accent-glow);
}
.hcw-card:focus-visible {
  outline: 2.5px solid var(--accent);
  outline-offset: 4px;
}

.hcw-highlight {
  position: absolute;
  inset: 0;
  background: radial-gradient(240px circle at var(--mx) var(--my), var(--accent-soft), transparent 65%);
  opacity: 0;
  transition: opacity 0.25s ease;
  pointer-events: none;
}
.hcw-card:hover .hcw-highlight {
  opacity: 1;
}

.hcw-scene-box {
  position: relative;
  height: 152px;
  border-radius: 22px;
  display: grid;
  place-items: center;
  margin-bottom: 18px;
  overflow: hidden;
}
.hcw-scene-tint {
  position: absolute;
  inset: 12px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--accent-soft) 0%, transparent 70%);
  pointer-events: none;
}

.hcw-step-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}
.hcw-badge {
  display: inline-grid;
  place-items: center;
  min-width: 38px;
  height: 36px;
  padding: 0 9px;
  border-radius: 11px;
  background: var(--hcw-teal);
  color: #FFFFFF;
  font-weight: 800;
  font-size: 0.86rem;
  font-variant-numeric: tabular-nums;
  transition: background-color 0.35s ease, transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.hcw-card.is-active .hcw-badge {
  background: var(--accent);
  transform: scale(1.1) rotate(-4deg);
}
.hcw-step-line {
  flex: 1;
  height: 1.5px;
  background: linear-gradient(90deg, rgba(21, 122, 110, 0.28), transparent);
}

.hcw-card-title {
  margin: 0;
  font-weight: 800;
  font-size: 1.38rem;
  line-height: 1.18;
  letter-spacing: -0.025em;
  color: var(--hcw-ink);
}
.hcw-card-desc {
  margin: 10px 0 0;
  font-size: 0.94rem;
  line-height: 1.58;
  color: rgba(11, 31, 38, 0.72);
}

/* ================= CSS 3D SCENES (preserve-3d, divs only) ================= */
.hcw-3d-stage {
  position: relative;
  width: 148px;
  height: 138px;
  perspective: 620px;
  display: grid;
  place-items: center;
  transform-style: preserve-3d;
}

/* Scene 1: Assess (Teal) — 5 rotating vertebra bars + sweeping glass magnifier */
.sc1-wrap {
  position: relative;
  width: 128px;
  height: 118px;
  transform-style: preserve-3d;
  display: grid;
  place-items: center;
}
.sc1-stack {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  transform-style: preserve-3d;
  animation: sc1Spin 9s linear infinite;
}
.sc1-vert {
  width: var(--vw, 44px);
  height: 12px;
  border-radius: 6px;
  background: linear-gradient(90deg, #99F6E4, #157A6E);
  box-shadow: 0 3px 10px rgba(21, 122, 110, 0.25);
}
.sc1-mag {
  position: absolute;
  top: 22px;
  left: 34px;
  width: 58px;
  height: 58px;
  transform-style: preserve-3d;
  transform: translateZ(26px);
  animation: sc1Sweep 3.4s ease-in-out infinite;
}
.sc1-lens {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 3.5px solid #157A6E;
  background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.65), rgba(45, 212, 191, 0.16));
  box-shadow: 0 6px 16px rgba(21, 122, 110, 0.26);
}
.sc1-handle {
  position: absolute;
  right: 4px;
  bottom: -4px;
  width: 6px;
  height: 22px;
  border-radius: 4px;
  background: #0B1F26;
  transform: rotate(-42deg);
}
@keyframes sc1Spin {
  from { transform: rotateX(10deg) rotateY(0deg); }
  to { transform: rotateX(10deg) rotateY(360deg); }
}
@keyframes sc1Sweep {
  0%, 100% { transform: translateZ(26px) translate(-16px, -12px); }
  50% { transform: translateZ(26px) translate(16px, 24px); }
}

/* Scene 2: Plan (Blue) — 3 layered sheets turning slowly + bobbing gold checkmark */
.sc2-wrap {
  position: relative;
  width: 128px;
  height: 120px;
  transform-style: preserve-3d;
  display: grid;
  place-items: center;
}
.sc2-sheets {
  position: relative;
  width: 72px;
  height: 88px;
  transform-style: preserve-3d;
  animation: sc2Turn 6.8s ease-in-out infinite;
}
.sc2-sheet {
  position: absolute;
  inset: 0;
  border-radius: 12px;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: #FFFFFF;
  border: 1.5px solid rgba(37, 99, 235, 0.35);
  box-shadow: 0 8px 18px rgba(37, 99, 235, 0.14);
}
.sc2-sheet.s-back { background: #DBEAFE; }
.sc2-sheet.s-mid { background: #EFF6FF; }
.sc2-sheet.s-front { background: #FFFFFF; }
.sc2-line {
  height: 5px;
  border-radius: 999px;
  background: rgba(37, 99, 235, 0.35);
}
.sc2-line.w75 { width: 75%; }
.sc2-line.w90 { width: 92%; }
.sc2-line.w60 { width: 60%; }
.sc2-check-badge {
  position: absolute;
  right: 8px;
  bottom: 10px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: linear-gradient(135deg, #FDE68A, #C9922B);
  box-shadow: 0 8px 18px rgba(201, 146, 43, 0.42);
  display: grid;
  place-items: center;
  transform: translateZ(30px);
  animation: sc2CheckBob 2.8s ease-in-out infinite;
}
.sc2-check-mark {
  width: 14px;
  height: 8px;
  border-left: 2.5px solid #FFFFFF;
  border-bottom: 2.5px solid #FFFFFF;
  transform: translateY(-1px) rotate(-45deg);
}
@keyframes sc2Turn {
  0%, 100% { transform: rotateX(12deg) rotateY(-24deg); }
  50% { transform: rotateX(12deg) rotateY(24deg); }
}
@keyframes sc2CheckBob {
  0%, 100% { transform: translateZ(30px) translateY(0px); }
  50% { transform: translateZ(36px) translateY(-8px); }
}

/* Scene 3: Treat (Violet) — tilted ripple rings + glowing core + 3 orbiting spheres */
.sc3-wrap {
  position: relative;
  width: 132px;
  height: 126px;
  transform-style: preserve-3d;
  display: grid;
  place-items: center;
}
.sc3-plane {
  position: absolute;
  width: 104px;
  height: 104px;
  transform: rotateX(70deg) translateZ(-12px);
  display: grid;
  place-items: center;
}
.sc3-ring {
  position: absolute;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 2px solid #7C3AED;
  animation: sc3Ripple 3s ease-out infinite;
}
.sc3-ring.r2 { animation-delay: 1.5s; }
.sc3-core {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #EDE9FE, #7C3AED 70%);
  box-shadow: 0 0 22px rgba(124, 58, 237, 0.72);
}
.sc3-orbit {
  position: absolute;
  border-radius: 50%;
  border: 1px dashed rgba(124, 58, 237, 0.35);
  transform-style: preserve-3d;
}
.sc3-orbit.o-heat { width: 76px; height: 76px; animation: sc3OrbA 3.8s linear infinite; }
.sc3-orbit.o-water { width: 96px; height: 96px; animation: sc3OrbB 5.1s linear infinite; }
.sc3-orbit.o-massage { width: 114px; height: 114px; animation: sc3OrbC 6.5s linear infinite; }
.sc3-orb {
  position: absolute;
  top: 50%;
  left: -6px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  transform: translateY(-50%);
}
.orb-heat {
  background: radial-gradient(circle at 35% 35%, #FEF3C7, #C9922B);
  box-shadow: 0 0 10px rgba(201, 146, 43, 0.7);
}
.orb-water {
  background: radial-gradient(circle at 35% 35%, #DBEAFE, #2563EB);
  box-shadow: 0 0 10px rgba(37, 99, 235, 0.7);
}
.orb-massage {
  background: radial-gradient(circle at 35% 35%, #FFE4E6, #F43F5E);
  box-shadow: 0 0 10px rgba(244, 63, 94, 0.65);
}
@keyframes sc3Ripple {
  0% { transform: scale(0.45); opacity: 0.8; }
  100% { transform: scale(2.2); opacity: 0; }
}
@keyframes sc3OrbA { from { transform: rotateX(62deg) rotateY(18deg) rotateZ(0deg); } to { transform: rotateX(62deg) rotateY(18deg) rotateZ(360deg); } }
@keyframes sc3OrbB { from { transform: rotateX(-54deg) rotateY(32deg) rotateZ(360deg); } to { transform: rotateX(-54deg) rotateY(32deg) rotateZ(0deg); } }
@keyframes sc3OrbC { from { transform: rotateX(36deg) rotateY(-56deg) rotateZ(0deg); } to { transform: rotateX(36deg) rotateY(-56deg) rotateZ(360deg); } }

/* Scene 4: Move on (Gold) — 4 rising double-layer pillars rotating slowly + hopping teal ball */
.sc4-wrap {
  position: relative;
  width: 126px;
  height: 118px;
  transform-style: preserve-3d;
  display: grid;
  place-items: center;
}
.sc4-pillars {
  position: relative;
  width: 120px;
  height: 92px;
  transform-style: preserve-3d;
  animation: sc4Spin 8.4s ease-in-out infinite;
}
.sc4-pillar {
  position: absolute;
  bottom: 8px;
  width: 16px;
  transform-style: preserve-3d;
}
.sc4-face-front,
.sc4-face-back {
  position: absolute;
  inset: 0;
  border-radius: 5px;
}
.sc4-face-front {
  background: linear-gradient(180deg, #FDE68A, #C9922B);
  box-shadow: 0 4px 12px rgba(201, 146, 43, 0.35);
  transform: translateZ(4px);
}
.sc4-face-back {
  background: #A16207;
  transform: translateZ(-4px);
}
.sc4-ball {
  position: absolute;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 32%, #CCFBF1, #157A6E 70%);
  box-shadow: 0 0 16px rgba(21, 122, 110, 0.78);
  transform: translateZ(10px);
  animation: sc4Hop 3.2s cubic-bezier(0.35, 0.05, 0.35, 0.95) infinite;
}
@keyframes sc4Spin {
  0%, 100% { transform: rotateX(12deg) rotateY(-22deg); }
  50% { transform: rotateX(12deg) rotateY(22deg); }
}
@keyframes sc4Hop {
  0%, 100% { left: 16px; bottom: 34px; }
  14% { left: 28px; bottom: 58px; }
  28% { left: 40px; bottom: 48px; }
  42% { left: 52px; bottom: 72px; }
  56% { left: 64px; bottom: 62px; }
  70% { left: 76px; bottom: 86px; }
  82% { left: 88px; bottom: 78px; }
  91% { left: 52px; bottom: 92px; }
}

@media (max-width: 1099px) {
  .hcw-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .hcw-helix-wrap {
    display: none;
  }
}

@media (max-width: 619px) {
  .hcw-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hcw-root *,
  .hcw-root *::before,
  .hcw-root *::after {
    animation: none !important;
    transition: none !important;
  }
  .hcw-rise,
  .hcw-card-reveal {
    opacity: 1 !important;
    transform: none !important;
  }
}
`;
