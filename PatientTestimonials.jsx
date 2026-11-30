import { useState, useEffect, useRef } from "react";

const PILLARS = [
  {
    num: "01",
    theme: "relief",
    badge: "Back, Knee & Shoulder",
    label: "Pain Relief & Mobility",
    detail:
      "Patients highlight thorough movement checks and steady relief for chronic back, knee, and shoulder pain.",
    accent: "#0F766E",
  },
  {
    num: "02",
    theme: "stroke",
    badge: "Weekly Progress",
    label: "Post-Surgery & Stroke Care",
    detail:
      "Structured, patient-paced rehabilitation sessions that help families track measurable weekly progress.",
    accent: "#0284C7",
  },
  {
    num: "03",
    theme: "home",
    badge: "Daily Routines",
    label: "Clear Home Guidance",
    detail:
      "Simple, sustainable daily exercise routines so improvement continues well beyond clinic visits.",
    accent: "#C9922B",
  },
];

const STAR_LAYERS = [-8, -5, -2, 0, 2, 5, 8];

function useSectionVisible(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.14 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return visible;
}

function PillarIcon3D({ theme }) {
  if (theme === "relief") {
    return (
      <div className="pt-icon-box" aria-hidden="true">
        <div className="pt-i3d pt-i-relief">
          <span className="pt-ir-ring r1" />
          <span className="pt-ir-ring r2" />
          <span className="pt-ir-core" />
        </div>
      </div>
    );
  }
  if (theme === "stroke") {
    return (
      <div className="pt-icon-box" aria-hidden="true">
        <div className="pt-i3d pt-i-stroke">
          <span className="pt-is-bar b1" />
          <span className="pt-is-bar b2" />
          <span className="pt-is-bar b3" />
          <span className="pt-is-bar b4" />
        </div>
      </div>
    );
  }
  return (
    <div className="pt-icon-box" aria-hidden="true">
      <div className="pt-i3d pt-i-home">
        <span className="pt-ih-sheet s-back" />
        <span className="pt-ih-sheet s-front" />
        <span className="pt-ih-dot" />
      </div>
    </div>
  );
}

export default function PatientTestimonials({ reviewsUrl = "https://www.google.com/search?q=Welcare+Physiotherapy+clinic+Kanhangad+reviews" } = {}) {
  const secRef = useRef(null);
  const visible = useSectionVisible(secRef);
  const [activeIdx, setActiveIdx] = useState(0);
  const [scoreDisplay, setScoreDisplay] = useState("5.0");
  const [countDisplay, setCountDisplay] = useState(110);

  useEffect(() => {
    const el = secRef.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setScoreDisplay("5.0");
      setCountDisplay(110);
      return;
    }

    let rafId = 0;
    let currentP = 0;
    let targetP = 0;
    let peakP = 0;

    const measureScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Count increases continuously from 0 to target as section scrolls into view (96% -> 46%)
      const raw = (vh * 0.96 - rect.top) / Math.max(vh * 0.5, 220);
      peakP = Math.max(peakP, Math.max(0, Math.min(1, raw)));
      targetP = peakP;
      if (!rafId) rafId = requestAnimationFrame(step);
    };

    const step = () => {
      const diff = targetP - currentP;
      if (Math.abs(diff) < 0.002) {
        currentP = targetP;
        rafId = 0;
      } else {
        currentP += diff * 0.16;
        rafId = requestAnimationFrame(step);
      }
      const ease = 1 - Math.pow(1 - currentP, 2.2);
      setScoreDisplay((5 * ease).toFixed(1));
      setCountDisplay(Math.round(110 * ease));
    };

    measureScroll();
    window.addEventListener("scroll", measureScroll, { passive: true });
    window.addEventListener("resize", measureScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", measureScroll);
      window.removeEventListener("resize", measureScroll);
    };
  }, []);

  const handleTiltMove = (e, maxDeg = 6) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const ry = (px - 0.5) * maxDeg * 2;
    const rx = (0.5 - py) * maxDeg * 2;
    el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  };

  const handleTiltLeave = (e) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "35%");
  };

  return (
    <section
      id="reviews"
      ref={secRef}
      className={`pt-root ${visible ? "is-visible" : ""}`}
      aria-labelledby="pt-heading"
    >
      <style>{CSS}</style>
      <div className="pt-container">
        <div className="pt-grid">
          {/* Left Hero Score Card */}
          <div className="pt-score-slot">
            <article
              className="pt-score-card"
              onPointerMove={(e) => handleTiltMove(e, 5.5)}
              onPointerLeave={handleTiltLeave}
            >
              <div className="pt-score-glow" aria-hidden="true" />
              <div className="pt-glare" aria-hidden="true" />

              <div className="pt-score-top">
                <div className="pt-score-meta">
                  <span className="pt-eyebrow" id="pt-heading">
                    <span className="pt-dot" aria-hidden="true" />
                    PATIENT TESTIMONIALS
                  </span>

                  <div className="pt-score-row">
                    <strong className="pt-big-num">{scoreDisplay}</strong>
                    <div className="pt-rating-info">
                      <div className="pt-stars" aria-label="5 out of 5 stars">
                        {"★★★★★".split("").map((star, i) => (
                          <span
                            key={i}
                            className="pt-star"
                            style={{ animationDelay: `${i * 90}ms` }}
                          >
                            {star}
                          </span>
                        ))}
                      </div>
                      <p className="pt-verified">
                        Average from <b>{countDisplay}</b> verified Google reviews
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3D Layered Gold Seal + Gyroscope Rings */}
                <div className="pt-crest-stage" aria-hidden="true">
                  <div className="pt-crest">
                    <span className="pt-crest-ring ring-teal" />
                    <span className="pt-crest-ring ring-gold" />
                    <div className="pt-star3d-obj">
                      {STAR_LAYERS.map((z) => (
                        <span
                          key={z}
                          className={`pt-star3d-slice ${z === 8 ? "is-front" : z === -8 ? "is-back" : ""}`}
                          style={{ transform: `translateZ(${z}px)` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <p className="pt-score-note">
                Patients across Kanhangad and Kottacherry consistently rate Welcare 5.0 stars for attentive care, clear clinical guidance, and steady pain recovery.
              </p>

              <div className="pt-score-foot">
                <a
                  className="pt-google-btn"
                  href={reviewsUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Read patient reviews on Google</span>
                  <span className="pt-btn-arrow" aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          </div>

          {/* Right 3 Variety-Styled Pillar Cards */}
          <div className="pt-pillars">
            {PILLARS.map((item, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <div
                  key={item.num}
                  className="pt-pillar-slot"
                  style={{ transitionDelay: `${110 + idx * 95}ms` }}
                >
                  <article
                    className={`pt-pillar pt-theme-${item.theme} ${isSelected ? "is-selected" : ""}`}
                    style={{ "--accent": item.accent }}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    onPointerMove={(e) => handleTiltMove(e, 4.5)}
                    onPointerLeave={handleTiltLeave}
                  >
                    <div className="pt-glare" aria-hidden="true" />
                    <div className="pt-pillar-aura" aria-hidden="true" />

                    <PillarIcon3D theme={item.theme} />

                    <div className="pt-pillar-copy">
                      <div className="pt-pillar-head">
                        <span className="pt-pillar-num">{item.num}</span>
                        <span className="pt-pillar-chip">{item.badge}</span>
                      </div>
                      <h3 className="pt-pillar-title">{item.label}</h3>
                      <p className="pt-pillar-desc">{item.detail}</p>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const CSS = `
.pt-root {
  position: relative;
  background: #FAF9F5;
  border-top: 1px solid #E3E5E0;
  border-bottom: 1px solid #E3E5E0;
  padding: clamp(64px, 8vw, 96px) 0;
  color: #0B2138;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  overflow-x: clip;
  scroll-margin-top: 96px;
}
.pt-root * {
  box-sizing: border-box;
}

.pt-container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 clamp(16px, 4vw, 32px);
}

.pt-grid {
  display: grid;
  grid-template-columns: 1.04fr 0.96fr;
  gap: 26px;
  align-items: stretch;
}

/* Left Score Card */
.pt-score-slot {
  perspective: 1100px;
  display: flex;
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.65s ease, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}
.pt-root.is-visible .pt-score-slot {
  opacity: 1;
  transform: translateY(0);
}

.pt-score-card {
  position: relative;
  width: 100%;
  border-radius: 30px;
  padding: clamp(24px, 4vw, 38px);
  background: linear-gradient(155deg, #FFFFFF 0%, #EDF6F1 100%);
  color: #0B2138;
  border: 1px solid rgba(0, 158, 73, 0.24);
  box-shadow: 0 22px 48px rgba(11, 33, 56, 0.08), inset 0 1px 0 #FFFFFF;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 22px;
  overflow: hidden;
  --rx: 0deg;
  --ry: 0deg;
  --mx: 50%;
  --my: 35%;
  transform-style: preserve-3d;
  transform: rotateX(var(--rx)) rotateY(var(--ry));
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease;
}
.pt-score-card:hover {
  border-color: #009E49;
  transition: transform 0.08s linear, border-color 0.3s ease;
}

.pt-score-glow {
  position: absolute;
  top: -60px;
  right: -50px;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0, 158, 73, 0.14) 0%, rgba(12, 77, 162, 0.1) 48%, transparent 72%);
  filter: blur(28px);
  pointer-events: none;
}

.pt-glare {
  position: absolute;
  inset: 0;
  background: radial-gradient(240px circle at var(--mx) var(--my), rgba(255, 255, 255, 0.6), transparent 65%);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease;
}
.pt-score-card:hover .pt-glare,
.pt-pillar:hover .pt-glare {
  opacity: 1;
}

.pt-score-top {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
}

.pt-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #009E49;
  margin-bottom: 10px;
}
.pt-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #009E49;
  box-shadow: 0 0 10px rgba(0, 158, 73, 0.55);
}

.pt-score-row {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
}
.pt-big-num {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: clamp(3.1rem, 5.4vw, 4.3rem);
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.04em;
  color: #0C4DA2;
  font-variant-numeric: tabular-nums;
}
.pt-stars {
  display: flex;
  gap: 3px;
  font-size: 1.08rem;
  color: #E09F1F;
}
.pt-root.is-visible .pt-star {
  display: inline-block;
  animation: ptStarPop 0.55s cubic-bezier(0.22, 1, 0.36, 1) backwards;
}
@keyframes ptStarPop {
  from { opacity: 0; transform: scale(0.5) translateY(6px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}
.pt-verified {
  margin: 6px 0 0;
  font-size: 0.9rem;
  color: #4A5D73;
}

/* 3D Gold Star Crest & Orbiting Gyro Rings */
.pt-crest-stage {
  width: 124px;
  height: 124px;
  perspective: 620px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.pt-crest {
  position: relative;
  width: 112px;
  height: 112px;
  transform-style: preserve-3d;
  display: grid;
  place-items: center;
}
.pt-crest-ring {
  position: absolute;
  border-radius: 50%;
  border: 2px solid;
}
.pt-crest-ring.ring-teal {
  inset: 4px;
  border-color: rgba(0, 158, 73, 0.55);
  box-shadow: 0 0 14px rgba(0, 158, 73, 0.24);
  animation: ptCrestRingA 6.8s linear infinite;
}
.pt-crest-ring.ring-gold {
  inset: 14px;
  border-color: rgba(12, 77, 162, 0.5);
  box-shadow: 0 0 14px rgba(12, 77, 162, 0.2);
  animation: ptCrestRingB 5.2s linear infinite;
}
.pt-star3d-obj {
  position: relative;
  width: 58px;
  height: 58px;
  transform-style: preserve-3d;
  animation: ptStarSpin 8.5s linear infinite;
}
.pt-star3d-slice {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #D97706, #B45309);
  clip-path: polygon(50% 0%, 62% 35%, 98% 35%, 69% 57%, 79% 91%, 50% 70%, 21% 91%, 31% 57%, 2% 35%, 38% 35%);
}
.pt-star3d-slice.is-front {
  background: linear-gradient(135deg, #FDE68A 0%, #F59E0B 55%, #D97706 100%);
}
.pt-star3d-slice.is-back {
  background: #78350F;
}
@keyframes ptCrestRingA {
  from { transform: rotateX(68deg) rotateY(16deg) rotateZ(0deg); }
  to { transform: rotateX(68deg) rotateY(16deg) rotateZ(360deg); }
}
@keyframes ptCrestRingB {
  from { transform: rotateY(64deg) rotateX(20deg) rotateZ(360deg); }
  to { transform: rotateY(64deg) rotateX(20deg) rotateZ(0deg); }
}
@keyframes ptStarSpin {
  from { transform: rotateX(14deg) rotateY(0deg); }
  to { transform: rotateX(14deg) rotateY(360deg); }
}

.pt-score-note {
  position: relative;
  z-index: 2;
  margin: 0;
  font-size: 0.96rem;
  line-height: 1.62;
  color: #4A5D73;
}

.pt-score-foot {
  position: relative;
  z-index: 2;
}
.pt-google-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 26px;
  border-radius: 999px;
  background: #009E49;
  color: #FFFFFF;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 700;
  font-size: 0.92rem;
  text-decoration: none;
  box-shadow: 0 4px 0 #007636, 0 12px 24px rgba(0, 158, 73, 0.24);
  transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
}
.pt-google-btn:hover {
  background: #00823B;
  transform: translateY(-2px);
  box-shadow: 0 6px 0 #007636, 0 16px 30px rgba(0, 158, 73, 0.3);
}
.pt-btn-arrow {
  display: inline-block;
  transition: transform 0.2s ease;
}
.pt-google-btn:hover .pt-btn-arrow {
  transform: translate(2px, -2px);
}
.pt-google-btn:focus-visible {
  outline: 2.5px solid #2DD4BF;
  outline-offset: 4px;
}

/* Right Column: 3 Variety-Styled Pillar Cards */
.pt-pillars {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}
.pt-pillar-slot {
  perspective: 950px;
  flex: 1;
  display: flex;
  opacity: 0;
  transform: translateX(26px);
  transition: opacity 0.6s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}
.pt-root.is-visible .pt-pillar-slot {
  opacity: 1;
  transform: translateX(0);
}

.pt-pillar {
  position: relative;
  width: 100%;
  border-radius: 24px;
  padding: 20px 22px;
  display: flex;
  align-items: center;
  gap: 18px;
  overflow: hidden;
  cursor: pointer;
  --rx: 0deg;
  --ry: 0deg;
  --mx: 50%;
  --my: 50%;
  transform-style: preserve-3d;
  transform: rotateX(var(--rx)) rotateY(var(--ry));
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease;
}
.pt-pillar:hover {
  transition: transform 0.08s linear, border-color 0.25s ease, box-shadow 0.25s ease;
}

.pt-pillar-aura {
  position: absolute;
  top: -32px;
  right: -28px;
  width: 130px;
  height: 130px;
  border-radius: 50%;
  background: var(--accent);
  filter: blur(44px);
  opacity: 0.14;
  pointer-events: none;
  transition: opacity 0.3s ease;
}
.pt-pillar:hover .pt-pillar-aura,
.pt-pillar.is-selected .pt-pillar-aura {
  opacity: 0.26;
}

/* Distinct Pillar Themes */
.pt-theme-relief {
  background: linear-gradient(145deg, #FFFFFF 0%, #EEF8F6 100%);
  border: 1px solid rgba(15, 118, 110, 0.18);
  box-shadow: 0 10px 26px rgba(15, 118, 110, 0.06);
}
.pt-theme-relief.is-selected,
.pt-theme-relief:hover {
  border-color: #0F766E;
  box-shadow: 0 16px 34px rgba(15, 118, 110, 0.14);
}
.pt-theme-relief .pt-pillar-num { background: rgba(15, 118, 110, 0.12); color: #0F766E; }
.pt-theme-relief .pt-pillar-chip { background: rgba(15, 118, 110, 0.08); color: #0F766E; }
.pt-theme-relief .pt-icon-box { background: #E3F5F1; border-color: rgba(15, 118, 110, 0.22); }

.pt-theme-stroke {
  background: linear-gradient(145deg, #F5FAFD 0%, #E7F3FA 100%);
  border: 1px solid rgba(2, 132, 199, 0.18);
  box-shadow: 0 10px 26px rgba(2, 132, 199, 0.06);
}
.pt-theme-stroke.is-selected,
.pt-theme-stroke:hover {
  border-color: #0284C7;
  box-shadow: 0 16px 34px rgba(2, 132, 199, 0.14);
}
.pt-theme-stroke .pt-pillar-num { background: rgba(2, 132, 199, 0.12); color: #0369A1; }
.pt-theme-stroke .pt-pillar-chip { background: rgba(255, 255, 255, 0.72); color: #0369A1; }
.pt-theme-stroke .pt-icon-box { background: #DCEFF9; border-color: rgba(2, 132, 199, 0.22); }

.pt-theme-home {
  background: linear-gradient(145deg, #FFFDF8 0%, #FBF0DA 100%);
  border: 1px solid rgba(201, 146, 43, 0.22);
  box-shadow: 0 10px 26px rgba(180, 120, 20, 0.07);
}
.pt-theme-home.is-selected,
.pt-theme-home:hover {
  border-color: #C9922B;
  box-shadow: 0 16px 34px rgba(201, 146, 43, 0.16);
}
.pt-theme-home .pt-pillar-num { background: rgba(201, 146, 43, 0.16); color: #9A6712; }
.pt-theme-home .pt-pillar-chip { background: rgba(255, 255, 255, 0.65); color: #8A5A0F; }
.pt-theme-home .pt-icon-box { background: #F7E8CA; border-color: rgba(201, 146, 43, 0.26); }

.pt-pillar-copy {
  position: relative;
  z-index: 2;
  flex: 1;
}
.pt-pillar-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}
.pt-pillar-num {
  padding: 2px 8px;
  border-radius: 7px;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 800;
  font-size: 0.72rem;
}
.pt-pillar-chip {
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
}
.pt-pillar-title {
  margin: 0;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 700;
  font-size: 1.06rem;
  color: #0B1F26;
}
.pt-pillar-desc {
  margin: 4px 0 0;
  font-size: 0.89rem;
  line-height: 1.52;
  color: #4A5A60;
}

/* ================= PILLAR 3D ICONS ================= */
.pt-icon-box {
  position: relative;
  z-index: 2;
  width: 54px;
  height: 54px;
  border-radius: 16px;
  border: 1px solid transparent;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  perspective: 300px;
}
.pt-i3d {
  position: relative;
  width: 34px;
  height: 34px;
  transform-style: preserve-3d;
  display: grid;
  place-items: center;
}

.pt-ir-core {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #0F766E;
  box-shadow: 0 0 10px rgba(15, 118, 110, 0.55);
}
.pt-ir-ring {
  position: absolute;
  inset: 2px;
  border-radius: 50%;
  border: 2px solid #0F766E;
}
.pt-ir-ring.r1 { animation: ptCrestRingA 4.8s linear infinite; }
.pt-ir-ring.r2 { inset: 5px; border-color: #2DD4BF; animation: ptCrestRingB 3.8s linear infinite; }

.pt-i-stroke {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 3.5px;
  height: 24px;
  animation: ptStrokeRock 4.5s ease-in-out infinite;
}
.pt-is-bar {
  width: 4.5px;
  border-radius: 3px;
  background: linear-gradient(180deg, #38BDF8, #0284C7);
  transform-origin: bottom center;
  animation: ptStepGrow 2.6s ease-in-out infinite;
}
.pt-is-bar.b1 { height: 9px; animation-delay: 0s; }
.pt-is-bar.b2 { height: 14px; animation-delay: 0.25s; }
.pt-is-bar.b3 { height: 19px; animation-delay: 0.5s; }
.pt-is-bar.b4 { height: 24px; animation-delay: 0.75s; }
@keyframes ptStrokeRock {
  0%, 100% { transform: rotateY(-18deg) rotateX(6deg); }
  50% { transform: rotateY(18deg) rotateX(6deg); }
}
@keyframes ptStepGrow {
  0%, 15% { transform: scaleY(0.35); opacity: 0.45; }
  45%, 75% { transform: scaleY(1); opacity: 1; }
  100% { transform: scaleY(0.35); opacity: 0.45; }
}

.pt-i-home {
  animation: ptStrokeRock 5.2s ease-in-out infinite;
}
.pt-ih-sheet {
  position: absolute;
  width: 22px;
  height: 26px;
  border-radius: 6px;
  border: 1.5px solid rgba(154, 103, 18, 0.45);
}
.pt-ih-sheet.s-back { background: #FDE68A; transform: translateZ(-4px) translate(-3px, 2px); }
.pt-ih-sheet.s-front { background: #FFFFFF; transform: translateZ(3px) translate(2px, -2px); }
.pt-ih-dot {
  position: absolute;
  right: 2px;
  bottom: 2px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #C9922B;
  box-shadow: 0 0 8px rgba(201, 146, 43, 0.65);
  transform: translateZ(8px);
}

/* Responsive Tablet & Mobile */
@media (max-width: 959px) {
  .pt-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .pt-pillars {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14px;
  }
  .pt-pillar {
    flex-direction: column;
    align-items: flex-start;
    padding: 18px;
  }
}

@media (max-width: 720px) {
  .pt-pillars {
    grid-template-columns: 1fr;
  }
  .pt-pillar {
    flex-direction: row;
    align-items: flex-start;
    gap: 14px;
    padding: 18px;
    border-radius: 20px;
  }
  .pt-score-card {
    border-radius: 24px;
    padding: 24px 20px;
  }
  .pt-score-top {
    flex-direction: column-reverse;
    align-items: flex-start;
    gap: 10px;
  }
  .pt-crest-stage {
    width: 96px;
    height: 96px;
  }
  .pt-crest {
    width: 88px;
    height: 88px;
  }
  .pt-star3d-obj {
    width: 44px;
    height: 44px;
  }
  .pt-google-btn {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pt-root *,
  .pt-root *::before,
  .pt-root *::after {
    animation: none !important;
    transition: none !important;
  }
  .pt-score-slot,
  .pt-pillar-slot {
    opacity: 1 !important;
    transform: none !important;
  }
}
`;
