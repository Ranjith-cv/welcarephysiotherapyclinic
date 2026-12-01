import { useState, useEffect, useRef } from "react";

const CARDS = [
  {
    id: 1,
    title: "Targeted modalities",
    desc: "Dry needling and therapeutic taping to release trigger points and support injured joints, plus home-visit physiotherapy.",
    chips: ["Dry needling", "Taping", "Home visit"],
    accent: "#FFC857",
    accentSoft: "rgba(255, 200, 87, 0.24)",
  },
  {
    id: 2,
    title: "Orthopaedic rehabilitation",
    desc: "Musculoskeletal recovery after a prolapsed disc (PIVD), knee replacement (TKR) and sports fractures.",
    chips: ["PIVD", "TKR", "Sports fracture", "Ligament"],
    accent: "#A78BFA",
    accentSoft: "rgba(167, 139, 250, 0.25)",
  },
  {
    id: 3,
    title: "Neurological rehabilitation",
    desc: "Recovery programs for nerve-related conditions and spinal cord injuries, to help you regain mobility.",
    chips: ["Nerve conditions", "Spinal cord injury", "Stroke"],
    accent: "#22D3EE",
    accentSoft: "rgba(34, 211, 238, 0.24)",
  },
  {
    id: 4,
    title: "Paediatric and geriatric care",
    desc: "Age-specific therapy for children's development, and mobility maintenance for older adults.",
    chips: ["Children", "Older adults"],
    accent: "#FB923C",
    accentSoft: "rgba(251, 146, 60, 0.25)",
  },
  {
    id: 5,
    title: "Sunday orthopaedic consultations",
    desc: "Visiting orthopaedic surgeon Dr. Deekshith Shetty K. for joint replacement (TKR, THR), arthroscopic ligament reconstruction (ACL, PCL, meniscus) and shoulder repair.",
    chips: ["TKR", "THR", "ACL", "PCL", "Meniscus", "Shoulder repair"],
    accent: "#34D399",
    accentSoft: "rgba(52, 211, 153, 0.24)",
  },
];

const CROSS_LAYERS = [-10, -7.5, -5, -2.5, 0, 2.5, 5, 7.5, 10];
const SPINE_NODES = [-48, -24, 0, 24, 48];

function SpecialisationScene({ id }) {
  if (id === 1) {
    return (
      <div className="spc3d-stage" aria-hidden="true">
        <div className="sp1-wrap">
          <div className="sp1-tape sp1-tape-b" />
          <div className="sp1-tape sp1-tape-a" />
          <div className="sp1-pulse" />
          <div className="sp1-needle">
            <div className="sp1-cap" />
            <div className="sp1-grip" />
            <div className="sp1-shaft" />
            <div className="sp1-tip" />
          </div>
        </div>
      </div>
    );
  }

  if (id === 2) {
    return (
      <div className="spc3d-stage" aria-hidden="true">
        <div className="sp2-wrap">
          <div className="sp2-upper">
            <div className="sp2-head-top" />
          </div>
          <div className="sp2-joint">
            <div className="sp2-joint-ring" />
          </div>
          <div className="sp2-lower-hinge">
            <div className="sp2-lower">
              <div className="sp2-foot" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 3) {
    return (
      <div className="spc3d-stage" aria-hidden="true">
        <div className="sp3-wrap">
          <div className="sp3-cord">
            <div className="sp3-travel" />
          </div>
          {SPINE_NODES.map((y, i) => (
            <div
              key={y}
              className="sp3-node-row"
              style={{ "--ny": `${y}px`, "--nd": `${i * 0.28}s` }}
            >
              <div className="sp3-nerve sp3-left" />
              <div className="sp3-node" />
              <div className="sp3-nerve sp3-right" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === 4) {
    return (
      <div className="spc3d-stage" aria-hidden="true">
        <div className="sp4-wrap">
          <div className="sp4-core" />
          <div className="sp4-orbit sp4-o1">
            <div className="sp4-orb sp4-orb-sm" />
          </div>
          <div className="sp4-orbit sp4-o2">
            <div className="sp4-orb sp4-orb-md" />
          </div>
          <div className="sp4-orbit sp4-o3">
            <div className="sp4-orb sp4-orb-lg" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="spc3d-stage" aria-hidden="true">
      <div className="sp5-wrap">
        <div className="sp5-cross">
          {CROSS_LAYERS.map((z, idx) => {
            const isFront = idx === CROSS_LAYERS.length - 1;
            const isBack = idx === 0;
            return (
              <div
                key={z}
                className={`sp5-layer ${isFront ? "is-front" : ""} ${isBack ? "is-back" : ""}`}
                style={{ transform: `translateZ(${z}px)` }}
              >
                <div className="sp5-arm-v" />
                <div className="sp5-arm-h" />
              </div>
            );
          })}
        </div>
        <div className="sp5-sun-badge">SUN</div>
      </div>
    </div>
  );
}

export default function SpecialisationCards() {
  const repeatedCards = [...CARDS, ...CARDS, ...CARDS];
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);

  const stateRef = useRef({
    pos: 0,
    setWidth: 0,
    viewportWidth: 0,
    cardCenters: [],
    hovered: false,
    dragging: false,
    dragStartX: 0,
    dragLastX: 0,
    nudgeRemaining: 0,
    reducedMotion: false,
    initialized: false,
  });

  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    stateRef.current.reducedMotion = mq.matches;
    const onMqChange = (e) => {
      stateRef.current.reducedMotion = e.matches;
    };
    if (mq.addEventListener) {
      mq.addEventListener("change", onMqChange);
    } else {
      mq.addListener(onMqChange);
    }

    const measure = () => {
      const vp = viewportRef.current;
      const track = trackRef.current;
      if (!vp || !track) return;

      const s = stateRef.current;
      const vpW = vp.clientWidth;
      const firstOfSet1 = cardRefs.current[0];
      const firstOfSet2 = cardRefs.current[CARDS.length];
      if (!firstOfSet1 || !firstOfSet2) return;

      const setW = firstOfSet2.offsetLeft - firstOfSet1.offsetLeft;
      s.viewportWidth = vpW;
      s.setWidth = setW;
      s.cardCenters = cardRefs.current.map((el) =>
        el ? el.offsetLeft + el.offsetWidth / 2 : 0
      );

      if (!s.initialized && setW > 0) {
        // Center the middle copy's first card on load
        const centerCardIdx = CARDS.length + 1;
        const centerCardX = s.cardCenters[centerCardIdx] || setW;
        s.pos = vpW / 2 - centerCardX;
        s.initialized = true;
      }
    };

    const wrapPos = (s) => {
      if (s.setWidth <= 0) return;
      const minBound = -1.5 * s.setWidth;
      const maxBound = -0.5 * s.setWidth;
      while (s.pos >= maxBound) s.pos -= s.setWidth;
      while (s.pos < minBound) s.pos += s.setWidth;
    };

    const applyTransforms = () => {
      const s = stateRef.current;
      const track = trackRef.current;
      if (!track || s.setWidth <= 0) return;

      track.style.transform = `translate3d(${s.pos.toFixed(2)}px, 0, 0)`;

      const vpHalf = s.viewportWidth / 2;
      const maxRange = Math.max(vpHalf * 1.08, 360);

      for (let i = 0; i < cardRefs.current.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const centerInVp = s.cardCenters[i] + s.pos;
        const dist = centerInVp - vpHalf;
        const rawNorm = dist / maxRange;
        const clampedNorm = Math.max(-1.15, Math.min(1.15, rawNorm));
        const absNorm = Math.min(1, Math.abs(clampedNorm));

        const rotateY = clampedNorm * 23;
        const tz = -Math.pow(absNorm, 1.35) * 105;
        const scale = 1 - Math.pow(absNorm, 1.2) * 0.07;
        const opacity = 1 - Math.pow(absNorm, 1.45) * 0.42;

        el.style.transform = `perspective(1100px) translateZ(${tz.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
      }
    };

    measure();
    wrapPos(stateRef.current);
    applyTransforms();

    let ro = null;
    if (typeof ResizeObserver !== "undefined" && viewportRef.current) {
      ro = new ResizeObserver(() => {
        measure();
        wrapPos(stateRef.current);
        applyTransforms();
      });
      ro.observe(viewportRef.current);
    } else {
      window.addEventListener("resize", measure);
    }

    let rafId = 0;
    let visible = false;
    let lastTime = performance.now();
    const baseSpeed = 34; // calm constant speed moving left-to-right (px/sec)

    const tick = (now) => {
      rafId = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const s = stateRef.current;

      if (!s.dragging) {
        if (!s.hovered && !s.reducedMotion) {
          s.pos += baseSpeed * dt;
        }
        if (Math.abs(s.nudgeRemaining) > 0.25) {
          const factor = 1 - Math.exp(-9 * dt);
          const stepDelta = s.nudgeRemaining * factor;
          s.pos += stepDelta;
          s.nudgeRemaining -= stepDelta;
        } else if (s.nudgeRemaining !== 0) {
          s.pos += s.nudgeRemaining;
          s.nudgeRemaining = 0;
        }
      }

      wrapPos(s);
      applyTransforms();
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!visible || document.hidden || rafId) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };
    const stopLoop = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    };
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) startLoop();
      else stopLoop();
    }, { rootMargin: "120px 0px" });
    if (viewportRef.current) visibility.observe(viewportRef.current);
    else visible = true;
    const onDocumentVisibility = () => document.hidden ? stopLoop() : startLoop();
    document.addEventListener("visibilitychange", onDocumentVisibility);
    startLoop();

    return () => {
      stopLoop();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", onDocumentVisibility);
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", measure);
      if (mq.removeEventListener) mq.removeEventListener("change", onMqChange);
      else mq.removeListener(onMqChange);
    };
  }, []);

  const handleNudge = (dir) => {
    const s = stateRef.current;
    const step = s.setWidth > 0 ? s.setWidth / CARDS.length : 408;
    // dir = -1 (previous) pushes track right (+step); dir = +1 (next) pushes track left (-step)
    s.nudgeRemaining += -dir * step;
  };

  const onPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const s = stateRef.current;
    s.dragging = true;
    s.nudgeRemaining = 0;
    s.dragStartX = e.clientX;
    s.dragLastX = e.clientX;
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (_) {}
  };

  const onPointerMove = (e) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.dragLastX;
    s.dragLastX = e.clientX;
    s.pos += dx;
  };

  const endDrag = (e) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    s.dragging = false;
    setIsDragging(false);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch (_) {}
  };

  const handleCardPointerMove = (e) => {
    const s = stateRef.current;
    if (s.dragging || s.reducedMotion) return;
    const tiltEl = e.currentTarget;
    const rect = tiltEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const ry = (px - 0.5) * 18; // -9deg to +9deg
    const rx = (0.5 - py) * 18; // -9deg to +9deg
    tiltEl.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    tiltEl.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    tiltEl.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    tiltEl.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
  };

  const handleCardPointerLeave = (e) => {
    const tiltEl = e.currentTarget;
    tiltEl.style.setProperty("--rx", "0deg");
    tiltEl.style.setProperty("--ry", "0deg");
    tiltEl.style.setProperty("--gx", "50%");
    tiltEl.style.setProperty("--gy", "25%");
  };

  return (
    <section className="spc-root" aria-labelledby="spc-heading">
      <style>{CSS}</style>
      <div className="spc-teal-glow" aria-hidden="true" />

      <header className="spc-header">
        <h2 id="spc-heading" className="spc-heading">
          Our specialisations
        </h2>
        <p className="spc-subtitle">
          Focused rehabilitation programs, specialised techniques and Sunday orthopaedic consultations.
        </p>
        <div className="spc-gold-bar" aria-hidden="true" />
      </header>

      <div
        className="spc-gallery-shell"
        onMouseEnter={() => {
          stateRef.current.hovered = true;
        }}
        onMouseLeave={() => {
          stateRef.current.hovered = false;
        }}
      >
        <div
          ref={viewportRef}
          className={`spc-viewport ${isDragging ? "is-dragging" : ""}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          role="region"
          aria-roledescription="carousel"
          aria-label="Our specialisations"
        >
          <div ref={trackRef} className="spc-track">
            {repeatedCards.map((card, idx) => (
              <div
                key={`${card.id}-${idx}`}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="spc-card-outer"
                style={{
                  "--accent": card.accent,
                  "--accent-soft": card.accentSoft,
                }}
                aria-hidden={idx < CARDS.length || idx >= CARDS.length * 2 ? "true" : undefined}
              >
                <div
                  className="spc-tilt"
                  onPointerMove={handleCardPointerMove}
                  onPointerLeave={handleCardPointerLeave}
                >
                  <article className="spc-glass">
                    <div className="spc-border-glow" aria-hidden="true" />
                    <div className="spc-corner-glow" aria-hidden="true" />
                    <div className="spc-reflection" aria-hidden="true" />

                    <div className="spc-scene-layer">
                      <SpecialisationScene id={card.id} />
                    </div>

                    <div className="spc-content">
                      <h3 className="spc-card-title">{card.title}</h3>
                      <p className="spc-card-desc">{card.desc}</p>
                      <div className="spc-chips">
                        {card.chips.map((chip) => (
                          <span key={chip} className="spc-chip">
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="spc-controls">
          <button
            type="button"
            className="spc-arrow"
            onClick={() => handleNudge(-1)}
            aria-label="Previous specialisation"
          >
            <span className="spc-chevron spc-chevron-left" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="spc-arrow"
            onClick={() => handleNudge(1)}
            aria-label="Next specialisation"
          >
            <span className="spc-chevron spc-chevron-right" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=Outfit:wght@400;500;600;700&display=swap');

.spc-root {
  position: relative;
  min-height: 100vh;
  width: 100%;
  background: #07181D;
  color: #F8FAFC;
  font-family: 'Outfit', system-ui, -apple-system, sans-serif;
  padding: 72px 0 64px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 42px;
  overflow: hidden;
  overflow-x: clip;
  -webkit-font-smoothing: antialiased;
}
.spc-root * {
  box-sizing: border-box;
}

.spc-teal-glow {
  position: absolute;
  top: 12%;
  left: 50%;
  width: min(920px, 95vw);
  height: 520px;
  transform: translateX(-50%);
  background: radial-gradient(ellipse at center, rgba(45, 212, 191, 0.16) 0%, rgba(15, 118, 110, 0.08) 44%, transparent 72%);
  pointer-events: none;
  z-index: 0;
}

/* Heading block */
.spc-header {
  position: relative;
  z-index: 2;
  max-width: 960px;
  padding: 0 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.spc-heading {
  margin: 0;
  font-family: 'Bricolage Grotesque', system-ui, sans-serif;
  font-weight: 800;
  font-size: clamp(2.25rem, 4.8vw, 3.6rem);
  line-height: 1.06;
  letter-spacing: -0.03em;
  color: #FFFFFF;
}

.spc-subtitle {
  margin: 14px 0 0;
  font-size: clamp(0.95rem, 1.5vw, 1.08rem);
  line-height: 1.5;
  color: rgba(226, 232, 240, 0.8);
  max-width: 860px;
}

.spc-gold-bar {
  margin-top: 20px;
  width: 64px;
  height: 4px;
  border-radius: 999px;
  background: linear-gradient(90deg, #FFC857 0%, #FFE299 100%);
  box-shadow: 0 0 18px rgba(255, 200, 87, 0.45);
}

/* Gallery shell + viewport edge mask */
.spc-gallery-shell {
  position: relative;
  z-index: 2;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
}

.spc-viewport {
  position: relative;
  width: 100%;
  padding: 28px 0 34px;
  overflow: hidden;
  cursor: grab;
  user-select: none;
  touch-action: pan-y;
  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%);
  mask-image: linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%);
}
.spc-viewport.is-dragging {
  cursor: grabbing;
}

.spc-track {
  display: flex;
  align-items: stretch;
  gap: 28px;
  width: max-content;
  will-change: transform;
}

/* Outer gallery wrapper (receives rAF perspective(1100px) rotateY/scale/tz) */
.spc-card-outer {
  flex: 0 0 auto;
  width: min(380px, 78vw);
  min-height: 492px;
  transform-style: preserve-3d;
  will-change: transform, opacity;
}

/* Inner tilt wrapper (receives cursor rotateX/rotateY up to 9deg) */
.spc-tilt {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 492px;
  --rx: 0deg;
  --ry: 0deg;
  --gx: 50%;
  --gy: 25%;
  transform-style: preserve-3d;
  transform: rotateX(var(--rx)) rotateY(var(--ry));
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}
.spc-tilt:hover {
  transition: transform 0.08s linear;
}

.spc-glass {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 492px;
  border-radius: 28px;
  padding: 24px 26px 26px;
  background: linear-gradient(158deg, rgba(255, 255, 255, 0.09) 0%, rgba(11, 33, 40, 0.8) 54%, rgba(7, 24, 29, 0.94) 100%);
  backdrop-filter: blur(22px) saturate(150%);
  -webkit-backdrop-filter: blur(22px) saturate(150%);
  box-shadow: 0 28px 60px rgba(2, 10, 14, 0.56), inset 0 1px 0 rgba(255, 255, 255, 0.16);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  transform-style: preserve-3d;
  overflow: hidden;
}

.spc-border-glow {
  position: absolute;
  inset: 0;
  border-radius: 28px;
  padding: 1.5px;
  background: linear-gradient(140deg, var(--accent) 0%, rgba(255, 255, 255, 0.12) 48%, var(--accent-soft) 100%);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  opacity: 0.88;
}

/* Blurred coloured light in the top-right corner */
.spc-corner-glow {
  position: absolute;
  top: -36px;
  right: -32px;
  width: 170px;
  height: 170px;
  border-radius: 50%;
  background: var(--accent);
  filter: blur(52px);
  opacity: 0.34;
  pointer-events: none;
}

/* Pointer-following radial reflection */
.spc-reflection {
  position: absolute;
  inset: 0;
  border-radius: 28px;
  background: radial-gradient(circle at var(--gx) var(--gy), rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.04) 34%, transparent 64%);
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.25s ease;
}
.spc-tilt:hover .spc-reflection {
  opacity: 1;
}

.spc-scene-layer {
  position: relative;
  height: 184px;
  display: grid;
  place-items: center;
  transform-style: preserve-3d;
  transform: translateZ(46px);
}

.spc-content {
  position: relative;
  transform-style: preserve-3d;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.spc-card-title {
  margin: 0;
  font-family: 'Bricolage Grotesque', system-ui, sans-serif;
  font-weight: 700;
  font-size: 1.32rem;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: #FFFFFF;
  transform: translateZ(34px);
}

.spc-card-desc {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.54;
  color: rgba(226, 232, 240, 0.8);
  transform: translateZ(20px);
}

.spc-chips {
  margin-top: 6px;
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  transform: translateZ(40px);
}

.spc-chip {
  padding: 5px 11px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 600;
  color: #F8FAFC;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.22);
}

/* Controls */
.spc-controls {
  display: flex;
  align-items: center;
  gap: 14px;
}

.spc-arrow {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.07);
  backdrop-filter: blur(12px);
  color: #F8FAFC;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}
.spc-arrow:hover {
  background: rgba(255, 200, 87, 0.16);
  border-color: #FFC857;
  transform: scale(1.06);
}
.spc-arrow:focus-visible {
  outline: 2px solid #FFC857;
  outline-offset: 3px;
}

.spc-chevron {
  display: block;
  width: 10px;
  height: 10px;
  border-top: 2px solid currentColor;
  border-right: 2px solid currentColor;
}
.spc-chevron-left {
  transform: translateX(2px) rotate(-135deg);
}
.spc-chevron-right {
  transform: translateX(-2px) rotate(45deg);
}

/* ================= CSS 3D SCENES (divs & CSS transforms only) ================= */
.spc3d-stage {
  width: 190px;
  height: 170px;
  display: grid;
  place-items: center;
  perspective: 720px;
  transform-style: preserve-3d;
}

/* Scene 1: Needle pressing down into floating striped tape strips (Gold) */
.sp1-wrap {
  position: relative;
  width: 156px;
  height: 146px;
  transform-style: preserve-3d;
  transform: rotateX(52deg) rotateZ(-22deg);
}
.sp1-tape {
  position: absolute;
  left: 16px;
  width: 122px;
  height: 36px;
  border-radius: 9px;
  background: repeating-linear-gradient(
    135deg,
    rgba(255, 200, 87, 0.94) 0 9px,
    rgba(254, 240, 138, 0.36) 9px 17px
  );
  border: 1px solid rgba(255, 224, 130, 0.85);
  box-shadow: 0 12px 24px rgba(255, 200, 87, 0.34);
}
.sp1-tape-a {
  top: 52px;
  animation: sp1TapeA 2.8s ease-in-out infinite;
}
.sp1-tape-b {
  top: 66px;
  left: 26px;
  width: 108px;
  opacity: 0.72;
  animation: sp1TapeB 2.8s ease-in-out infinite;
}
.sp1-pulse {
  position: absolute;
  top: 56px;
  left: 62px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid #FFC857;
  transform: translateZ(16px) scale(0.4);
  opacity: 0;
  animation: sp1Impact 2.8s ease-out infinite;
}
.sp1-needle {
  position: absolute;
  top: -12px;
  left: 72px;
  width: 12px;
  height: 92px;
  transform-style: preserve-3d;
  transform: rotateX(-52deg) translateZ(26px);
  animation: sp1Press 2.8s ease-in-out infinite;
}
.sp1-cap {
  width: 12px;
  height: 10px;
  border-radius: 3px;
  background: #FFF3C4;
  box-shadow: 0 0 10px rgba(255, 200, 87, 0.7);
}
.sp1-grip {
  width: 9px;
  height: 26px;
  margin: 0 auto;
  border-radius: 3px;
  background: linear-gradient(180deg, #FFC857, #D97706);
}
.sp1-shaft {
  width: 2px;
  height: 44px;
  margin: 0 auto;
  background: linear-gradient(180deg, #FDE68A, #FFFFFF);
}
.sp1-tip {
  width: 6px;
  height: 6px;
  margin: -2px auto 0;
  border-radius: 50%;
  background: #FFE58F;
  box-shadow: 0 0 14px #FFC857;
}
@keyframes sp1Press {
  0%, 100% { transform: rotateX(-52deg) translateZ(26px) translateY(-14px); }
  50% { transform: rotateX(-52deg) translateZ(26px) translateY(15px); }
}
@keyframes sp1TapeA {
  0%, 100% { transform: translateZ(14px); }
  50% { transform: translateZ(7px) scaleX(1.04); }
}
@keyframes sp1TapeB {
  0%, 100% { transform: translateZ(2px) rotateZ(12deg); }
  50% { transform: translateZ(-3px) rotateZ(12deg) scaleX(1.03); }
}
@keyframes sp1Impact {
  0%, 40% { opacity: 0; transform: translateZ(14px) scale(0.35); }
  55% { opacity: 0.9; transform: translateZ(14px) scale(1); }
  85%, 100% { opacity: 0; transform: translateZ(14px) scale(1.85); }
}

/* Scene 2: Knee joint (two bones + glowing joint) bending while swinging in 3D (Violet) */
.sp2-wrap {
  position: relative;
  width: 120px;
  height: 150px;
  transform-style: preserve-3d;
  animation: sp2Swing 5.4s ease-in-out infinite;
}
.sp2-upper {
  position: absolute;
  top: 10px;
  left: 50px;
  width: 20px;
  height: 54px;
  border-radius: 10px;
  background: linear-gradient(90deg, #EDE9FE, #A78BFA);
  box-shadow: inset -3px 0 6px rgba(109, 40, 217, 0.45), 0 0 14px rgba(167, 139, 250, 0.35);
}
.sp2-head-top {
  position: absolute;
  top: -5px;
  left: -4px;
  width: 28px;
  height: 14px;
  border-radius: 999px;
  background: #DDD6FE;
}
.sp2-joint {
  position: absolute;
  top: 56px;
  left: 44px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #FFFFFF, #A78BFA 62%, #6D28D9);
  box-shadow: 0 0 24px rgba(167, 139, 250, 0.92), 0 0 42px rgba(167, 139, 250, 0.45);
  transform: translateZ(10px);
  display: grid;
  place-items: center;
}
.sp2-joint-ring {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 2px solid rgba(221, 214, 254, 0.6);
  animation: sp2Pulse 2.4s ease-in-out infinite;
}
.sp2-lower-hinge {
  position: absolute;
  top: 74px;
  left: 51px;
  width: 18px;
  height: 62px;
  transform-origin: top center;
  transform-style: preserve-3d;
  animation: sp2Bend 2.7s ease-in-out infinite;
}
.sp2-lower {
  width: 100%;
  height: 100%;
  border-radius: 9px;
  background: linear-gradient(90deg, #EDE9FE, #8B5CF6);
  box-shadow: inset -3px 0 6px rgba(91, 33, 182, 0.45), 0 0 12px rgba(167, 139, 250, 0.35);
}
.sp2-foot {
  position: absolute;
  bottom: -4px;
  left: -3px;
  width: 24px;
  height: 12px;
  border-radius: 999px;
  background: #C4B5FD;
}
@keyframes sp2Swing {
  0%, 100% { transform: rotateY(-28deg) rotateX(12deg); }
  50% { transform: rotateY(28deg) rotateX(12deg); }
}
@keyframes sp2Bend {
  0%, 100% { transform: rotateZ(8deg) rotateX(0deg); }
  50% { transform: rotateZ(48deg) rotateX(18deg); }
}
@keyframes sp2Pulse {
  0%, 100% { transform: scale(0.9); opacity: 0.45; }
  50% { transform: scale(1.16); opacity: 0.95; }
}

/* Scene 3: Glowing spinal cord with branching nerves, pulsing nodes & travelling light (Cyan) */
.sp3-wrap {
  position: relative;
  width: 160px;
  height: 146px;
  transform-style: preserve-3d;
  display: grid;
  place-items: center;
  animation: sp3Rock 6s ease-in-out infinite;
}
.sp3-cord {
  position: relative;
  width: 10px;
  height: 128px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(165, 243, 252, 0.9), rgba(34, 211, 238, 0.65), rgba(165, 243, 252, 0.9));
  box-shadow: 0 0 22px rgba(34, 211, 238, 0.72);
  overflow: hidden;
  transform: translateZ(6px);
}
.sp3-travel {
  position: absolute;
  left: -2px;
  width: 14px;
  height: 28px;
  border-radius: 999px;
  background: radial-gradient(circle, #FFFFFF 0%, #67E8F9 45%, transparent 80%);
  box-shadow: 0 0 18px #FFFFFF, 0 0 28px #22D3EE;
  animation: sp3Travel 2.2s linear infinite;
}
.sp3-node-row {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 120px;
  height: 14px;
  transform-style: preserve-3d;
  transform: translate(-50%, calc(-50% + var(--ny))) translateZ(6px);
  display: flex;
  align-items: center;
  justify-content: center;
}
.sp3-node {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #FFFFFF, #22D3EE);
  box-shadow: 0 0 14px rgba(34, 211, 238, 0.95);
  animation: sp3NodePulse 1.8s ease-in-out infinite;
  animation-delay: var(--nd);
}
.sp3-nerve {
  width: 44px;
  height: 2px;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(103, 232, 249, 0.95), rgba(34, 211, 238, 0.08));
  box-shadow: 0 0 8px rgba(34, 211, 238, 0.55);
}
.sp3-left {
  margin-right: -2px;
  transform-origin: right center;
  transform: rotateZ(18deg) rotateY(22deg);
  background: linear-gradient(270deg, rgba(103, 232, 249, 0.95), rgba(34, 211, 238, 0.08));
}
.sp3-right {
  margin-left: -2px;
  transform-origin: left center;
  transform: rotateZ(-18deg) rotateY(-22deg);
}
@keyframes sp3Rock {
  0%, 100% { transform: rotateY(-18deg) rotateX(8deg); }
  50% { transform: rotateY(18deg) rotateX(8deg); }
}
@keyframes sp3Travel {
  from { top: -28px; }
  to { top: 128px; }
}
@keyframes sp3NodePulse {
  0%, 100% { transform: scale(0.88); box-shadow: 0 0 10px rgba(34, 211, 238, 0.7); }
  50% { transform: scale(1.22); box-shadow: 0 0 22px #FFFFFF, 0 0 26px #22D3EE; }
}

/* Scene 4: Glowing core with 3 orbiting spheres of different sizes (Orange) */
.sp4-wrap {
  position: relative;
  width: 148px;
  height: 148px;
  transform-style: preserve-3d;
  display: grid;
  place-items: center;
}
.sp4-core {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 32%, #FFF7ED 0%, #FB923C 55%, #C2410C 100%);
  box-shadow: 0 0 28px rgba(251, 146, 60, 0.92), 0 0 56px rgba(251, 146, 60, 0.45);
  animation: sp4CorePulse 3s ease-in-out infinite;
}
.sp4-orbit {
  position: absolute;
  border-radius: 50%;
  border: 1px dashed rgba(253, 186, 116, 0.42);
  transform-style: preserve-3d;
}
.sp4-o1 { width: 84px; height: 84px; animation: sp4Orb1 4.2s linear infinite; }
.sp4-o2 { width: 112px; height: 112px; animation: sp4Orb2 5.6s linear infinite; }
.sp4-o3 { width: 136px; height: 136px; animation: sp4Orb3 7.2s linear infinite; }
.sp4-orb {
  position: absolute;
  top: 50%;
  left: -7px;
  transform: translateY(-50%);
  border-radius: 50%;
}
.sp4-orb-sm {
  width: 10px;
  height: 10px;
  left: -5px;
  background: #FFEDD5;
  box-shadow: 0 0 12px #FDBA74;
}
.sp4-orb-md {
  width: 15px;
  height: 15px;
  left: -7px;
  background: #FB923C;
  box-shadow: 0 0 16px #FB923C;
}
.sp4-orb-lg {
  width: 21px;
  height: 21px;
  left: -10px;
  background: radial-gradient(circle at 35% 35%, #FFF7ED, #EA580C);
  box-shadow: 0 0 20px rgba(251, 146, 60, 0.9);
}
@keyframes sp4CorePulse {
  0%, 100% { transform: scale(0.95); }
  50% { transform: scale(1.07); }
}
@keyframes sp4Orb1 { from { transform: rotateX(64deg) rotateY(14deg) rotateZ(0deg); } to { transform: rotateX(64deg) rotateY(14deg) rotateZ(360deg); } }
@keyframes sp4Orb2 { from { transform: rotateX(-56deg) rotateY(32deg) rotateZ(360deg); } to { transform: rotateX(-56deg) rotateY(32deg) rotateZ(0deg); } }
@keyframes sp4Orb3 { from { transform: rotateX(34deg) rotateY(-58deg) rotateZ(0deg); } to { transform: rotateX(34deg) rotateY(-58deg) rotateZ(360deg); } }

/* Scene 5: Thick glossy stacked 3D medical cross turning in space + SUN badge (Green) */
.sp5-wrap {
  position: relative;
  width: 156px;
  height: 148px;
  transform-style: preserve-3d;
  display: grid;
  place-items: center;
}
.sp5-cross {
  position: relative;
  width: 96px;
  height: 96px;
  transform-style: preserve-3d;
  animation: sp5Spin 7.2s linear infinite;
}
.sp5-layer {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
}
.sp5-arm-v,
.sp5-arm-h {
  position: absolute;
  border-radius: 9px;
  background: linear-gradient(145deg, #059669 0%, #10B981 100%);
  box-shadow: 0 0 12px rgba(52, 211, 153, 0.25);
}
.sp5-arm-v {
  top: 4px;
  left: 33px;
  width: 30px;
  height: 88px;
}
.sp5-arm-h {
  top: 33px;
  left: 4px;
  width: 88px;
  height: 30px;
}
.sp5-layer.is-front .sp5-arm-v,
.sp5-layer.is-front .sp5-arm-h {
  background: linear-gradient(145deg, #A7F3D0 0%, #34D399 48%, #059669 100%);
  box-shadow: 0 0 22px rgba(52, 211, 153, 0.65), inset 0 2px 4px rgba(255, 255, 255, 0.55);
}
.sp5-layer.is-back .sp5-arm-v,
.sp5-layer.is-back .sp5-arm-h {
  background: linear-gradient(145deg, #065F46 0%, #047857 100%);
}
.sp5-sun-badge {
  position: absolute;
  top: 8px;
  right: 2px;
  padding: 5px 11px;
  border-radius: 999px;
  font-family: 'Bricolage Grotesque', system-ui, sans-serif;
  font-weight: 800;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: #052E22;
  background: linear-gradient(135deg, #D1FAE5 0%, #34D399 100%);
  border: 1px solid rgba(255, 255, 255, 0.7);
  box-shadow: 0 8px 20px rgba(52, 211, 153, 0.55);
  transform: translateZ(34px);
  animation: sp5SunFloat 3.2s ease-in-out infinite;
}
@keyframes sp5Spin {
  0% { transform: rotateX(16deg) rotateY(0deg); }
  50% { transform: rotateX(16deg) rotateY(180deg); }
  100% { transform: rotateX(16deg) rotateY(360deg); }
}
@keyframes sp5SunFloat {
  0%, 100% { transform: translateZ(34px) translateY(0px); }
  50% { transform: translateZ(40px) translateY(-6px); }
}

@media (max-width: 680px) {
  .spc-root {
    padding: 56px 0 52px;
    gap: 32px;
  }
  .spc-card-outer,
  .spc-tilt,
  .spc-glass {
    min-height: 468px;
  }
  .spc-scene-layer {
    height: 164px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .spc-root *,
  .spc-root *::before,
  .spc-root *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;
