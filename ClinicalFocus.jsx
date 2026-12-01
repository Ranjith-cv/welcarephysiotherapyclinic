import { useState, useEffect, useRef } from "react";
import orthopedic from "./images/focus/focus-orthopedic.jpg";
import neurological from "./images/focus/focus-neurological.jpg";
import pediatric from "./images/focus/focus-pediatric.jpg";

const FOCUS_AREAS = [
  {
    id: "ortho",
    num: "01",
    variant: "ivory",
    badge: "Musculoskeletal & Surgical",
    title: "Orthopedic Rehabilitation",
    desc: "Focuses on musculoskeletal recovery, including Prolapsed Intervertebral Disc (PIVD), post-surgical knee replacement recovery, and sports fracture rehabilitation.",
    tags: [
      "Prolapsed Intervertebral Disc (PIVD)",
      "Knee replacement recovery",
      "Sports fracture rehab",
      "Joint mobilisation",
    ],
    phases: [
      "Decompress & Stabilize",
      "Progressive Joint Loading",
      "Full Functional Return",
    ],
    accent: "#0F766E",
    accentBright: "#2DD4BF",
    accentSoft: "rgba(15, 118, 110, 0.14)",
    wavePath: "M0 24 Q 45 6, 90 20 T 180 14 T 270 22 T 360 12",
    servicePreset: "Back & Spine Pain",
    image: orthopedic,
    pos: "center 24%",
  },
  {
    id: "neuro",
    num: "02",
    variant: "obsidian",
    badge: "Nerve & Spinal Cord Recovery",
    title: "Neurological Rehabilitation",
    desc: "Provides recovery programs for nerve-related conditions and spinal cord injuries to help patients regain mobility.",
    tags: [
      "Nerve-related conditions",
      "Spinal cord injuries",
      "Neuromuscular retraining",
      "Regaining mobility",
    ],
    phases: [
      "Neural Pathway Activation",
      "Motor Control & Balance",
      "Independent Mobility",
    ],
    accent: "#F3C167",
    accentBright: "#F3C167",
    accentSoft: "rgba(243, 193, 103, 0.2)",
    wavePath: "M0 18 H 65 L 82 5 L 98 30 L 116 14 L 130 18 H 210 L 228 6 L 244 29 L 260 18 H 360",
    servicePreset: "Neurological & Vestibular Care",
    image: neurological,
    pos: "center 18%",
  },
  {
    id: "ages",
    num: "03",
    variant: "coastal",
    badge: "All-Ages Mobility & Growth",
    title: "Pediatric & Geriatric Care",
    desc: "Offers age-specific physical therapy tailored for children's developmental needs and mobility maintenance for older adults.",
    tags: [
      "Children's development",
      "Older adult mobility",
      "Age-specific therapy",
      "Balance & posture support",
    ],
    phases: [
      "Gentle Baseline Check",
      "Age-Tailored Milestones",
      "Lifelong Strength & Balance",
    ],
    accent: "#0284C7",
    accentBright: "#38BDF8",
    accentSoft: "rgba(2, 132, 199, 0.14)",
    wavePath: "M0 17 C 45 4, 90 30, 135 17 C 180 4, 225 30, 270 17 C 315 6, 340 24, 360 17",
    servicePreset: "Paediatric / Geriatric Physiotherapy",
    image: pediatric,
    pos: "center 22%",
  },
];

const HELIX_NODES = Array.from({ length: 8 }, (_, i) => i);

function FocusScene3D({ id }) {
  if (id === "ortho") {
    return (
      <div className="cf-scene-stage" aria-hidden="true">
        <div className="cf1-wrap">
          <div className="cf1-halo" />
          <div className="cf1-spine">
            {[-2, -1, 0, 1, 2].map((offset, idx) => (
              <div
                key={offset}
                className={`cf1-disc ${idx === 2 ? "is-core" : ""}`}
                style={{ "--ox": `${Math.sin(idx * 0.8) * 5}px` }}
              >
                <span className="cf1-face-top" />
                <span className="cf1-face-front" />
              </div>
            ))}
          </div>
          <div className="cf1-ring" />
        </div>
      </div>
    );
  }

  if (id === "neuro") {
    return (
      <div className="cf-scene-stage" aria-hidden="true">
        <div className="cf2-wrap">
          <div className="cf2-axis">
            <div className="cf2-pulse" />
          </div>
          {HELIX_NODES.map((n) => (
            <div
              key={n}
              className="cf2-pair"
              style={{
                top: `${12 + n * 16}px`,
                transform: `rotateY(${n * 45}deg)`,
              }}
            >
              <span className="cf2-link" />
              <span className="cf2-dot is-gold" />
              <span className="cf2-dot is-cyan" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="cf-scene-stage" aria-hidden="true">
      <div className="cf3-wrap">
        <div className="cf3-core" />
        <div className="cf3-ring r-a">
          <span className="cf3-orb orb-sky" />
        </div>
        <div className="cf3-ring r-b">
          <span className="cf3-orb orb-amber" />
        </div>
        <div className="cf3-ring r-c">
          <span className="cf3-orb orb-teal" />
        </div>
      </div>
    </div>
  );
}

const preloadedFocusImages = new Set();

function preloadFocusImages() {
  if (typeof Image === "undefined") return;
  for (const area of FOCUS_AREAS) {
    if (!area.image || preloadedFocusImages.has(area.image)) continue;
    preloadedFocusImages.add(area.image);
    const img = new Image();
    img.decoding = "sync";
    img.src = area.image;
    img.decode?.().catch(() => {});
  }
}

export default function ClinicalFocus({ onSchedule } = {}) {
  const [activeId, setActiveId] = useState("ortho");
  const [mobileIdx, setMobileIdx] = useState(0);
  const [mobilePaused, setMobilePaused] = useState(false);
  const [expandedId, setExpandedId] = useState("neuro");
  const [revealed, setRevealed] = useState(false);
  const [loadedMap, setLoadedMap] = useState({});
  const rootRef = useRef(null);
  const deckRef = useRef(null);
  const touchStartX = useRef(0);

  useEffect(() => {
    preloadFocusImages();
    const imgs = rootRef.current?.querySelectorAll("img.cf-photo");
    if (!imgs) return;
    const ready = {};
    imgs.forEach((img, i) => {
      if (img.complete && img.naturalWidth && FOCUS_AREAS[i]) ready[FOCUS_AREAS[i].id] = true;
    });
    if (Object.keys(ready).length) setLoadedMap((prev) => ({ ...prev, ...ready }));
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || el.getBoundingClientRect().top < (window.innerHeight || 800) + 260) {
      setRevealed(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < (window.innerHeight || 800) + 260) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "260px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handleCardMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const ry = (px - 0.5) * 14; // -7deg to +7deg
    const rx = (0.5 - py) * 14; // -7deg to +7deg
    el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  };

  const handleCardLeave = (e) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "30%");
  };

  const jumpToMobileCard = (id, idx) => {
    setActiveId(id);
    setMobileIdx(idx);
    setExpandedId(id);
  };

  const stepMobile = (dir) => {
    setMobileIdx((prev) => {
      const next = (prev + dir + FOCUS_AREAS.length) % FOCUS_AREAS.length;
      setActiveId(FOCUS_AREAS[next].id);
      return next;
    });
  };

  useEffect(() => {
    const mobileMq = window.matchMedia && window.matchMedia("(max-width: 959px)");
    const reduceMq = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mobileMq || reduceMq?.matches || mobilePaused) return;

    const timer = setInterval(() => {
      if (!mobileMq.matches) return;
      setMobileIdx((prev) => {
        const next = (prev + 1) % FOCUS_AREAS.length;
        setActiveId(FOCUS_AREAS[next].id);
        return next;
      });
    }, 4200);

    return () => clearInterval(timer);
  }, [mobilePaused]);

  return (
    <section
      id="specializations"
      ref={rootRef}
      className={`cf-root ${revealed ? "is-revealed" : ""}`}
      aria-labelledby="cf-heading"
    >
      <style>{CSS}</style>
      <div className="cf-backdrop-glow" aria-hidden="true" />

      <div className="cf-container">
        <header className="cf-header">
          <div className="cf-header-text">
            <span className="cf-eyebrow">TREATMENT SPECIALIZATIONS</span>
            <h2 id="cf-heading" className="cf-heading">
              Clinical focus areas for <em className="cf-serif">lasting recovery</em>
            </h2>
          </div>
          <p className="cf-sub">
            Three specialised clinical pillars combining biomechanics, neural retraining, and age-tailored rehabilitation.
          </p>
        </header>

        {/* Quick-jump pill switcher for mobile & tablet */}
        <div className="cf-mobile-pills" role="tablist" aria-label="Jump to specialization">
          {FOCUS_AREAS.map((area, idx) => (
            <button
              key={area.id}
              type="button"
              role="tab"
              aria-selected={activeId === area.id}
              className={`cf-mobile-pill ${activeId === area.id ? "is-active" : ""}`}
              onClick={() => jumpToMobileCard(area.id, idx)}
            >
              <span>{area.title.split(" ")[0]}</span>
            </button>
          ))}
        </div>

        <div
          className="cf-viewport"
          onMouseEnter={() => setMobilePaused(true)}
          onMouseLeave={() => setMobilePaused(false)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches?.[0]?.clientX || 0;
            setMobilePaused(true);
          }}
          onTouchEnd={(e) => {
            const dx = (e.changedTouches?.[0]?.clientX || 0) - touchStartX.current;
            if (Math.abs(dx) > 42) stepMobile(dx < 0 ? 1 : -1);
            setMobilePaused(false);
          }}
        >
          <div
            ref={deckRef}
            className="cf-grid"
            style={{ "--cf-slide": mobileIdx }}
          >
            {FOCUS_AREAS.map((area, idx) => {
              const isExpanded = expandedId === area.id;
              const isSlideActive = mobileIdx === idx;
              return (
                <div
                  key={area.id}
                  className={`cf-card-slot ${isSlideActive ? "is-slide-active" : ""}`}
                >
                <article
                  className={`cf-card cf-variant-${area.variant} ${isExpanded ? "is-expanded" : ""}`}
                  style={{
                    "--accent": area.accent,
                    "--accent-bright": area.accentBright,
                    "--accent-soft": area.accentSoft,
                  }}
                  onPointerMove={handleCardMove}
                  onPointerLeave={handleCardLeave}
                  onMouseEnter={() => setActiveId(area.id)}
                >
                  <div className="cf-card-glare" aria-hidden="true" />
                  <div className="cf-card-aura" aria-hidden="true" />

                  <div className="cf-card-top">
                    <span className="cf-pillar-badge">{area.badge}</span>
                  </div>

                  <div className={`cf-stage-wrap ${loadedMap[area.id] ? "is-loaded" : ""}`}>
                    <img
                      src={area.image}
                      alt={area.title}
                      className="cf-photo"
                      style={{ objectPosition: area.pos }}
                      loading="eager"
                      decoding="sync"
                      onLoad={() => setLoadedMap((prev) => (prev[area.id] ? prev : { ...prev, [area.id]: true }))}
                    />
                    <div className="cf-photo-scrim" aria-hidden="true" />
                    <div className="cf-floating-badge" aria-hidden="true">
                      <span className="cf-orb-ring" />
                      <span className="cf-orb-core" />
                    </div>
                  </div>

                  <div className="cf-body">
                    <h3 className="cf-title">{area.title}</h3>
                    <p className="cf-desc">{area.desc}</p>

                    <div className="cf-wave-box" aria-hidden="true">
                      <svg className="cf-wave-svg" viewBox="0 0 360 34" preserveAspectRatio="none">
                        <path className="cf-wave-line" d={area.wavePath} />
                      </svg>
                    </div>

                    <div className="cf-tags">
                      {area.tags.map((tag) => (
                        <span key={tag} className="cf-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="cf-pathway-wrap" aria-hidden={!isExpanded}>
                      <div className="cf-pathway-inner">
                        <div className="cf-phases">
                          {area.phases.map((phase, idx) => (
                            <div key={phase} className="cf-phase-row">
                              <span className="cf-phase-step">0{idx + 1}</span>
                              <span>{phase}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="cf-foot">
                      <button
                        type="button"
                        className="cf-pathway-btn"
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedId(isExpanded ? "" : area.id)}
                      >
                        <span>{isExpanded ? "Hide pathway" : "Recovery pathway"}</span>
                        <span className="cf-chevron-wrap" aria-hidden="true">
                          <span className="cf-chevron" />
                        </span>
                      </button>

                      <button
                        type="button"
                        className="cf-cta-btn"
                        onClick={() => onSchedule && onSchedule(area.servicePreset)}
                      >
                        <span>Book assessment</span>
                        <span className="cf-cta-arrow" aria-hidden="true">→</span>
                      </button>
                    </div>
                  </div>
                </article>
              </div>
              );
            })}
          </div>
        </div>

        <div className="cf-mobile-nav" aria-label="Clinical focus slide controls">
          <button
            type="button"
            className="cf-mnav-btn"
            onClick={() => stepMobile(-1)}
            aria-label="Previous focus area"
          >
            ‹
          </button>
          <div className="cf-mnav-dots" role="tablist" aria-label="Focus area slides">
            {FOCUS_AREAS.map((area, idx) => (
              <button
                key={area.id}
                type="button"
                role="tab"
                aria-selected={mobileIdx === idx}
                aria-label={`Show ${area.title}`}
                className={`cf-mnav-dot ${mobileIdx === idx ? "is-active" : ""}`}
                style={mobileIdx === idx ? { background: area.accent } : undefined}
                onClick={() => jumpToMobileCard(area.id, idx)}
              />
            ))}
          </div>
          <button
            type="button"
            className="cf-mnav-btn"
            onClick={() => stepMobile(1)}
            aria-label="Next focus area"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

const CSS = `
.cf-root {
  position: relative;
  background: #F3F2EC;
  color: #0B2138;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  padding: clamp(68px, 8vw, 102px) 0;
  overflow-x: clip;
  scroll-margin-top: 96px;
}
.cf-root * {
  box-sizing: border-box;
}

.cf-backdrop-glow {
  position: absolute;
  top: 8%;
  left: 50%;
  width: min(1040px, 96vw);
  height: 520px;
  transform: translateX(-50%);
  background: radial-gradient(ellipse at center, rgba(45, 212, 191, 0.09) 0%, rgba(243, 193, 103, 0.07) 45%, transparent 74%);
  pointer-events: none;
}

.cf-container {
  position: relative;
  z-index: 1;
  max-width: 1220px;
  margin: 0 auto;
  padding: 0 clamp(16px, 4vw, 36px);
}

/* Header */
.cf-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}
.cf-header-text {
  max-width: 660px;
}
.cf-eyebrow {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #009E49;
  margin-bottom: 12px;
}
.wc .cf-root .cf-heading,
.cf-root .cf-heading {
  margin: 0;
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  font-weight: 800;
  font-size: clamp(2rem, 4vw, 3.05rem);
  line-height: 1.08;
  letter-spacing: -0.03em;
  color: #0B2138;
}
.cf-serif {
  font-family: 'Instrument Serif', Georgia, serif;
  font-style: italic;
  font-weight: 400;
  color: #009E49;
  letter-spacing: 0;
}
.cf-sub {
  margin: 0;
  max-width: 400px;
  font-size: 0.96rem;
  line-height: 1.6;
  color: #4A5A60;
}

/* Mobile pill switcher & nav (visible below 960px) */
.cf-mobile-pills,
.cf-mobile-nav {
  display: none;
}
.cf-viewport {
  overflow: visible;
}

/* 3-Column Laptop Grid / Swipeable Mobile Deck */
.cf-grid {
  margin-top: 34px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
  align-items: stretch;
}
.cf-card-slot {
  perspective: 1100px;
  display: flex;
  opacity: 0;
  transition: opacity 0.42s ease, transform 0.48s cubic-bezier(0.22, 1, 0.36, 1);
}
.cf-card-slot:nth-child(1) {
  transform: perspective(1100px) rotateY(10deg) translate3d(-16px, 16px, 0);
  transition-delay: 0ms;
}
.cf-card-slot:nth-child(2) {
  transform: perspective(1100px) rotateX(10deg) translate3d(0, 20px, 0) scale(0.96);
  transition-delay: 60ms;
}
.cf-card-slot:nth-child(3) {
  transform: perspective(1100px) rotateY(-10deg) translate3d(16px, 16px, 0);
  transition-delay: 120ms;
}
.cf-root.is-revealed .cf-card-slot {
  opacity: 1;
  transform: perspective(1100px) rotateY(0deg) rotateX(0deg) translate3d(0, 0, 0) scale(1);
}

.cf-card {
  position: relative;
  width: 100%;
  border-radius: 30px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  --rx: 0deg;
  --ry: 0deg;
  --mx: 50%;
  --my: 30%;
  transform: rotateX(var(--rx)) rotateY(var(--ry));
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease, border-color 0.3s ease;
}
.cf-card:hover {
  transition: transform 0.08s linear, box-shadow 0.3s ease, border-color 0.3s ease;
}

.cf-card-glare {
  position: absolute;
  inset: 0;
  background: radial-gradient(260px circle at var(--mx) var(--my), rgba(255, 255, 255, 0.22), transparent 64%);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease;
}
.cf-card:hover .cf-card-glare {
  opacity: 1;
}

.cf-card-aura {
  position: absolute;
  top: -46px;
  right: -40px;
  width: 180px;
  height: 180px;
  border-radius: 50%;
  background: var(--accent-bright);
  filter: blur(56px);
  opacity: 0.22;
  pointer-events: none;
}

/* 3 Distinct Off-White Architectural Card Styles (Welcare Green / Navy / Crimson) */
.cf-variant-ivory {
  background: linear-gradient(160deg, #FFFFFF 0%, #EDF8F2 100%);
  color: #0B2138;
  border: 1px solid rgba(0, 158, 73, 0.22);
  box-shadow: 0 18px 40px rgba(11, 33, 56, 0.06);
}
.cf-variant-ivory .cf-desc { color: #4A5D73; }
.cf-variant-ivory .cf-pillar-badge { background: #FFFFFF; border: 1px solid rgba(0, 158, 73, 0.22); color: #00823B; }
.cf-variant-ivory .cf-tag { background: rgba(0, 158, 73, 0.08); border: 1px solid rgba(0, 158, 73, 0.16); color: #0B2138; }
.cf-variant-ivory .cf-stage-wrap { background: radial-gradient(circle at center, rgba(0, 158, 73, 0.14) 0%, rgba(255, 255, 255, 0.65) 72%); border: 1px solid rgba(0, 158, 73, 0.14); }
.cf-variant-ivory .cf-pathway-btn { color: #00823B; border-color: rgba(0, 158, 73, 0.28); }
.cf-variant-ivory .cf-pathway-btn:hover,
.cf-variant-ivory.is-expanded .cf-pathway-btn { background: #E9F7EF; border-color: #009E49; }
.cf-variant-ivory .cf-chevron-wrap { background: rgba(0, 158, 73, 0.12); color: #00823B; }
.cf-variant-ivory .cf-cta-btn { background: linear-gradient(180deg, #00A84E 0%, #008C40 100%); color: #FFFFFF; --cta-shadow: #00662E; --cta-glow: rgba(0, 158, 73, 0.28); }
.cf-variant-ivory .cf-cta-btn:hover { background: linear-gradient(180deg, #00B554 0%, #007E3A 100%); }
.cf-variant-ivory .cf-phase-row { background: rgba(0, 158, 73, 0.08); color: #0B2138; }
.cf-variant-ivory .cf-phase-step { color: #00823B; }

.cf-variant-obsidian {
  background: linear-gradient(160deg, #FFFFFF 0%, #EEF4FC 100%);
  color: #0B2138;
  border: 1px solid rgba(12, 77, 162, 0.24);
  box-shadow: 0 22px 48px rgba(12, 77, 162, 0.1);
}
.cf-variant-obsidian .cf-title { color: #0B2138; }
.cf-variant-obsidian .cf-desc { color: #4A5D73; }
.cf-variant-obsidian .cf-pillar-badge { background: #FFFFFF; border: 1px solid rgba(12, 77, 162, 0.24); color: #0C4DA2; }
.cf-variant-obsidian .cf-tag { background: rgba(12, 77, 162, 0.08); border: 1px solid rgba(12, 77, 162, 0.16); color: #0B2138; }
.cf-variant-obsidian .cf-stage-wrap { background: radial-gradient(circle at center, rgba(12, 77, 162, 0.14) 0%, rgba(255, 255, 255, 0.72) 74%); border: 1px solid rgba(12, 77, 162, 0.16); }
.cf-variant-obsidian .cf-pathway-btn { color: #0C4DA2; border-color: rgba(12, 77, 162, 0.26); }
.cf-variant-obsidian .cf-pathway-btn:hover,
.cf-variant-obsidian.is-expanded .cf-pathway-btn { background: #EAF1FB; border-color: #0C4DA2; }
.cf-variant-obsidian .cf-chevron-wrap { background: rgba(12, 77, 162, 0.12); color: #0C4DA2; }
.cf-variant-obsidian .cf-cta-btn { background: linear-gradient(180deg, #105BB8 0%, #0A428C 100%); color: #FFFFFF; --cta-shadow: #072F64; --cta-glow: rgba(12, 77, 162, 0.28); }
.cf-variant-obsidian .cf-cta-btn:hover { background: linear-gradient(180deg, #1566CC 0%, #093B7D 100%); }
.cf-variant-obsidian .cf-phase-row { background: rgba(12, 77, 162, 0.08); color: #0B2138; }
.cf-variant-obsidian .cf-phase-step { color: #0C4DA2; }

.cf-variant-coastal {
  background: linear-gradient(160deg, #FFFFFF 0%, #FBF2F2 100%);
  color: #0B2138;
  border: 1px solid rgba(217, 35, 35, 0.2);
  box-shadow: 0 18px 40px rgba(217, 35, 35, 0.07);
}
.cf-variant-coastal .cf-desc { color: #4A5D73; }
.cf-variant-coastal .cf-pillar-badge { background: #FFFFFF; border: 1px solid rgba(217, 35, 35, 0.2); color: #B91C1C; }
.cf-variant-coastal .cf-tag { background: rgba(217, 35, 35, 0.07); border: 1px solid rgba(217, 35, 35, 0.15); color: #0B2138; }
.cf-variant-coastal .cf-stage-wrap { background: radial-gradient(circle at center, rgba(217, 35, 35, 0.1) 0%, rgba(255, 255, 255, 0.7) 75%); border: 1px solid rgba(217, 35, 35, 0.14); }
.cf-variant-coastal .cf-pathway-btn { color: #B91C1C; border-color: rgba(217, 35, 35, 0.24); }
.cf-variant-coastal .cf-pathway-btn:hover,
.cf-variant-coastal.is-expanded .cf-pathway-btn { background: #FDECEC; border-color: #D92323; }
.cf-variant-coastal .cf-chevron-wrap { background: rgba(217, 35, 35, 0.11); color: #B91C1C; }
.cf-variant-coastal .cf-cta-btn { background: linear-gradient(180deg, #0E2945 0%, #08182A 100%); color: #FFFFFF; --cta-shadow: #040D17; --cta-glow: rgba(11, 33, 56, 0.24); }
.cf-variant-coastal .cf-cta-btn:hover { background: linear-gradient(180deg, #13365A 0%, #0B2138 100%); }
.cf-variant-coastal .cf-phase-row { background: rgba(217, 35, 35, 0.07); color: #0B2138; }
.cf-variant-coastal .cf-phase-step { color: #B91C1C; }

.cf-card-top {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  margin-bottom: 18px;
}
.cf-pillar-badge {
  padding: 5px 11px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.cf-stage-wrap {
  position: relative;
  z-index: 2;
  height: 196px;
  border-radius: 22px;
  overflow: hidden;
  margin-bottom: 20px;
  box-shadow: 0 16px 32px rgba(11, 33, 56, 0.14);
}
.cf-stage-wrap:not(.is-loaded)::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, #e5eee9 20%, #f3f8f5 45%, #e5eee9 70%);
  background-size: 200% 100%;
  animation: cfShimmer 1.3s linear infinite;
}
@keyframes cfShimmer {
  from { background-position: 100% 0; }
  to { background-position: -100% 0; }
}
.cf-photo {
  position: relative;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transform: translateZ(0);
  backface-visibility: hidden;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}
.cf-card:hover .cf-photo {
  transform: scale(1.06);
}
.cf-photo-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(11, 33, 56, 0) 52%, rgba(11, 33, 56, 0.36) 100%);
  pointer-events: none;
}
.cf-floating-badge {
  position: absolute;
  right: 12px;
  bottom: 12px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.95);
  display: grid;
  place-items: center;
  box-shadow: 0 6px 16px rgba(11, 33, 56, 0.22);
}
.cf-orb-ring {
  position: absolute;
  inset: 4px;
  border-radius: 50%;
  border: 1.5px solid var(--accent);
  animation: cfOrbSpin 5s linear infinite;
}
.cf-orb-core {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
}
@keyframes cfOrbSpin {
  from { transform: rotateX(55deg) rotateZ(0deg); }
  to { transform: rotateX(55deg) rotateZ(360deg); }
}

.cf-body {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.cf-title {
  margin: 0;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 800;
  font-size: 1.36rem;
  line-height: 1.18;
  letter-spacing: -0.02em;
}
.cf-desc {
  margin: 10px 0 0;
  font-size: 0.92rem;
  line-height: 1.56;
}

.cf-wave-box {
  margin-top: 14px;
  height: 28px;
}
.cf-wave-svg {
  width: 100%;
  height: 100%;
  display: block;
}
.cf-wave-line {
  fill: none;
  stroke: var(--accent);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-dasharray: 420;
  stroke-dashoffset: 420;
  animation: cfWaveDraw 2.8s cubic-bezier(0.22, 1, 0.36, 1) infinite alternate;
}
@keyframes cfWaveDraw {
  from { stroke-dashoffset: 240; opacity: 0.55; }
  to { stroke-dashoffset: 0; opacity: 1; }
}

.cf-tags {
  margin-top: 14px;
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}
.cf-tag {
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 600;
}

/* Accordion Recovery Pathway */
.cf-pathway-wrap {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 0.42s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease, margin-top 0.35s ease;
}
.cf-card.is-expanded .cf-pathway-wrap {
  grid-template-rows: 1fr;
  opacity: 1;
  margin-top: 16px;
}
.cf-pathway-inner {
  overflow: hidden;
}
.cf-phases {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.cf-phase-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 600;
}
.cf-phase-step {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 800;
  font-size: 0.74rem;
}

.cf-foot {
  margin-top: auto;
  padding-top: 20px;
  border-top: 1px solid rgba(11, 33, 56, 0.08);
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: stretch;
}
.cf-pathway-btn {
  flex: 1 1 172px;
  min-width: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 10px 16px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.94);
  border: 1.5px solid rgba(11, 33, 56, 0.14);
  box-shadow: 0 3px 0 rgba(11, 33, 56, 0.07), 0 8px 18px rgba(11, 33, 56, 0.05);
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 0.82rem;
  font-weight: 700;
  line-height: 1.15;
  white-space: nowrap;
  text-align: center;
  cursor: pointer;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.2s ease, background 0.2s ease, border-color 0.2s ease;
}
.cf-pathway-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 0 rgba(11, 33, 56, 0.09), 0 12px 22px rgba(11, 33, 56, 0.08);
}
.cf-pathway-btn:active {
  transform: translateY(1px);
  box-shadow: 0 1px 0 rgba(11, 33, 56, 0.08);
}
.cf-chevron-wrap {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.cf-chevron {
  width: 6px;
  height: 6px;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: rotate(45deg) translateY(-1px);
  transition: transform 0.28s ease;
}
.cf-card.is-expanded .cf-chevron {
  transform: rotate(-135deg) translateY(-1px);
}
.cf-cta-btn {
  flex: 1 1 172px;
  min-width: 0;
  border: 0;
  min-height: 44px;
  padding: 10px 16px;
  border-radius: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 0.82rem;
  font-weight: 700;
  line-height: 1.15;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: 0 4px 0 var(--cta-shadow, #06213A), 0 10px 22px var(--cta-glow, rgba(11, 33, 56, 0.22));
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.2s ease, background 0.2s ease;
}
.cf-cta-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 0 var(--cta-shadow, #06213A), 0 14px 28px var(--cta-glow, rgba(11, 33, 56, 0.28));
}
.cf-cta-btn:active {
  transform: translateY(1px);
  box-shadow: 0 2px 0 var(--cta-shadow, #06213A);
}
.cf-cta-arrow {
  display: inline-block;
  transition: transform 0.2s ease;
}
.cf-cta-btn:hover .cf-cta-arrow {
  transform: translateX(3px);
}
.cf-pathway-btn:focus-visible,
.cf-cta-btn:focus-visible,
.cf-mobile-pill:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

/* ================= 3D ANIMATED SCENES ================= */
.cf-scene-stage {
  width: 150px;
  height: 150px;
  perspective: 680px;
  display: grid;
  place-items: center;
  transform-style: preserve-3d;
}

/* Scene 1: 3D Spine Stack & Biomechanics Ring */
.cf1-wrap {
  position: relative;
  width: 132px;
  height: 132px;
  transform-style: preserve-3d;
  display: grid;
  place-items: center;
}
.cf1-halo {
  position: absolute;
  width: 108px;
  height: 108px;
  border-radius: 50%;
  border: 1.5px solid rgba(15, 118, 110, 0.35);
  animation: cf1RingSpin 7s linear infinite;
}
.cf1-ring {
  position: absolute;
  width: 122px;
  height: 122px;
  border-radius: 50%;
  border: 2px dashed rgba(15, 118, 110, 0.45);
  animation: cf1RingCounter 9s linear infinite;
}
.cf1-spine {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  transform-style: preserve-3d;
  animation: cf1SpineRock 5s ease-in-out infinite;
}
.cf1-disc {
  position: relative;
  width: 44px;
  height: 13px;
  transform-style: preserve-3d;
  transform: translateX(var(--ox, 0px));
}
.cf1-face-front {
  position: absolute;
  inset: 0;
  border-radius: 6px;
  background: linear-gradient(90deg, #99F6E4, #0F766E);
  transform: translateZ(5px);
}
.cf1-face-top {
  position: absolute;
  inset: 0;
  border-radius: 6px;
  background: #134E4A;
  transform: translateZ(-5px);
}
.cf1-disc.is-core .cf1-face-front {
  background: linear-gradient(90deg, #FDE68A, #2DD4BF);
  box-shadow: 0 0 18px rgba(45, 212, 191, 0.8);
}
@keyframes cf1SpineRock {
  0%, 100% { transform: rotateX(12deg) rotateY(-28deg); }
  50% { transform: rotateX(12deg) rotateY(28deg); }
}
@keyframes cf1RingSpin {
  from { transform: rotateX(68deg) rotateZ(0deg); }
  to { transform: rotateX(68deg) rotateZ(360deg); }
}
@keyframes cf1RingCounter {
  from { transform: rotateY(65deg) rotateX(18deg) rotateZ(360deg); }
  to { transform: rotateY(65deg) rotateX(18deg) rotateZ(0deg); }
}

/* Scene 2: 3D Neural Helix & Travelling Pulse */
.cf2-wrap {
  position: relative;
  width: 120px;
  height: 136px;
  transform-style: preserve-3d;
  animation: cf2HelixSpin 7s linear infinite;
}
.cf2-axis {
  position: absolute;
  left: 50%;
  top: 8px;
  bottom: 8px;
  width: 3px;
  border-radius: 999px;
  transform: translateX(-50%);
  background: rgba(243, 193, 103, 0.35);
  overflow: hidden;
}
.cf2-pulse {
  position: absolute;
  left: -3px;
  width: 9px;
  height: 24px;
  border-radius: 999px;
  background: #FFFFFF;
  box-shadow: 0 0 16px #F3C167;
  animation: cf2Travel 2.2s linear infinite;
}
.cf2-pair {
  position: absolute;
  left: 50%;
  width: 68px;
  height: 10px;
  margin-left: -34px;
  transform-style: preserve-3d;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.cf2-link {
  position: absolute;
  left: 6px;
  right: 6px;
  height: 1.5px;
  background: linear-gradient(90deg, rgba(243, 193, 103, 0.7), rgba(56, 189, 248, 0.7));
}
.cf2-dot {
  position: relative;
  width: 9px;
  height: 9px;
  border-radius: 50%;
}
.cf2-dot.is-gold { background: #F3C167; box-shadow: 0 0 10px #F3C167; }
.cf2-dot.is-cyan { background: #38BDF8; box-shadow: 0 0 10px #38BDF8; }
@keyframes cf2HelixSpin {
  from { transform: rotateX(10deg) rotateY(0deg); }
  to { transform: rotateX(10deg) rotateY(360deg); }
}
@keyframes cf2Travel {
  from { top: -24px; }
  to { top: 120px; }
}

/* Scene 3: 3D Kinetic Equilibrium Rings */
.cf3-wrap {
  position: relative;
  width: 132px;
  height: 132px;
  transform-style: preserve-3d;
  display: grid;
  place-items: center;
}
.cf3-core {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 32%, #FFFFFF, #0284C7 70%);
  box-shadow: 0 0 24px rgba(2, 132, 199, 0.55);
  animation: cf3Core 3.2s ease-in-out infinite;
}
.cf3-ring {
  position: absolute;
  border-radius: 50%;
  border: 1.5px solid rgba(2, 132, 199, 0.4);
  transform-style: preserve-3d;
}
.cf3-ring.r-a { width: 76px; height: 76px; animation: cf3OrbA 4s linear infinite; }
.cf3-ring.r-b { width: 100px; height: 100px; border-color: rgba(245, 158, 11, 0.45); animation: cf3OrbB 5.6s linear infinite; }
.cf3-ring.r-c { width: 122px; height: 122px; border-style: dashed; animation: cf3OrbC 7.4s linear infinite; }
.cf3-orb {
  position: absolute;
  top: 50%;
  left: -6px;
  border-radius: 50%;
  transform: translateY(-50%);
}
.orb-sky { width: 11px; height: 11px; background: #0284C7; box-shadow: 0 0 12px #38BDF8; }
.orb-amber { width: 14px; height: 14px; left: -7px; background: #F59E0B; box-shadow: 0 0 12px #FBBF24; }
.orb-teal { width: 9px; height: 9px; left: -4px; background: #0F766E; box-shadow: 0 0 10px #2DD4BF; }
@keyframes cf3Core { 50% { transform: scale(1.1); } }
@keyframes cf3OrbA { from { transform: rotateX(62deg) rotateY(15deg) rotateZ(0deg); } to { transform: rotateX(62deg) rotateY(15deg) rotateZ(360deg); } }
@keyframes cf3OrbB { from { transform: rotateX(-52deg) rotateY(30deg) rotateZ(360deg); } to { transform: rotateX(-52deg) rotateY(30deg) rotateZ(0deg); } }
@keyframes cf3OrbC { from { transform: rotateX(34deg) rotateY(-56deg) rotateZ(0deg); } to { transform: rotateX(34deg) rotateY(-56deg) rotateZ(360deg); } }

/* Responsive Tablet & Mobile 3D Auto-Slide Deck (< 960px) */
@media (max-width: 959px) {
  .cf-mobile-pills {
    margin-top: 22px;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .cf-mobile-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 14px;
    border-radius: 999px;
    background: #FFFFFF;
    border: 1px solid rgba(11, 31, 38, 0.12);
    font-family: inherit;
    font-size: 0.82rem;
    font-weight: 700;
    color: #4A5A60;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .cf-mobile-pill.is-active {
    background: #0B2138;
    border-color: #0B2138;
    color: #FFFFFF;
  }
  .cf-viewport {
    overflow: hidden;
    margin-top: 16px;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
    border-radius: 28px;
  }
  .cf-grid {
    margin-top: 0;
    display: flex;
    gap: 0;
    transform: translate3d(calc(var(--cf-slide, 0) * -100%), 0, 0);
    transition: transform 0.68s cubic-bezier(0.22, 1, 0.36, 1);
    align-items: stretch;
  }
  .cf-card-slot {
    flex: 0 0 100%;
    min-width: 100%;
    padding: 4px 0 14px;
  }
  .cf-card-slot .cf-card {
    padding: 20px;
    border-radius: 26px;
    transform: perspective(900px) scale(0.95) rotateY(2deg);
    opacity: 0.55;
    pointer-events: none;
    transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease, box-shadow 0.3s ease;
  }
  .cf-card-slot.is-slide-active .cf-card {
    transform: rotateX(var(--rx)) rotateY(var(--ry)) scale(1);
    opacity: 1;
    pointer-events: auto;
  }
  .cf-stage-wrap {
    height: 184px;
  }
  .cf-mobile-nav {
    margin-top: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
  }
  .cf-mnav-btn {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    border: 1px solid rgba(11, 33, 56, 0.14);
    background: #FFFFFF;
    color: #0B2138;
    font-size: 1.25rem;
    line-height: 1;
    display: grid;
    place-items: center;
    cursor: pointer;
    box-shadow: 0 6px 16px rgba(11, 33, 56, 0.08);
    transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
  }
  .cf-mnav-btn:hover {
    background: #009E49;
    border-color: #009E49;
    color: #FFFFFF;
    transform: scale(1.06);
  }
  .cf-mnav-dots {
    display: flex;
    align-items: center;
    gap: 7px;
  }
  .cf-mnav-dot {
    width: 8px;
    height: 8px;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: rgba(11, 33, 56, 0.2);
    cursor: pointer;
    transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s ease;
  }
  .cf-mnav-dot.is-active {
    width: 26px;
  }
}

@media (max-width: 420px) {
  .cf-foot {
    flex-direction: column;
  }
  .cf-pathway-btn,
  .cf-cta-btn {
    flex: none;
    white-space: normal;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cf-root *,
  .cf-root *::before,
  .cf-root *::after {
    animation: none !important;
    transition: none !important;
  }
  .cf-card-slot {
    opacity: 1 !important;
    transform: none !important;
  }
}
`;
