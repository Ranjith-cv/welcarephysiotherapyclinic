import CardModel from "./CardModel.jsx";
import { useState, useEffect, useRef } from "react";

const CATEGORIES = [
  {
    id: "pain-care",
    group: "pain",
    theme: "pain",
    name: "Pain care",
    desc: "Targeted relief for joint, muscle, and arthritic pain.",
    items: [
      "Back pain",
      "Knee pain",
      "Shoulder pain",
      "Neck pain",
      "Arthritis care",
      "Sports injuries",
    ],
  },
  {
    id: "rehabilitation",
    group: "pain",
    theme: "rehab",
    name: "Rehabilitation",
    desc: "Structured recovery after surgery, fractures, and spinal injury.",
    items: [
      "Post-surgery",
      "Post-surgical rehabilitation",
      "Spinal injuries",
      "Fracture recovery",
      "Stroke rehabilitation",
      "Joint replacement rehab",
    ],
  },
  {
    id: "neuro-balance",
    group: "neuro",
    theme: "neuro",
    name: "Neuro and balance",
    desc: "Restoring coordination, stability, and daily functional independence.",
    items: [
      "Neurological physiotherapy",
      "Vestibular rehabilitation",
      "Occupational therapy",
    ],
  },
  {
    id: "children-seniors",
    group: "neuro",
    theme: "ages",
    name: "Children and seniors",
    desc: "Gentle, age-appropriate physiotherapy for every stage of life.",
    items: [
      "Paediatric physiotherapy",
      "Geriatric physiotherapy",
    ],
  },
  {
    id: "hands-on-heat",
    group: "hands",
    theme: "hands",
    name: "Hands-on and heat",
    desc: "Manual mobilization, soft-tissue release, and thermal care.",
    items: [
      "Massage",
      "Heat therapy",
      "Chiropractor",
    ],
  },
  {
    id: "water-inpatient",
    group: "hands",
    theme: "water",
    name: "Water and inpatient",
    desc: "Low-impact aquatic conditioning and continuous clinical support.",
    items: [
      "Hydrotherapy training",
      "Inpatient",
      "Physical therapy",
    ],
  },
];

const FILTERS = [
  { id: "all", label: "All" },
  { id: "pain", label: "Pain & Rehab" },
  { id: "neuro", label: "Neuro & Ages" },
  { id: "hands", label: "Hands-on & Water" },
];

function CardIcon3D({ theme }) {
  if (theme === "pain") {
    return (
      <div className="cd-icon3d-box" aria-hidden="true">
        <div className="cd-i3d cd-i3d-pain">
          <span className="cd-ip-ring r-a" />
          <span className="cd-ip-ring r-b" />
          <span className="cd-ip-core" />
        </div>
      </div>
    );
  }
  if (theme === "rehab") {
    return (
      <div className="cd-icon3d-box" aria-hidden="true">
        <div className="cd-i3d cd-i3d-rehab">
          <span className="cd-ir-bar b1" />
          <span className="cd-ir-bar b2" />
          <span className="cd-ir-bar b3" />
          <span className="cd-ir-bar b4" />
        </div>
      </div>
    );
  }
  if (theme === "neuro") {
    return (
      <div className="cd-icon3d-box" aria-hidden="true">
        <div className="cd-i3d cd-i3d-neuro">
          <span className="cd-in-ring r1"><i className="cd-in-sat s1" /></span>
          <span className="cd-in-ring r2"><i className="cd-in-sat s2" /></span>
          <span className="cd-in-core" />
        </div>
      </div>
    );
  }
  if (theme === "ages") {
    return (
      <div className="cd-icon3d-box" aria-hidden="true">
        <div className="cd-i3d cd-i3d-ages">
          <span className="cd-ia-ring" />
          <span className="cd-ia-lg" />
          <span className="cd-ia-sm" />
        </div>
      </div>
    );
  }
  if (theme === "hands") {
    return (
      <div className="cd-icon3d-box" aria-hidden="true">
        <div className="cd-i3d cd-i3d-hands">
          <span className="cd-ih-layer l1" />
          <span className="cd-ih-layer l2" />
          <span className="cd-ih-layer l3" />
        </div>
      </div>
    );
  }
  return (
    <div className="cd-icon3d-box" aria-hidden="true">
      <div className="cd-i3d cd-i3d-water">
        <span className="cd-iw-ring" />
        <span className="cd-iw-drop d-front" />
        <span className="cd-iw-drop d-back" />
      </div>
    </div>
  );
}

function AmbientBg({ theme }) {
  if (theme === "pain") {
    return (
      <div className="cd-anim cd-anim-pain" aria-hidden="true">
        <span className="cd-ripple r1" />
        <span className="cd-ripple r2" />
        <span className="cd-ripple r3" />
      </div>
    );
  }
  if (theme === "hands") {
    return (
      <div className="cd-anim cd-anim-heat" aria-hidden="true">
        <span className="cd-heat-glow" />
      </div>
    );
  }
  if (theme === "water") {
    return (
      <div className="cd-anim cd-anim-water" aria-hidden="true">
        <span className="cd-bubble b1" />
        <span className="cd-bubble b2" />
        <span className="cd-bubble b3" />
        <svg className="cd-wave w1" viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path
            d="M0,28 C150,8 300,48 450,28 C600,8 750,48 900,28 C1050,8 1125,48 1200,28 L1200,60 L0,60 Z"
            fill="currentColor"
          />
        </svg>
        <svg className="cd-wave w2" viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path
            d="M0,32 C150,52 300,12 450,32 C600,52 750,12 900,32 C1050,52 1125,12 1200,32 L1200,60 L0,60 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    );
  }
  return <div className={`cd-anim cd-anim-corner cd-corner-${theme}`} aria-hidden="true" />;
}

export default function ClinicalDirectory() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [renderedFilter, setRenderedFilter] = useState("all");
  const [isExiting, setIsExiting] = useState(false);
  const [gridEpoch, setGridEpoch] = useState(0);
  const [openCards, setOpenCards] = useState({});
  const [displayTotal, setDisplayTotal] = useState(23);
  const [indicatorStyle, setIndicatorStyle] = useState({ top: 4, left: 4, width: 64, height: 36 });

  const tablistRef = useRef(null);
  const tabRefs = useRef({});
  const switchTimerRef = useRef(null);
  const displayTotalRef = useRef(23);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onChange = (e) => {
      reducedMotionRef.current = e.matches;
    };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else mq.addListener(onChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", onChange);
      else mq.removeListener(onChange);
    };
  }, []);

  useEffect(() => {
    const updateIndicator = () => {
      const btn = tabRefs.current[activeFilter];
      if (!btn) return;
      setIndicatorStyle({
        top: btn.offsetTop,
        left: btn.offsetLeft,
        width: btn.offsetWidth,
        height: btn.offsetHeight,
      });
    };
    updateIndicator();

    let ro = null;
    if (typeof ResizeObserver !== "undefined" && tablistRef.current) {
      ro = new ResizeObserver(updateIndicator);
      ro.observe(tablistRef.current);
    } else {
      window.addEventListener("resize", updateIndicator);
    }
    return () => {
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", updateIndicator);
    };
  }, [activeFilter]);

  useEffect(() => {
    const target = CATEGORIES.reduce(
      (sum, c) => (activeFilter === "all" || c.group === activeFilter ? sum + c.items.length : sum),
      0
    );
    const startVal = displayTotalRef.current;
    if (startVal === target) return;

    if (reducedMotionRef.current) {
      displayTotalRef.current = target;
      setDisplayTotal(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();
    const duration = 700;

    const tick = (now) => {
      const t = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(startVal + (target - startVal) * eased);
      if (next !== displayTotalRef.current) {
        displayTotalRef.current = next;
        setDisplayTotal(next);
      }
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        displayTotalRef.current = target;
        setDisplayTotal(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeFilter]);

  useEffect(() => {
    return () => {
      if (switchTimerRef.current) clearTimeout(switchTimerRef.current);
    };
  }, []);

  const visibleCategories = CATEGORIES.filter(
    (c) => renderedFilter === "all" || c.group === renderedFilter
  );

  const handleFilterSelect = (nextId) => {
    if (nextId === activeFilter) return;
    if (switchTimerRef.current) clearTimeout(switchTimerRef.current);

    setActiveFilter(nextId);

    const hasExitingCards =
      nextId !== "all" && visibleCategories.some((c) => c.group !== nextId);

    if (reducedMotionRef.current || !hasExitingCards) {
      setIsExiting(false);
      setRenderedFilter(nextId);
      setGridEpoch((prev) => prev + 1);
      return;
    }

    setIsExiting(true);
    switchTimerRef.current = setTimeout(() => {
      setRenderedFilter(nextId);
      setIsExiting(false);
      setGridEpoch((prev) => prev + 1);
    }, 230);
  };

  const toggleCard = (id) => {
    setOpenCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const matchingForActive = CATEGORIES.filter(
    (c) => activeFilter === "all" || c.group === activeFilter
  );
  const allExpanded =
    matchingForActive.length > 0 && matchingForActive.every((c) => !!openCards[c.id]);

  const handleToggleAll = () => {
    const nextState = !allExpanded;
    setOpenCards((prev) => {
      const updated = { ...prev };
      matchingForActive.forEach((c) => {
        updated[c.id] = nextState;
      });
      return updated;
    });
  };

  const isFilteredLayout = renderedFilter !== "all";

  return (
    <section id="treatments" className="cd-root" aria-labelledby="cd-heading">
      <style>{CSS}</style>
      <div className="cd-container">
        <header className="cd-header">
          <div className="cd-eyebrow">
            <span className="cd-ping-dot" aria-hidden="true" />
            <span>Complete clinical directory</span>
          </div>
          <h2 id="cd-heading" className="cd-heading">
            {activeFilter === "all" ? "All " : ""}
            <span className="cd-count">{displayTotal}</span> modalities
          </h2>
          <p className="cd-sub">
            Explore every physiotherapy treatment we offer. Select any category to view all included modalities.
          </p>
        </header>

        <div className="cd-toolbar">
          <div
            ref={tablistRef}
            className="cd-tabs"
            role="tablist"
            aria-label="Filter clinical modalities"
          >
            <span
              className="cd-tab-indicator"
              aria-hidden="true"
              style={{
                top: `${indicatorStyle.top}px`,
                left: `${indicatorStyle.left}px`,
                width: `${indicatorStyle.width}px`,
                height: `${indicatorStyle.height}px`,
              }}
            />
            {FILTERS.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`cd-tab ${selected ? "is-active" : ""}`}
                  onClick={() => handleFilterSelect(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="cd-expand-all"
            aria-expanded={allExpanded}
            onClick={handleToggleAll}
          >
            {allExpanded ? "Collapse all services" : "Expand all services"}
          </button>
        </div>

        <div
          key={`${renderedFilter}-${gridEpoch}`}
          className={`cd-bento ${isFilteredLayout ? "is-filtered" : ""}`}
        >
          {visibleCategories.map((cat, idx) => {
            const isOpen = !!openCards[cat.id];
            const cardExiting =
              isExiting && activeFilter !== "all" && cat.group !== activeFilter;
            const previewItems = cat.items.slice(0, 3);

            return (
              <article
                key={cat.id}
                className={`cd-card cd-theme-${cat.theme} ${isOpen ? "is-open" : ""} ${
                  cardExiting ? "is-exiting" : ""
                }`}
                style={{ animationDelay: `${idx * 90}ms` }}
              >
                <AmbientBg theme={cat.theme} />

                <div className="cd-card-body">
                  <div className="cd-card-top">
                    <CardModel kind={cat.theme}><CardIcon3D theme={cat.theme} /></CardModel>
                  </div>

                  <h3 className="cd-card-title">{cat.name}</h3>
                  <p className="cd-card-desc">{cat.desc}</p>

                  <div className="cd-preview-wrap" aria-hidden={isOpen}>
                    <div className="cd-preview-inner">
                      <div className="cd-chip-row">
                        {previewItems.map((item) => (
                          <span key={item} className="cd-chip">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="cd-expand-wrap" aria-hidden={!isOpen}>
                    <div className="cd-expand-inner">
                      <div className="cd-chip-row cd-full-chips">
                        {cat.items.map((item, cIdx) => (
                          <span
                            key={`${item}-${isOpen ? "in" : "out"}`}
                            className="cd-chip cd-full-chip"
                            style={{ animationDelay: `${cIdx * 55}ms` }}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="cd-card-foot">
                    <button
                      type="button"
                      className="cd-toggle-btn"
                      aria-expanded={isOpen}
                      onClick={() => toggleCard(cat.id)}
                    >
                      <span>{isOpen ? "Hide treatments" : "View treatments"}</span>
                      <span className="cd-plus-icon" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=Instrument+Sans:wght@400;500;600;700&display=swap');

.cd-root {
  --cd-bg: #FAF9F5;
  --cd-ink: #0B2138;
  --cd-muted: #4A5D73;
  --cd-teal: #009E49;
  --cd-tab-bg: #ECEEE9;
  --cd-tab-border: rgba(11, 33, 56, 0.1);
  --cd-tab-active-text: #ffffff;
  --cd-rehab-bg: linear-gradient(155deg, #ffffff 0%, #f3f7fc 100%);
  --cd-rehab-border: rgba(12, 77, 162, 0.16);
  --cd-rehab-chip-bg: #eaf1fb;
  --cd-neuro-bg: linear-gradient(150deg, #ffffff 0%, #eaf6ef 100%);
  --cd-neuro-ink: #0B2138;
  --cd-neuro-chip-bg: rgba(0, 158, 73, 0.1);
  --cd-ages-bg: linear-gradient(150deg, #ffffff 0%, #fdf5e7 100%);
  --cd-ages-ink: #3c2912;
  --cd-ages-muted: #6e522d;
  --cd-ages-chip-bg: rgba(180, 120, 20, 0.11);
  --cd-hands-bg: linear-gradient(140deg, #fff5f3 0%, #fbe2de 100%);
  --cd-hands-ink: #4a1717;
  --cd-hands-muted: rgba(74, 23, 23, 0.78);
  --cd-hands-chip-bg: rgba(217, 35, 35, 0.1);
  --cd-water-bg: linear-gradient(150deg, #f3fafc 0%, #dceff5 100%);
  --cd-water-ink: #0B2138;
  --cd-water-muted: #3c596b;
  --cd-water-chip-bg: rgba(255, 255, 255, 0.7);
  background: var(--cd-bg);
  color: var(--cd-ink);
  font-family: 'Instrument Sans', system-ui, -apple-system, sans-serif;
  padding: clamp(64px, 8vw, 96px) 0;
  scroll-margin-top: 96px;
}

.cd-root * {
  box-sizing: border-box;
}

.cd-container {
  max-width: 1220px;
  margin: 0 auto;
  padding: 0 clamp(16px, 4vw, 36px);
}

/* Header */
.cd-header {
  max-width: 680px;
}

.cd-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  color: var(--cd-teal);
  margin-bottom: 12px;
}

.cd-ping-dot {
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--cd-teal);
}
.cd-ping-dot::after {
  content: "";
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 1.5px solid var(--cd-teal);
  animation: cdPing 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}
@keyframes cdPing {
  0% { transform: scale(0.75); opacity: 0.85; }
  75%, 100% { transform: scale(2.1); opacity: 0; }
}

.wc .cd-root .cd-heading,
.cd-root .cd-heading {
  margin: 0;
  font-family: 'Bricolage Grotesque', system-ui, sans-serif;
  font-weight: 700;
  font-size: clamp(2rem, 4.2vw, 3.2rem);
  line-height: 1.06;
  letter-spacing: -0.035em;
  color: var(--cd-ink);
}

.cd-count {
  color: var(--cd-teal);
  font-variant-numeric: tabular-nums;
}

.cd-sub {
  margin: 14px 0 0;
  font-size: 1rem;
  line-height: 1.6;
  color: var(--cd-muted);
}

/* Toolbar */
.cd-toolbar {
  margin-top: 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.cd-tabs {
  position: relative;
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  padding: 4px;
  border-radius: 999px;
  background: var(--cd-tab-bg);
  border: 1px solid var(--cd-tab-border);
  max-width: 100%;
}

.cd-tab-indicator {
  position: absolute;
  border-radius: 999px;
  background: var(--cd-ink);
  transition: top 420ms cubic-bezier(.2, .8, .2, 1), left 420ms cubic-bezier(.2, .8, .2, 1), width 420ms cubic-bezier(.2, .8, .2, 1), height 420ms cubic-bezier(.2, .8, .2, 1);
  z-index: 0;
  pointer-events: none;
}

.cd-tab {
  position: relative;
  z-index: 1;
  border: 0;
  background: transparent;
  padding: 9px 16px;
  border-radius: 999px;
  font-family: inherit;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--cd-muted);
  cursor: pointer;
  transition: color 0.3s ease;
  white-space: nowrap;
}
.cd-tab.is-active {
  color: var(--cd-tab-active-text);
}
.cd-tab:focus-visible,
.cd-expand-all:focus-visible,
.cd-toggle-btn:focus-visible {
  outline: 2px solid var(--cd-teal);
  outline-offset: 3px;
}

.cd-expand-all {
  border: 0;
  background: transparent;
  padding: 8px 4px;
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--cd-teal);
  cursor: pointer;
  border-radius: 8px;
  transition: opacity 0.2s ease;
}
.cd-expand-all:hover {
  opacity: 0.78;
  text-decoration: underline;
}

/* Equal-Sized Responsive Grid (3 cols desktop, 2 cols tablet/filtered, 1 col mobile) */
.cd-bento {
  margin-top: 26px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  align-items: stretch;
}
.cd-bento.is-filtered {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

@media (max-width: 1023px) {
  .cd-bento,
  .cd-bento.is-filtered {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 639px) {
  .cd-bento,
  .cd-bento.is-filtered {
    grid-template-columns: 1fr;
  }
  .cd-toolbar {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }
  .cd-tabs {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 4px;
    border-radius: 18px;
    padding: 5px;
  }
  .cd-tab-indicator {
    border-radius: 13px;
  }
  .cd-tab {
    width: 100%;
    padding: 9px 10px;
    font-size: 0.8rem;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .cd-expand-all {
    align-self: flex-start;
  }
}

.cd-card {
  position: relative;
  height: 100%;
  min-height: 364px;
  border-radius: 30px;
  padding: 26px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.28s cubic-bezier(.2, .8, .2, 1), box-shadow 0.28s ease, opacity 0.22s ease;
  animation: cdRiseIn 0.9s cubic-bezier(.2, .8, .2, 1) backwards;
  box-shadow: 0 12px 30px rgba(13, 36, 33, 0.07);
}

@keyframes cdRiseIn {
  from {
    opacity: 0;
    transform: translateY(34px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.cd-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 22px 44px rgba(13, 36, 33, 0.14);
}

.cd-card.is-exiting {
  opacity: 0;
  transform: scale(0.94);
  pointer-events: none;
  transition: opacity 0.22s ease, transform 0.22s ease;
}

@media (max-width: 639px) {
  .cd-card {
    min-height: 0;
    padding: 22px;
    border-radius: 24px;
  }
}

/* Distinct Card Style Themes (Off-White Porcelain Variants Matching Welcare Logo) */
.cd-theme-pain {
  background: linear-gradient(155deg, #ffffff 0%, #e5f5ec 100%);
  color: #0B2138;
  border: 1px solid rgba(0, 158, 73, 0.26);
}
.cd-theme-pain .cd-card-desc { color: #3D564B; }
.cd-theme-pain .cd-badge { background: rgba(0, 158, 73, 0.12); color: #00823B; }
.cd-theme-pain .cd-chip { background: rgba(0, 158, 73, 0.1); color: #0B2138; }
.cd-theme-pain .cd-toggle-btn { color: #00823B; }
.cd-theme-pain .cd-icon3d-box { background: #E7F6EE; border-color: rgba(0, 158, 73, 0.24); }

.cd-theme-rehab {
  background: var(--cd-rehab-bg);
  color: var(--cd-ink);
  border: 1px solid var(--cd-rehab-border);
}
.cd-theme-rehab .cd-card-desc { color: var(--cd-muted); }
.cd-theme-rehab .cd-badge { background: var(--cd-rehab-chip-bg); color: var(--cd-teal); }
.cd-theme-rehab .cd-chip { background: var(--cd-rehab-chip-bg); color: var(--cd-ink); }
.cd-theme-rehab .cd-toggle-btn { color: var(--cd-teal); }
.cd-theme-rehab .cd-icon3d-box { background: rgba(15, 110, 97, 0.08); border-color: rgba(15, 110, 97, 0.22); }

.cd-theme-neuro {
  background: var(--cd-neuro-bg);
  color: var(--cd-neuro-ink);
  border: 1px solid rgba(15, 110, 97, 0.18);
}
.cd-theme-neuro .cd-card-desc { opacity: 0.8; }
.cd-theme-neuro .cd-badge { background: var(--cd-neuro-chip-bg); color: var(--cd-teal); }
.cd-theme-neuro .cd-chip { background: var(--cd-neuro-chip-bg); color: var(--cd-neuro-ink); }
.cd-theme-neuro .cd-toggle-btn { color: var(--cd-teal); }
.cd-theme-neuro .cd-icon3d-box { background: rgba(255, 255, 255, 0.45); border-color: rgba(15, 110, 97, 0.22); }

.cd-theme-ages {
  background: var(--cd-ages-bg);
  color: var(--cd-ages-ink);
  border: 1px solid rgba(154, 102, 42, 0.2);
}
.cd-theme-ages .cd-card-desc { color: var(--cd-ages-muted); }
.cd-theme-ages .cd-badge { background: var(--cd-ages-chip-bg); color: var(--cd-ages-ink); }
.cd-theme-ages .cd-chip { background: var(--cd-ages-chip-bg); color: var(--cd-ages-ink); }
.cd-theme-ages .cd-toggle-btn { color: var(--cd-ages-ink); }
.cd-theme-ages .cd-icon3d-box { background: rgba(255, 255, 255, 0.48); border-color: rgba(154, 102, 42, 0.24); }

.cd-theme-hands {
  background: var(--cd-hands-bg);
  color: var(--cd-hands-ink);
  border: 1px solid rgba(62, 27, 16, 0.16);
}
.cd-theme-hands .cd-card-desc { color: var(--cd-hands-muted); }
.cd-theme-hands .cd-badge { background: var(--cd-hands-chip-bg); color: var(--cd-hands-ink); }
.cd-theme-hands .cd-chip { background: var(--cd-hands-chip-bg); color: var(--cd-hands-ink); }
.cd-theme-hands .cd-toggle-btn { color: var(--cd-hands-ink); }
.cd-theme-hands .cd-icon3d-box { background: rgba(255, 248, 224, 0.36); border-color: rgba(62, 27, 16, 0.2); }

.cd-theme-water {
  background: var(--cd-water-bg);
  color: var(--cd-water-ink);
  border: 1px solid rgba(11, 51, 56, 0.16);
}
.cd-theme-water .cd-card-desc { color: var(--cd-water-muted); }
.cd-theme-water .cd-badge { background: var(--cd-water-chip-bg); color: var(--cd-water-ink); }
.cd-theme-water .cd-chip { background: var(--cd-water-chip-bg); color: var(--cd-water-ink); }
.cd-theme-water .cd-toggle-btn { color: var(--cd-water-ink); }
.cd-theme-water .cd-icon3d-box { background: rgba(255, 255, 255, 0.44); border-color: rgba(11, 51, 56, 0.2); }

/* Card Body */
.cd-card-body {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.cd-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}

.cd-badge {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 11px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.cd-card-title {
  margin: 0;
  font-family: 'Bricolage Grotesque', system-ui, sans-serif;
  font-weight: 700;
  font-size: 1.36rem;
  line-height: 1.18;
  letter-spacing: -0.025em;
}

.cd-card-desc {
  margin: 10px 0 0;
  font-size: 0.93rem;
  line-height: 1.54;
}

/* Preview & Expand Transitions */
.cd-preview-wrap {
  display: grid;
  grid-template-rows: 1fr;
  opacity: 1;
  margin-top: 16px;
  transition: grid-template-rows 400ms cubic-bezier(.2, .8, .2, 1), opacity 280ms ease, margin-top 400ms ease;
}
.cd-card.is-open .cd-preview-wrap {
  grid-template-rows: 0fr;
  opacity: 0;
  margin-top: 0;
}
.cd-preview-inner,
.cd-expand-inner {
  overflow: hidden;
}

.cd-expand-wrap {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 550ms cubic-bezier(.2, .8, .2, 1), opacity 380ms ease;
}
.cd-card.is-open .cd-expand-wrap {
  grid-template-rows: 1fr;
  opacity: 1;
  margin-top: 16px;
}

.cd-chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.cd-chip {
  display: inline-flex;
  align-items: center;
  padding: 5px 11px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  line-height: 1.25;
}

.cd-card.is-open .cd-full-chip {
  animation: cdChipPop 420ms cubic-bezier(.2, .8, .2, 1) backwards;
}
@keyframes cdChipPop {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

.cd-card-foot {
  margin-top: auto;
  padding-top: 20px;
}

.cd-toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 0;
  background: transparent;
  padding: 4px 2px;
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.88rem;
  font-weight: 700;
  cursor: pointer;
}

.cd-plus-icon {
  position: relative;
  width: 14px;
  height: 14px;
  transition: transform 0.35s cubic-bezier(.2, .8, .2, 1);
}
.cd-plus-icon::before,
.cd-plus-icon::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: 11px;
  height: 1.75px;
  border-radius: 2px;
  background: currentColor;
  transform: translate(-50%, -50%);
  transition: opacity 0.25s ease, transform 0.35s ease;
}
.cd-plus-icon::after {
  transform: translate(-50%, -50%) rotate(90deg);
}
.cd-card.is-open .cd-plus-icon {
  transform: rotate(180deg);
}
.cd-card.is-open .cd-plus-icon::after {
  opacity: 0;
  transform: translate(-50%, -50%) rotate(0deg);
}

/* ================= 6 DISTINCT 3D ANIMATED ICONS ================= */
.cd-icon3d-box {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  border: 1px solid transparent;
  display: grid;
  place-items: center;
  perspective: 320px;
  backdrop-filter: blur(8px);
}
.cd-i3d {
  position: relative;
  width: 38px;
  height: 38px;
  transform-style: preserve-3d;
  display: grid;
  place-items: center;
}

/* Icon 1 (Pain care): Rotating dual 3D rings + glowing core */
.cd-ip-core {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #ffffff, #5eead4);
  box-shadow: 0 0 12px rgba(94, 234, 212, 0.85);
}
.cd-ip-ring {
  position: absolute;
  inset: 2px;
  border-radius: 50%;
  border: 2px solid #8ce9d8;
}
.cd-ip-ring.r-a { animation: cdIconSpinX 5s linear infinite; }
.cd-ip-ring.r-b { inset: 5px; border-color: #2dd4bf; animation: cdIconSpinY 4s linear infinite; }

/* Icon 2 (Rehabilitation): 3D turning step bars rising in sequence */
.cd-i3d-rehab {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 4px;
  height: 28px;
  animation: cdIconRockY 4.8s ease-in-out infinite;
}
.cd-ir-bar {
  width: 5px;
  border-radius: 3px;
  background: linear-gradient(180deg, #2dd4bf, #0f6e61);
  transform-origin: bottom center;
  box-shadow: 2px 0 0 rgba(15, 110, 97, 0.25);
  animation: cdStepBar 2.6s ease-in-out infinite;
}
.cd-ir-bar.b1 { height: 10px; animation-delay: 0s; }
.cd-ir-bar.b2 { height: 15px; animation-delay: 0.25s; }
.cd-ir-bar.b3 { height: 21px; animation-delay: 0.5s; }
.cd-ir-bar.b4 { height: 27px; animation-delay: 0.75s; }

/* Icon 3 (Neuro and balance): Dual 3D tilted gyro orbits + nodes */
.cd-in-core {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--cd-teal);
  box-shadow: 0 0 10px rgba(15, 110, 97, 0.55);
}
.cd-in-ring {
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  border: 1.5px dashed rgba(15, 110, 97, 0.55);
  transform-style: preserve-3d;
}
.cd-in-ring.r1 { animation: cdIconOrbA 4.2s linear infinite; }
.cd-in-ring.r2 { inset: 6px; animation: cdIconOrbB 5.4s linear infinite; }
.cd-in-sat {
  position: absolute;
  top: 50%;
  left: -3px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--cd-teal);
  transform: translateY(-50%);
}
.cd-in-sat.s2 { background: #14b8a6; }

/* Icon 4 (Children and seniors): Twin spheres orbiting in 3D */
.cd-i3d-ages {
  animation: cdIconRockY 5.5s ease-in-out infinite;
}
.cd-ia-ring {
  position: absolute;
  inset: 4px;
  border-radius: 50%;
  border: 1.5px solid rgba(154, 102, 42, 0.35);
  transform: rotateX(68deg);
}
.cd-ia-lg {
  position: absolute;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #fde68a, #b45309);
  box-shadow: 0 4px 10px rgba(180, 83, 9, 0.35);
  animation: cdOrbTwinA 3.6s ease-in-out infinite;
}
.cd-ia-sm {
  position: absolute;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #ffffff, #d97706);
  animation: cdOrbTwinB 3.6s ease-in-out infinite;
}

/* Icon 5 (Hands-on and heat): 3-layer 3D spinning thermal prism */
.cd-i3d-hands {
  animation: cdIconSpinPrism 6.5s linear infinite;
}
.cd-ih-layer {
  position: absolute;
  width: 24px;
  height: 24px;
  border-radius: 7px;
  background: linear-gradient(135deg, #fff3c4, #ea580c);
  border: 1px solid rgba(255, 255, 255, 0.6);
}
.cd-ih-layer.l1 { transform: translateZ(-5px) rotate(45deg); opacity: 0.7; }
.cd-ih-layer.l2 { transform: translateZ(0px) rotate(45deg); }
.cd-ih-layer.l3 { transform: translateZ(5px) rotate(45deg); opacity: 0.9; box-shadow: 0 0 12px rgba(255, 237, 213, 0.8); }

/* Icon 6 (Water and inpatient): Spinning 3D aqua droplet diamond + ring */
.cd-i3d-water {
  animation: cdIconSpinDrop 6s linear infinite;
}
.cd-iw-ring {
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  border: 1.5px solid rgba(11, 51, 56, 0.35);
  transform: rotateX(70deg);
}
.cd-iw-drop {
  position: absolute;
  width: 20px;
  height: 20px;
  border-radius: 50% 50% 50% 6px;
  transform: rotate(135deg) translateZ(3px);
  background: linear-gradient(135deg, #ffffff, #0e7490);
  box-shadow: 0 4px 12px rgba(14, 116, 144, 0.45);
}
.cd-iw-drop.d-back {
  transform: rotate(135deg) translateZ(-3px);
  opacity: 0.65;
  background: #083344;
}

@keyframes cdIconSpinX {
  from { transform: rotateX(65deg) rotateY(15deg) rotateZ(0deg); }
  to { transform: rotateX(65deg) rotateY(15deg) rotateZ(360deg); }
}
@keyframes cdIconSpinY {
  from { transform: rotateY(65deg) rotateX(20deg) rotateZ(360deg); }
  to { transform: rotateY(65deg) rotateX(20deg) rotateZ(0deg); }
}
@keyframes cdIconRockY {
  0%, 100% { transform: rotateY(-20deg) rotateX(8deg); }
  50% { transform: rotateY(20deg) rotateX(8deg); }
}
@keyframes cdIconOrbA {
  from { transform: rotateX(62deg) rotateY(18deg) rotateZ(0deg); }
  to { transform: rotateX(62deg) rotateY(18deg) rotateZ(360deg); }
}
@keyframes cdIconOrbB {
  from { transform: rotateX(-52deg) rotateY(32deg) rotateZ(360deg); }
  to { transform: rotateX(-52deg) rotateY(32deg) rotateZ(0deg); }
}
@keyframes cdOrbTwinA {
  0%, 100% { transform: translate3d(-6px, 0, 8px); }
  50% { transform: translate3d(6px, -3px, -6px); }
}
@keyframes cdOrbTwinB {
  0%, 100% { transform: translate3d(8px, -2px, -6px); }
  50% { transform: translate3d(-8px, 3px, 10px); }
}
@keyframes cdIconSpinPrism {
  from { transform: rotateX(18deg) rotateY(0deg); }
  to { transform: rotateX(18deg) rotateY(360deg); }
}
@keyframes cdIconSpinDrop {
  from { transform: rotateX(14deg) rotateY(0deg); }
  to { transform: rotateX(14deg) rotateY(360deg); }
}
@keyframes cdStepBar {
  0%, 15% { transform: scaleY(0.32); opacity: 0.45; }
  45%, 75% { transform: scaleY(1); opacity: 1; }
  100% { transform: scaleY(0.32); opacity: 0.45; }
}

/* ================= SUBTLE BACKGROUND AMBIENCE ================= */
.cd-anim {
  position: absolute;
  pointer-events: none;
  z-index: 1;
}

.cd-anim-pain {
  top: -12px;
  right: -12px;
  width: 150px;
  height: 150px;
}
.cd-ripple {
  position: absolute;
  top: 24px;
  right: 24px;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1.5px solid rgba(140, 233, 216, 0.45);
  animation: cdRipple 4.5s cubic-bezier(.2, .6, .4, 1) infinite;
}
.cd-ripple.r1 { animation-delay: 0s; }
.cd-ripple.r2 { animation-delay: 1.5s; }
.cd-ripple.r3 { animation-delay: 3s; }
@keyframes cdRipple {
  0% { transform: scale(0.5); opacity: 0.65; }
  100% { transform: scale(3.2); opacity: 0; }
}

.cd-anim-heat {
  top: -34px;
  right: -34px;
  width: 145px;
  height: 145px;
}
.cd-heat-glow {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 248, 224, 0.62) 0%, rgba(255, 232, 179, 0.14) 55%, transparent 72%);
  animation: cdHeatBreathe 5.2s ease-in-out infinite;
}
@keyframes cdHeatBreathe {
  0%, 100% { transform: scale(0.88); opacity: 0.45; }
  50% { transform: scale(1.18); opacity: 0.85; }
}

.cd-anim-corner {
  top: -40px;
  right: -40px;
  width: 140px;
  height: 140px;
  border-radius: 50%;
  filter: blur(36px);
  opacity: 0.32;
}
.cd-corner-rehab { background: rgba(15, 110, 97, 0.35); }
.cd-corner-neuro { background: rgba(45, 212, 191, 0.4); }
.cd-corner-ages { background: rgba(217, 119, 6, 0.25); }

.cd-anim-water {
  left: 0;
  right: 0;
  bottom: 0;
  height: 44px;
  overflow: hidden;
  color: rgba(255, 255, 255, 0.32);
}
.cd-wave {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 200%;
  height: 34px;
}
.cd-wave.w1 {
  opacity: 0.6;
  animation: cdWaveLeft 14s linear infinite;
}
.cd-wave.w2 {
  opacity: 0.35;
  color: rgba(15, 110, 97, 0.22);
  animation: cdWaveRight 20s linear infinite;
}
@keyframes cdWaveLeft {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@keyframes cdWaveRight {
  from { transform: translateX(-50%); }
  to { transform: translateX(0); }
}
.cd-bubble {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.7);
}
.cd-bubble.b1 { width: 7px; height: 7px; right: 16%; bottom: 18px; animation: cdBobSlow 3.4s ease-in-out infinite; }
.cd-bubble.b2 { width: 5px; height: 5px; right: 24%; bottom: 24px; animation: cdBobFast 2.5s ease-in-out infinite 0.5s; }
.cd-bubble.b3 { width: 9px; height: 9px; right: 10%; bottom: 20px; animation: cdBobSlow 4.1s ease-in-out infinite 1s; }
@keyframes cdBobSlow {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-7px); }
}
@keyframes cdBobFast {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

@media (prefers-reduced-motion: reduce) {
  .cd-root *,
  .cd-root *::before,
  .cd-root *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;
