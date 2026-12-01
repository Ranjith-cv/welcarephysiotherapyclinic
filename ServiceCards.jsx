import { useState, useEffect, useRef } from "react";
import manualTherapy from "./images/services/service-manual-therapy.jpg";
import electrotherapy from "./images/services/service-electrotherapy.jpg";
import dryNeedling from "./images/services/service-dry-needling.jpg";
import painManagement from "./images/services/service-pain-management.jpg";
import postSurgical from "./images/services/service-post-surgical.jpg";
import neuroCare from "./images/services/service-neuro-care.jpg";

const CARDS = [
  {
    id: 1,
    num: "01",
    title: "Manual and exercise therapy",
    desc: "Customised stretching, strengthening and hands-on mobilisation.",
    chips: ["Stretching", "Strengthening", "Mobilisation"],
    accent: "#009E49",
    accentSoft: "rgba(0, 158, 73, 0.22)",
    image: manualTherapy,
    pos: "center 20%",
  },
  {
    id: 2,
    num: "02",
    title: "Electrotherapy and ultrasound",
    desc: "Therapeutic ultrasound, electrical stimulation, modern rehab equipment including robotic hand gloves for stroke recovery.",
    chips: ["Ultrasound", "Stimulation", "Robotic hand glove"],
    accent: "#0C4DA2",
    accentSoft: "rgba(12, 77, 162, 0.22)",
    image: electrotherapy,
    pos: "center center",
  },
  {
    id: 3,
    num: "03",
    title: "Dry needling and therapeutic taping",
    desc: "Relieves muscle spasm, releases trigger points, supports injured joints.",
    chips: ["Trigger points", "Taping"],
    accent: "#D92323",
    accentSoft: "rgba(217, 35, 35, 0.22)",
    image: dryNeedling,
    pos: "center center",
  },
  {
    id: 4,
    num: "04",
    title: "Pain management",
    desc: "Chronic and acute back, neck, knee, heel and elbow pain.",
    chips: ["Back", "Neck", "Knee", "Heel", "Elbow"],
    accent: "#0D9488",
    accentSoft: "rgba(13, 148, 136, 0.22)",
    image: painManagement,
    pos: "center 18%",
  },
  {
    id: 5,
    num: "05",
    title: "Post-surgical and sports rehab",
    desc: "Knee replacement (TKR), ligament reconstruction, fractures, PIVD.",
    chips: ["TKR", "Ligament", "Fractures", "PIVD"],
    accent: "#0284C7",
    accentSoft: "rgba(2, 132, 199, 0.22)",
    image: postSurgical,
    pos: "center 18%",
  },
  {
    id: 6,
    num: "06",
    title: "Neurological, paediatric and geriatric care",
    desc: "Programs for stroke, neurological conditions, children and older adults.",
    chips: ["Stroke", "Neuro", "Children", "Older adults"],
    accent: "#4F46E5",
    accentSoft: "rgba(79, 70, 229, 0.22)",
    image: neuroCare,
    pos: "center 16%",
  },
];

const preloadedImages = new Set();

function preloadServiceImages() {
  if (typeof Image === "undefined") return;
  for (const card of CARDS) {
    if (!card.image || preloadedImages.has(card.image)) continue;
    preloadedImages.add(card.image);
    const img = new Image();
    img.decoding = "sync";
    img.src = card.image;
    img.decode?.().catch(() => {});
  }
}

export default function ServiceCards({ embedded = false } = {}) {
  const rootRef = useRef(null);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [loadedMap, setLoadedMap] = useState({});
  const total = CARDS.length;

  useEffect(() => {
    preloadServiceImages();
    const imgs = rootRef.current?.querySelectorAll("img.sc-photo-img");
    if (!imgs) return;
    const ready = {};
    imgs.forEach((img, i) => {
      if (img.complete && img.naturalWidth && CARDS[i]) ready[CARDS[i].id] = true;
    });
    if (Object.keys(ready).length) setLoadedMap((prev) => ({ ...prev, ...ready }));
  }, []);

  useEffect(() => {
    if (hovered) return;
    const root = rootRef.current;
    if (!root) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer = 0;
    const sync = () => {
      window.clearInterval(timer);
      timer = 0;
      if (!visible || document.hidden || motion.matches) return;
      timer = window.setInterval(() => setActive((prev) => (prev + 1) % total), 3800);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { rootMargin: "100px 0px" });
    observer.observe(root);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, [hovered, total]);

  const step = (dir) => {
    setActive((prev) => (prev + dir + total) % total);
  };

  const getOffset = (idx) => {
    let diff = idx - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const handleCardMove = (e, isCenter) => {
    if (!isCenter) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 18; // -9deg to +9deg
    const rx = (0.5 - py) * 18; // -9deg to +9deg
    card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
  };

  const handleCardLeave = (e) => {
    const card = e.currentTarget;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--gx", "50%");
    card.style.setProperty("--gy", "30%");
  };

  return (
    <div ref={rootRef} className={embedded ? "sc-root is-embedded" : "sc-root"}>
      <style>{CSS}</style>

      <div
        className="sc-carousel"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div
          className="sc-ambient-glow"
          style={{ background: CARDS[active].accent }}
          aria-hidden="true"
        />

        <div className="sc-stage" role="region" aria-roledescription="carousel" aria-label="Welcare Physiotherapy Services">
          {CARDS.map((card, idx) => {
            const offset = getOffset(idx);
            const abs = Math.abs(offset);
            const isCenter = offset === 0;
            const visible = abs <= 2;

            const tz = abs === 0 ? 0 : abs === 1 ? -175 : -330;
            const ry = offset === 0 ? 0 : offset > 0 ? -34 - (abs - 1) * 14 : 34 + (abs - 1) * 14;
            const scale = abs === 0 ? 1 : abs === 1 ? 0.86 : 0.72;
            const opacity = abs === 0 ? 1 : abs === 1 ? 0.76 : abs === 2 ? 0.36 : 0;
            const brightness = abs === 0 ? 1 : abs === 1 ? 0.94 : 0.86;

            return (
              <div
                key={card.id}
                className={`sc-slot ${isCenter ? "is-center" : "is-side"}`}
                style={{
                  "--accent": card.accent,
                  "--accent-soft": card.accentSoft,
                  "--offset": offset,
                  "--tz": `${tz}px`,
                  "--ry": `${ry}deg`,
                  "--scale": scale,
                  opacity,
                  filter: `brightness(${brightness})`,
                  zIndex: 10 - abs,
                  pointerEvents: visible ? "auto" : "none",
                }}
                onClick={() => {
                  if (!isCenter) setActive(idx);
                }}
                role={isCenter ? undefined : "button"}
                tabIndex={isCenter ? undefined : 0}
                aria-label={isCenter ? undefined : `Focus ${card.title}`}
                onKeyDown={(e) => {
                  if (!isCenter && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    setActive(idx);
                  }
                }}
              >
                <div
                  className="sc-card-tilt"
                  onPointerMove={(e) => handleCardMove(e, isCenter)}
                  onPointerLeave={handleCardLeave}
                >
                  <div className="sc-back-glow" aria-hidden="true" />
                  <div className="sc-glass">
                    <div className="sc-border-glow" aria-hidden="true" />
                    <div className="sc-reflection" aria-hidden="true" />

                    <div className={`sc-photo-frame ${loadedMap[card.id] ? "is-loaded" : ""}`}>
                      <img
                        src={card.image}
                        alt={card.title}
                        className="sc-photo-img"
                        style={{ objectPosition: card.pos }}
                        loading="eager"
                        decoding="sync"
                        onLoad={() => setLoadedMap((prev) => (prev[card.id] ? prev : { ...prev, [card.id]: true }))}
                      />
                      <div className="sc-photo-scrim" aria-hidden="true" />
                      <span className="sc-photo-bar" aria-hidden="true" />
                    </div>

                    <div className="sc-content">
                      <h3 className="sc-title">{card.title}</h3>
                      <p className="sc-desc">{card.desc}</p>
                      <div className="sc-chips">
                        {card.chips.map((chip) => (
                          <span key={chip} className="sc-chip">
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="sc-controls">
          <button
            type="button"
            className="sc-arrow"
            onClick={() => step(-1)}
            aria-label="Previous service"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="sc-dots" role="tablist" aria-label="Service slides">
            {CARDS.map((card, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={card.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to ${card.title}`}
                  className={`sc-dot ${isActive ? "active" : ""}`}
                  style={isActive ? { background: card.accent } : undefined}
                  onClick={() => setActive(idx)}
                />
              );
            })}
          </div>

          <button
            type="button"
            className="sc-arrow"
            onClick={() => step(1)}
            aria-label="Next service"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

const CSS = `
.sc-root {
  min-height: 100vh;
  width: 100%;
  background: #FAF9F5;
  color: #0B2138;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  display: grid;
  place-items: center;
  padding: 40px 16px;
  overflow: hidden;
  overflow-x: clip;
  -webkit-font-smoothing: antialiased;
}
.sc-root.is-embedded {
  min-height: auto;
  background: transparent;
  padding: 12px 16px 8px;
}
.sc-root * { box-sizing: border-box; }

.sc-carousel {
  position: relative;
  width: 100%;
  max-width: 1120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
  overflow-x: clip;
  overflow-y: visible;
  padding: 14px 0;
}

.sc-ambient-glow {
  position: absolute;
  top: 44%;
  left: 50%;
  width: 440px;
  height: 320px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  filter: blur(110px);
  opacity: 0.16;
  pointer-events: none;
  transition: background 0.7s ease;
}

.sc-stage {
  position: relative;
  width: 100%;
  height: 510px;
  display: flex;
  align-items: center;
  justify-content: center;
  perspective: 1350px;
}

.sc-slot {
  position: absolute;
  width: 356px;
  height: 486px;
  transform: translate3d(calc(var(--offset, 0) * clamp(198px, 25vw, 298px)), 0, var(--tz, 0px)) rotateY(var(--ry, 0deg)) scale(var(--scale, 1));
  transition:
    transform 0.72s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.6s ease,
    filter 0.6s ease;
  will-change: transform, opacity;
}
.sc-slot.is-side { cursor: pointer; }
.sc-slot.is-side * { pointer-events: none; }

.sc-card-tilt {
  position: relative;
  width: 100%;
  height: 100%;
  --rx: 0deg;
  --ry: 0deg;
  --gx: 50%;
  --gy: 30%;
  transform: rotateX(var(--rx)) rotateY(var(--ry));
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-slot.is-center .sc-card-tilt:hover {
  transition: transform 0.08s linear;
}

.sc-back-glow {
  position: absolute;
  inset: 24px 18px;
  border-radius: 28px;
  background: var(--accent);
  filter: blur(42px);
  opacity: 0.18;
  pointer-events: none;
  transition: opacity 0.5s ease;
}
.sc-slot.is-side .sc-back-glow { opacity: 0.08; }

.sc-glass {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 26px;
  padding: 18px 20px 22px;
  background: linear-gradient(160deg, rgba(255, 255, 255, 0.99) 0%, rgba(246, 249, 247, 0.96) 55%, rgba(238, 245, 242, 0.99) 100%);
  box-shadow: 0 24px 54px rgba(11, 33, 56, 0.13), inset 0 1px 0 #FFFFFF;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}

.sc-border-glow {
  position: absolute;
  inset: 0;
  border-radius: 26px;
  padding: 1.5px;
  background: linear-gradient(145deg, var(--accent) 0%, rgba(11, 33, 56, 0.1) 48%, var(--accent-soft) 100%);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  opacity: 0.82;
}

.sc-reflection {
  position: absolute;
  inset: 0;
  border-radius: 26px;
  background: radial-gradient(circle at var(--gx) var(--gy), rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0.16) 32%, transparent 62%);
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.25s ease;
}
.sc-slot.is-center .sc-card-tilt:hover .sc-reflection { opacity: 1; }

/* Elevated 3D Clinic Image Frame */
.sc-photo-frame {
  position: relative;
  width: 100%;
  height: 204px;
  border-radius: 18px;
  overflow: hidden;
  border: 1.5px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 16px 32px rgba(11, 33, 56, 0.15), 0 0 0 1px var(--accent-soft);
  background: linear-gradient(110deg, #e5eee9 20%, #f2f7f4 45%, #e5eee9 70%);
  background-size: 200% 100%;
  animation: scShimmer 1.3s linear infinite;
  flex-shrink: 0;
}
.sc-photo-frame.is-loaded {
  background: #E9F0ED;
  animation: none;
}
@keyframes scShimmer {
  from { background-position: 100% 0; }
  to { background-position: -100% 0; }
}

.sc-photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transform: translateZ(0);
  backface-visibility: hidden;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}
.sc-slot.is-center:hover .sc-photo-img {
  transform: scale(1.06);
}

.sc-photo-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(11, 33, 56, 0) 48%, rgba(11, 33, 56, 0.34) 100%);
  pointer-events: none;
}

.sc-photo-bar {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3.5px;
  background: var(--accent);
}

.sc-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  justify-content: space-between;
}

.sc-title {
  margin: 0;
  font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
  font-size: 1.18rem;
  font-weight: 700;
  line-height: 1.22;
  letter-spacing: -0.02em;
  color: #0B2138;
}

.sc-desc {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.5;
  color: #4A5D73;
}

.sc-chips {
  margin-top: 2px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.sc-root .sc-chip {
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 600;
  color: #0B2138;
  background: #F4F7F5;
  border: 1px solid rgba(11, 33, 56, 0.12);
  box-shadow: 0 3px 10px rgba(11, 33, 56, 0.06);
}

/* Controls */
.sc-controls {
  position: relative;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 18px;
}

.sc-arrow {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid rgba(11, 33, 56, 0.16);
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  color: #0B2138;
  display: grid;
  place-items: center;
  cursor: pointer;
  box-shadow: 0 6px 16px rgba(11, 33, 56, 0.08);
  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}
.sc-arrow:hover {
  background: #009E49;
  border-color: #009E49;
  color: #FFFFFF;
  transform: scale(1.06);
}
.sc-arrow:focus-visible,
.sc-dot:focus-visible {
  outline: 2px solid #009E49;
  outline-offset: 3px;
}

.sc-dots {
  display: flex;
  align-items: center;
  gap: 8px;
}
.sc-dot {
  width: 8px;
  height: 8px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: rgba(11, 33, 56, 0.2);
  cursor: pointer;
  transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s ease;
}
.sc-dot.active {
  width: 30px;
}

@media (max-width: 680px) {
  .sc-stage { height: 462px; }
  .sc-slot { width: min(326px, calc(100% - 28px)); height: 446px; }
  .sc-slot.is-side .sc-content { opacity: 0; }
  .sc-photo-frame { height: 168px; }
  .sc-title { font-size: 1.08rem; }
  .sc-desc { font-size: 0.82rem; }
}

@media (prefers-reduced-motion: reduce) {
  .sc-root * { animation: none !important; transition: none !important; }
}
`;
