import { useState, useEffect, useRef } from "react";

const SERVICE_OPTIONS = [
  { value: "Back & Spine Pain", tag: "Spine" },
  { value: "Knee, Hip & Shoulder Pain", tag: "Joints" },
  { value: "Post-Surgical Rehabilitation", tag: "Recovery" },
  { value: "Neurological & Vestibular Care", tag: "Neuro" },
  { value: "Paediatric / Geriatric Physiotherapy", tag: "All Ages" },
  { value: "Hydrotherapy / Manual & Heat Therapy", tag: "Modalities" },
];

const SLOT_OPTIONS = [
  { value: "Morning · 9:30–1:00 PM", tag: "AM" },
  { value: "Afternoon · 1:00–4:00 PM", tag: "PM" },
  { value: "Evening · 4:00–6:00 PM", tag: "EVE" },
];

const DAYS = ["Today", "Tomorrow", "This Week"];

function Dropdown3DTrigger({ label, options, value, open, onToggle, onChange, iconKind }) {
  const current = options.find((o) => o.value === value) || options[0];

  const handleKeyNav = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        onToggle();
        return;
      }
      const idx = options.findIndex((o) => o.value === value);
      const next =
        e.key === "ArrowDown"
          ? (idx + 1) % options.length
          : (idx - 1 + options.length) % options.length;
      onChange(options[next].value);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onToggle();
    }
  };

  return (
    <div className={`vb-dd ${open ? "is-open" : ""}`}>
      <span className="vb-field-label">{label}</span>
      <button
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        className="vb-dd-trigger"
        onClick={onToggle}
        onKeyDown={handleKeyNav}
      >
        <span className="vb-dd-left">
          <span className={`vb-dd-badge is-${iconKind}`} aria-hidden="true">
            {current.tag}
          </span>
          <span className="vb-dd-val">{current.value}</span>
        </span>
        <span className="vb-dd-caret" aria-hidden="true">
          <span className="vb-dd-chevron" />
        </span>
      </button>
    </div>
  );
}

export default function VisitBooking({
  phone = "09633336625",
  phoneTxt = "096333 36625",
  siteUrl = "https://welcarephysiotherapyclinic.com/",
  mapUrl = "https://maps.google.com/maps?q=Welcare+Physiotherapy+clinic+Kunnummal+Rd+Kottacherry+Kanhangad",
  address = "Kunnummal Rd, Kottacherry, Puthiyavalapu, Kanhangad, Keralam 671315",
  form,
  setForm,
  submitted,
  setSubmitted,
  onSubmit,
}) {
  const rootRef = useRef(null);
  const ddRowRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  useEffect(() => {
    const onDocPointer = (e) => {
      if (ddRowRef.current && !ddRowRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("pointerdown", onDocPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDocPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setRevealed(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const [localForm, setLocalForm] = useState({
    name: "",
    phone: "",
    day: "Today",
    service: SERVICE_OPTIONS[0].value,
    slot: SLOT_OPTIONS[0].value,
    notes: "",
  });
  const [localSubmitted, setLocalSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const activeForm = form || localForm;
  const updateForm = setForm || setLocalForm;
  const isSubmitted = typeof submitted === "boolean" ? submitted : localSubmitted;
  const updateSubmitted = setSubmitted || setLocalSubmitted;
  const bookingMessage = [
    "Hello Welcare Physiotherapy Clinic, I would like to request an appointment.",
    `Name: ${activeForm.name?.trim() || ""}`,
    `Phone: ${(activeForm.phone || "").replace(/\D/g, "")}`,
    `Preferred day: ${activeForm.day || ""}`,
    `Preferred time: ${activeForm.slot || ""}`,
    `Service / condition: ${activeForm.service || ""}`,
    activeForm.notes?.trim() ? `Notes: ${activeForm.notes.trim()}` : "",
  ].filter(Boolean).join("\n");
  const whatsappBookingUrl = `https://wa.me/919633336625?text=${encodeURIComponent(bookingMessage)}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    const digits = (activeForm.phone || "").replace(/\D/g, "");
    if (!activeForm.name.trim()) {
      setFormError("Please enter your full name.");
      return;
    }
    if (digits.length !== 10) {
      setFormError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setFormError("");
    if (onSubmit) {
      onSubmit(e);
      return;
    }
    updateSubmitted(true);
  };

  const dayIndex = Math.max(0, DAYS.indexOf(activeForm.day));

  const handleCardMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const ry = (px - 0.5) * 8;
    const rx = (0.5 - py) * 8;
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
    el.style.setProperty("--my", "35%");
  };

  return (
    <section
      id="visit"
      ref={rootRef}
      className={`vb-root ${revealed ? "is-revealed" : ""}`}
      aria-labelledby="vb-heading"
    >
      <style>{CSS}</style>
      <div className="vb-container">
        <div className="vb-grid">
          {/* Left: Dark 3D Sanctuary Location Card */}
          <div className="vb-left-slot">
            <article
              className="vb-visit-card"
              onPointerMove={handleCardMove}
              onPointerLeave={handleCardLeave}
            >
              <div className="vb-visit-glow" aria-hidden="true" />
              <div className="vb-visit-glare" aria-hidden="true" />

              <div className="vb-visit-top">
                <span className="vb-eyebrow-light">CONTACT & LOCATION</span>
                <h2 id="vb-heading" className="vb-visit-heading">
                  Visit <em className="vb-serif">Welcare</em>
                </h2>
                <p className="vb-addr">{address}</p>
                <div className="vb-hours-pill">
                  <span className="vb-live-dot" aria-hidden="true" />
                  <span>Mon–Sat · Closes at 6:00 PM · Sunday closed</span>
                </div>
              </div>

              <div className="vb-actions">
                <a className="vb-btn-call" href={`tel:${phone}`}>
                  <span>Call {phoneTxt}</span>
                </a>
              </div>

              {/* 3D Isometric Beacon Map Card */}
              <a
                className="vb-map3d"
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Open Welcare Physiotherapy Clinic on Google Maps"
              >
                <div className="vb-map-floor" aria-hidden="true">
                  <div className="vb-map-grid" />
                  <div className="vb-map-road r-main" />
                  <div className="vb-map-road r-cross" />
                  <span className="vb-radar r1" />
                  <span className="vb-radar r2" />
                </div>
                <div className="vb-pin3d" aria-hidden="true">
                  <span className="vb-pin-head">
                    <span className="vb-pin-core" />
                  </span>
                  <span className="vb-pin-stem" />
                  <span className="vb-pin-shadow" />
                </div>
                <span className="vb-map-tag">Kunnummal Rd, Kottacherry · Maps ↗</span>
              </a>
            </article>
          </div>

          {/* Right: 3D Tactile Porcelain Booking Console */}
          <div className="vb-booking-card">
            <div className="vb-booking-head">
              <span className="vb-eyebrow-teal">APPOINTMENT BOOKING</span>
              <h3 className="vb-booking-title">Request a physiotherapy session</h3>
            </div>

            {isSubmitted ? (
              <div className="vb-success" role="status">
                <div className="vb-success-badge">✓</div>
                <h4>Request prepared for {activeForm.name}</h4>
                <p>Your appointment details are ready in WhatsApp. Tap below and press Send to share your request with the clinic. The clinic will confirm availability.</p>
                <div className="vb-success-actions">
                  <a className="vb-btn-teal" href={whatsappBookingUrl} target="_blank" rel="noopener noreferrer">
                    Send booking on WhatsApp ↗
                  </a>
                  <a className="vb-btn-teal" href={`tel:${phone}`}>
                    Call {phoneTxt} now
                  </a>
                  <button
                    type="button"
                    className="vb-btn-link"
                    onClick={() => updateSubmitted(false)}
                  >
                    Edit details
                  </button>
                </div>
              </div>
            ) : (
              <form className="vb-form" noValidate onSubmit={handleSubmit}>
                <div className="vb-row">
                  <label className="vb-field">
                    <span className="vb-field-label">Full Name</span>
                    <input
                      type="text"
                      required
                      className="vb-input3d"
                      placeholder="Your name"
                      value={activeForm.name}
                      onChange={(e) => {
                        setFormError("");
                        updateForm({ ...activeForm, name: e.target.value });
                      }}
                    />
                  </label>
                  <label className="vb-field">
                    <span className="vb-field-label">Phone Number</span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]{10}"
                      title="Please enter a 10-digit phone number"
                      required
                      className="vb-input3d"
                      placeholder="10-digit mobile number"
                      value={activeForm.phone}
                      onChange={(e) => {
                        setFormError("");
                        updateForm({
                          ...activeForm,
                          phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                        });
                      }}
                    />
                  </label>
                </div>

                <div className="vb-day-block">
                  <span className="vb-field-label">Preferred Day</span>
                  <div className="vb-day-track" role="radiogroup" aria-label="Preferred Day">
                    <span
                      className="vb-day-slider"
                      aria-hidden="true"
                      style={{ transform: `translateX(${dayIndex * 100}%)` }}
                    />
                    {DAYS.map((d) => {
                      const active = activeForm.day === d;
                      return (
                        <button
                          key={d}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          className={`vb-day-btn ${active ? "is-active" : ""}`}
                          onClick={() => updateForm({ ...activeForm, day: d })}
                        >
                          {d}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div ref={ddRowRef} className="vb-row vb-dd-row">
                  {[
                    {
                      key: "service",
                      label: "Service / Condition",
                      options: SERVICE_OPTIONS,
                      value: activeForm.service,
                      iconKind: "service",
                    },
                    {
                      key: "slot",
                      label: "Preferred Time",
                      options: SLOT_OPTIONS,
                      value: activeForm.slot,
                      iconKind: "time",
                    },
                  ].map((cfg) => {
                    const isMenuOpen = openMenu === cfg.key;
                    return (
                      <div key={cfg.key} className="vb-dd-slot">
                        <div className="vb-dd-trigger-cell">
                          <Dropdown3DTrigger
                            label={cfg.label}
                            options={cfg.options}
                            value={cfg.value}
                            open={isMenuOpen}
                            onToggle={() =>
                              setOpenMenu((prev) => (prev === cfg.key ? null : cfg.key))
                            }
                            onChange={(val) => updateForm({ ...activeForm, [cfg.key]: val })}
                            iconKind={cfg.iconKind}
                          />
                        </div>

                        <div
                          className={`vb-dd-tray-wrap ${isMenuOpen ? "is-open" : ""}`}
                          aria-hidden={!isMenuOpen}
                        >
                          <div className="vb-dd-tray-inner">
                            <div
                              className={`vb-dd-tray ${
                                cfg.key === "slot" ? "is-slots" : "is-services"
                              }`}
                              role="listbox"
                              aria-label={cfg.label}
                            >
                              {cfg.options.map((opt, idx) => {
                                const selected = opt.value === cfg.value;
                                return (
                                  <button
                                    key={opt.value}
                                    type="button"
                                    role="option"
                                    tabIndex={isMenuOpen ? 0 : -1}
                                    aria-selected={selected}
                                    className={`vb-dd-opt ${selected ? "is-selected" : ""}`}
                                    style={{
                                      transitionDelay: isMenuOpen ? `${idx * 28}ms` : "0ms",
                                    }}
                                    onClick={() => {
                                      updateForm({ ...activeForm, [cfg.key]: opt.value });
                                      setOpenMenu(null);
                                    }}
                                  >
                                    <span
                                      className={`vb-dd-opt-tag ${
                                        cfg.key === "slot" ? "is-time" : ""
                                      }`}
                                    >
                                      {opt.tag}
                                    </span>
                                    <span className="vb-dd-opt-text">{opt.value}</span>
                                    <span className="vb-dd-opt-check" aria-hidden="true">
                                      {selected ? "✓" : ""}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {formError && (
                  <p className="vb-error-msg" role="alert">
                    {formError}
                  </p>
                )}

                <label className="vb-field">
                  <span className="vb-field-label">Brief Notes (optional)</span>
                  <textarea
                    rows={3}
                    className="vb-input3d vb-textarea"
                    placeholder="Describe your symptoms or recovery goals..."
                    value={activeForm.notes}
                    onChange={(e) => updateForm({ ...activeForm, notes: e.target.value })}
                  />
                </label>

                <button type="submit" className="vb-submit-3d">
                  <span>Book Appointment</span>
                  <span className="vb-submit-arrow" aria-hidden="true">→</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const CSS = `
.vb-root {
  position: relative;
  background: radial-gradient(840px 420px at 14% 20%, rgba(0, 158, 73, 0.06), transparent 65%), #F3F2EC;
  border-top: 1px solid #E3E5E0;
  padding: clamp(68px, 8vw, 98px) 0;
  color: #0B2138;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  scroll-margin-top: 96px;
}
.vb-root * {
  box-sizing: border-box;
}

.vb-container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 clamp(16px, 4vw, 32px);
}

.vb-grid {
  display: grid;
  grid-template-columns: 0.92fr 1.08fr;
  gap: 26px;
  align-items: stretch;
}

/* Left: Dark Sanctuary Location Card */
.vb-left-slot {
  perspective: 1100px;
  display: flex;
  opacity: 0;
  transform: perspective(1000px) rotateY(14deg) translate3d(-28px, 18px, -30px);
  transition: opacity 0.72s ease, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}
.vb-root.is-revealed .vb-left-slot {
  opacity: 1;
  transform: perspective(1000px) rotateY(0deg) translate3d(0, 0, 0);
}
.vb-visit-card {
  position: relative;
  width: 100%;
  border-radius: 30px;
  padding: clamp(26px, 4vw, 36px);
  background: linear-gradient(155deg, #FFFFFF 0%, #EEF4FA 100%);
  color: #0B2138;
  border: 1px solid rgba(12, 77, 162, 0.2);
  box-shadow: 0 22px 48px rgba(11, 33, 56, 0.08), inset 0 1px 0 #FFFFFF;
  display: flex;
  flex-direction: column;
  gap: 22px;
  overflow: hidden;
  --rx: 0deg;
  --ry: 0deg;
  --mx: 50%;
  --my: 35%;
  transform-style: preserve-3d;
  transform: rotateX(var(--rx)) rotateY(var(--ry));
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}
.vb-visit-card:hover {
  transition: transform 0.08s linear;
}
.vb-visit-glow {
  position: absolute;
  top: -50px;
  right: -50px;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0, 158, 73, 0.14) 0%, rgba(12, 77, 162, 0.1) 50%, transparent 74%);
  filter: blur(30px);
  pointer-events: none;
}
.vb-visit-glare {
  position: absolute;
  inset: 0;
  background: radial-gradient(260px circle at var(--mx) var(--my), rgba(255, 255, 255, 0.65), transparent 64%);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease;
}
.vb-visit-card:hover .vb-visit-glare {
  opacity: 1;
}

.vb-visit-top {
  position: relative;
  z-index: 2;
}
.vb-eyebrow-light {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #009E49;
  margin-bottom: 10px;
}
.wc .vb-root .vb-visit-heading,
.vb-root .vb-visit-heading {
  margin: 0;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 800;
  font-size: clamp(2rem, 3.6vw, 2.75rem);
  line-height: 1.08;
  letter-spacing: -0.03em;
  color: #0B2138;
}
.vb-serif {
  font-family: 'Instrument Serif', Georgia, serif;
  font-style: italic;
  font-weight: 400;
  color: #0C4DA2;
  letter-spacing: 0;
}
.vb-addr {
  margin: 12px 0 0;
  font-size: 0.96rem;
  line-height: 1.6;
  color: #4A5D73;
}
.vb-hours-pill {
  margin-top: 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  border-radius: 999px;
  background: #E8F6EE;
  border: 1px solid rgba(0, 158, 73, 0.26);
  font-size: 0.84rem;
  font-weight: 700;
  color: #007636;
}
.vb-live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #009E49;
  box-shadow: 0 0 10px rgba(0, 158, 73, 0.55);
  animation: vbPulse 2s ease-in-out infinite;
}
@keyframes vbPulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.55; transform: scale(1.25); }
}

.vb-actions {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.vb-btn-call {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px 20px;
  border-radius: 999px;
  background: #009E49;
  color: #FFFFFF;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 700;
  font-size: 0.95rem;
  box-shadow: 0 4px 0 #007636, 0 10px 22px rgba(0, 158, 73, 0.24);
  transition: transform 0.16s ease, box-shadow 0.16s ease, background 0.2s ease;
}
.vb-btn-call:hover {
  background: #00823B;
  transform: translateY(-2px);
  box-shadow: 0 6px 0 #007636, 0 16px 28px rgba(0, 158, 73, 0.3);
}
.vb-btn-call:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 #007636;
}
.vb-btn-ghost {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px 14px;
  border-radius: 999px;
  background: #FFFFFF;
  border: 1px solid rgba(11, 33, 56, 0.16);
  color: #0B2138;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 600;
  font-size: 0.86rem;
  white-space: nowrap;
  transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}
.vb-btn-ghost:hover {
  background: #E8F6EE;
  border-color: #009E49;
  color: #00823B;
  transform: translateY(-1px);
}

/* 3D Isometric Beacon Map Viewport */
.vb-map3d {
  position: relative;
  z-index: 2;
  flex: 1;
  min-height: 186px;
  border-radius: 22px;
  background: linear-gradient(155deg, #F0F6FA 0%, #DFECF4 100%);
  border: 1px solid rgba(12, 77, 162, 0.2);
  overflow: hidden;
  display: grid;
  place-items: center;
  perspective: 700px;
}
.vb-map-floor {
  position: absolute;
  inset: -18px;
  transform: rotateX(56deg) rotateZ(-14deg);
  transform-style: preserve-3d;
}
.vb-map-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(12, 77, 162, 0.12) 1px, transparent 1px),
    linear-gradient(90deg, rgba(12, 77, 162, 0.12) 1px, transparent 1px);
  background-size: 28px 28px;
}
.vb-map-road {
  position: absolute;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 999px;
}
.vb-map-road.r-main {
  left: -10%;
  right: -10%;
  top: 48%;
  height: 16px;
  transform: rotate(-8deg);
}
.vb-map-road.r-cross {
  top: -10%;
  bottom: -10%;
  left: 47%;
  width: 12px;
  transform: rotate(12deg);
}
.vb-radar {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 44px;
  height: 44px;
  margin: -22px 0 0 -22px;
  border-radius: 50%;
  border: 2px solid rgba(0, 158, 73, 0.65);
  animation: vbRadar 3.2s cubic-bezier(0.2, 0.6, 0.4, 1) infinite;
}
.vb-radar.r2 {
  animation-delay: 1.6s;
}
@keyframes vbRadar {
  0% { transform: scale(0.45); opacity: 0.9; }
  100% { transform: scale(3.4); opacity: 0; }
}
.vb-pin3d {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  transform: translateY(-10px);
  animation: vbPinBob 3s ease-in-out infinite;
}
.vb-pin-head {
  width: 34px;
  height: 34px;
  border-radius: 50% 50% 50% 4px;
  background: linear-gradient(135deg, #009E49 0%, #0C4DA2 100%);
  transform: rotate(-45deg);
  display: grid;
  place-items: center;
  box-shadow: 0 10px 22px rgba(0, 158, 73, 0.35);
}
.vb-pin-core {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #FFFFFF;
}
.vb-pin-stem {
  width: 3px;
  height: 10px;
  margin-top: 2px;
  border-radius: 2px;
  background: #D92323;
}
.vb-pin-shadow {
  width: 24px;
  height: 6px;
  margin-top: 4px;
  border-radius: 50%;
  background: rgba(11, 33, 56, 0.25);
  filter: blur(2px);
}
@keyframes vbPinBob {
  0%, 100% { transform: translateY(-10px); }
  50% { transform: translateY(-18px); }
}
.vb-map-tag {
  position: absolute;
  left: 12px;
  bottom: 12px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(11, 33, 56, 0.14);
  color: #0B2138;
  font-size: 0.78rem;
  font-weight: 700;
  backdrop-filter: blur(8px);
}

/* Right: 3D Tactile Porcelain Booking Console */
.vb-booking-card {
  position: relative;
  border-radius: 30px;
  padding: clamp(26px, 4vw, 38px);
  background: linear-gradient(160deg, #FFFFFF 0%, #F7FAF9 100%);
  border: 1px solid #D7E2DF;
  box-shadow: 0 24px 52px rgba(9, 20, 26, 0.08), inset 0 2px 0 rgba(255, 255, 255, 0.9);
  display: flex;
  flex-direction: column;
  opacity: 0;
  transform: perspective(1000px) rotateX(12deg) translate3d(0, 32px, -24px);
  transition: opacity 0.75s ease 0.12s, transform 0.82s cubic-bezier(0.22, 1, 0.36, 1) 0.12s;
}
.vb-root.is-revealed .vb-booking-card {
  opacity: 1;
  transform: perspective(1000px) rotateX(0deg) translate3d(0, 0, 0);
}
.vb-eyebrow-teal {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #009E49;
  margin-bottom: 8px;
}
.vb-booking-title {
  margin: 0;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 800;
  font-size: clamp(1.38rem, 2.4vw, 1.72rem);
  line-height: 1.18;
  letter-spacing: -0.02em;
  color: #0B2138;
}
.vb-booking-sub {
  margin: 8px 0 0;
  font-size: 0.94rem;
  line-height: 1.56;
  color: #4A5A60;
}

.vb-form {
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.vb-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}
.vb-dd-row {
  position: relative;
  z-index: 15;
  row-gap: 0;
}
.vb-dd-slot {
  display: contents;
}
.vb-dd-trigger-cell {
  order: 1;
}
.vb-error-msg {
  margin: -6px 0 0;
  padding: 8px 12px;
  border-radius: 10px;
  background: #FDECEC;
  border: 1px solid rgba(217, 35, 35, 0.25);
  color: #B91C1C;
  font-size: 0.82rem;
  font-weight: 600;
}
.vb-field {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.vb-field-label {
  display: block;
  font-size: 0.78rem;
  font-weight: 700;
  color: #0B1F26;
  letter-spacing: 0.01em;
}

/* Tactile 3D Inputs */
.vb-input3d {
  width: 100%;
  height: 46px;
  padding: 0 15px;
  border-radius: 14px;
  border: 1.5px solid #D9E2DF;
  background: #F4F7F6;
  font-family: inherit;
  font-size: 16px;
  color: #0B1F26;
  box-shadow: inset 0 2px 4px rgba(9, 20, 26, 0.05), 0 1px 0 #FFFFFF;
  transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}
.vb-textarea {
  height: auto;
  min-height: 92px;
  padding: 12px 15px;
  resize: vertical;
}
.vb-input3d:focus {
  outline: none;
  border-color: #0F766E;
  background: #FFFFFF;
  box-shadow: 0 0 0 4px rgba(15, 118, 110, 0.12), 0 8px 18px rgba(9, 20, 26, 0.06);
  transform: translateY(-1px);
}

/* 3D Sliding Day Switcher */
.vb-day-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.vb-day-track {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  padding: 4px;
  border-radius: 16px;
  background: #E8EEEC;
  border: 1px solid #D7E0DD;
  box-shadow: inset 0 2px 5px rgba(9, 20, 26, 0.07);
}
.vb-day-slider {
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 4px;
  width: calc((100% - 8px) / 3);
  border-radius: 12px;
  background: linear-gradient(160deg, #0C4DA2 0%, #009E49 100%);
  box-shadow: 0 4px 12px rgba(0, 158, 73, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.22);
  transition: transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}
.vb-day-btn {
  position: relative;
  z-index: 1;
  height: 38px;
  border: 0;
  background: transparent;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 700;
  font-size: 0.84rem;
  color: #4A5A60;
  cursor: pointer;
  transition: color 0.25s ease;
}
.vb-day-btn.is-active {
  color: #FFFFFF;
}

/* ================= 3D CUSTOM DROPDOWN UI ================= */
.vb-dd {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 7px;
  perspective: 900px;
}
.vb-dd.is-open {
  z-index: 30;
}

.vb-dd-trigger {
  width: 100%;
  min-height: 48px;
  padding: 6px 12px;
  border-radius: 14px;
  border: 1.5px solid #D2DEDB;
  background: linear-gradient(180deg, #FFFFFF 0%, #F1F6F5 100%);
  box-shadow: 0 4px 0 #D4E0DD, 0 8px 18px rgba(9, 20, 26, 0.06);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.2s ease;
}
.vb-dd-trigger:hover {
  border-color: #009E49;
  transform: translateY(-1px);
  box-shadow: 0 5px 0 #BCE3CD, 0 12px 22px rgba(0, 158, 73, 0.12);
}
.vb-dd.is-open .vb-dd-trigger {
  border-color: #009E49;
  transform: translateY(2px);
  box-shadow: 0 2px 0 #009E49, 0 10px 24px rgba(0, 158, 73, 0.14);
}
.vb-dd-trigger:focus-visible,
.vb-day-btn:focus-visible,
.vb-submit-3d:focus-visible {
  outline: 2px solid #009E49;
  outline-offset: 3px;
}

.vb-dd-left {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  flex: 1;
}
.vb-dd-badge {
  flex-shrink: 0;
  padding: 3px 8px;
  border-radius: 8px;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  background: #E8F6EE;
  color: #00823B;
}
.vb-dd-badge.is-time {
  background: #EEF4FC;
  color: #0C4DA2;
}
.vb-dd-val {
  font-size: 0.88rem;
  font-weight: 600;
  color: #0B2138;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.vb-dd-caret {
  width: 28px;
  height: 28px;
  border-radius: 9px;
  background: rgba(0, 158, 73, 0.1);
  display: grid;
  place-items: center;
  flex-shrink: 0;
  transform-style: preserve-3d;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), background 0.2s ease;
}
.vb-dd.is-open .vb-dd-caret {
  background: #009E49;
  transform: rotateX(180deg);
}
.vb-dd-chevron {
  width: 7px;
  height: 7px;
  border-right: 2px solid #009E49;
  border-bottom: 2px solid #009E49;
  transform: rotate(45deg) translateY(-1px);
  transition: border-color 0.2s ease;
}
.vb-dd.is-open .vb-dd-chevron {
  border-color: #FFFFFF;
}

/* 3D Unfolding Inline Responsive Tray */
.vb-dd-tray-wrap {
  order: 2;
  grid-column: 1 / -1;
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  pointer-events: none;
  margin-top: 0;
  transition: grid-template-rows 0.36s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease, margin-top 0.28s ease;
}
.vb-dd-tray-wrap.is-open {
  grid-template-rows: 1fr;
  opacity: 1;
  pointer-events: auto;
  margin-top: 10px;
}
.vb-dd-tray-inner {
  overflow: hidden;
  padding: 0;
}
.vb-dd-tray-wrap.is-open .vb-dd-tray-inner {
  padding: 2px;
}
.vb-dd-tray {
  padding: 10px;
  border-radius: 20px;
  background: linear-gradient(160deg, #F3F7F5 0%, #EAF2EF 100%);
  border: 1.5px solid rgba(0, 158, 73, 0.24);
  box-shadow: inset 0 2px 6px rgba(11, 33, 56, 0.05), 0 14px 28px rgba(11, 33, 56, 0.08);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  transform-origin: top center;
  transform: perspective(900px) rotateX(-14deg);
  transition: transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);
}
.vb-dd-tray.is-slots {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.vb-dd-tray-wrap.is-open .vb-dd-tray {
  transform: perspective(900px) rotateX(0deg);
}

.vb-dd-opt {
  width: 100%;
  border: 1px solid #D9E4E0;
  background: linear-gradient(180deg, #FFFFFF 0%, #F8FBFA 100%);
  padding: 10px 11px;
  border-radius: 13px;
  box-shadow: 0 3px 0 #DCE6E2;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  color: #0B2138;
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease, background 0.18s ease, opacity 0.25s ease;
  opacity: 0;
  transform: translateY(-4px);
}
.vb-dd-tray-wrap.is-open .vb-dd-opt {
  opacity: 1;
  transform: translateY(0);
}
.vb-dd-opt:hover {
  border-color: #009E49;
  transform: translateY(-2px);
  box-shadow: 0 5px 0 #BFE3CE;
}
.vb-dd-opt.is-selected {
  background: linear-gradient(155deg, #E8F6EE 0%, #FFFFFF 100%);
  border-color: #009E49;
  color: #0B2138;
  box-shadow: 0 3px 0 #009E49;
}
.vb-dd-opt-tag {
  flex-shrink: 0;
  font-size: 0.66rem;
  font-weight: 800;
  text-transform: uppercase;
  padding: 2px 7px;
  border-radius: 7px;
  background: #E8F6EE;
  color: #00823B;
}
.vb-dd-opt-tag.is-time {
  background: #EEF4FC;
  color: #0C4DA2;
}
.vb-dd-opt.is-selected .vb-dd-opt-tag {
  background: #009E49;
  color: #FFFFFF;
}
.vb-dd-opt-text {
  flex: 1;
  font-size: 0.82rem;
  font-weight: 600;
  line-height: 1.3;
}
.vb-dd-opt-check {
  font-weight: 800;
  color: #009E49;
  font-size: 0.9rem;
}

/* 3D Submit CTA */
.vb-submit-3d {
  margin-top: 4px;
  width: 100%;
  height: 52px;
  border: 0;
  border-radius: 999px;
  background: linear-gradient(155deg, #009E49 0%, #007E3A 100%);
  color: #FFFFFF;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 700;
  font-size: 0.98rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  box-shadow: 0 5px 0 #005C2A, 0 14px 28px rgba(0, 158, 73, 0.28);
  transition: transform 0.16s ease, box-shadow 0.16s ease, filter 0.2s ease;
}
.vb-submit-3d:hover {
  transform: translateY(-2px);
  box-shadow: 0 7px 0 #005C2A, 0 20px 34px rgba(0, 158, 73, 0.34);
  filter: brightness(1.04);
}
.vb-submit-3d:active {
  transform: translateY(3px);
  box-shadow: 0 2px 0 #005C2A;
}
.vb-submit-arrow {
  transition: transform 0.2s ease;
}
.vb-submit-3d:hover .vb-submit-arrow {
  transform: translateX(4px);
}

/* Success State */
.vb-success {
  margin-top: 22px;
  padding: 24px;
  border-radius: 22px;
  background: #ECF7F5;
  border: 1px solid #BCE0DA;
}
.vb-success-badge {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #0F766E;
  color: #FFFFFF;
  display: grid;
  place-items: center;
  font-weight: 800;
  margin-bottom: 12px;
}
.vb-success h4 {
  margin: 0;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 1.12rem;
  color: #0B1F26;
}
.vb-success p {
  margin: 8px 0 0;
  font-size: 0.92rem;
  line-height: 1.6;
  color: #4A5A60;
}
.vb-success-actions {
  margin-top: 18px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.vb-btn-teal {
  padding: 11px 20px;
  border-radius: 999px;
  background: #0F766E;
  color: #FFFFFF;
  font-weight: 700;
  font-size: 0.88rem;
}
.vb-btn-outline {
  padding: 11px 18px;
  border-radius: 999px;
  background: #FFFFFF;
  border: 1px solid #D1DDD9;
  color: #0B1F26;
  font-weight: 600;
  font-size: 0.88rem;
}
.vb-btn-link {
  border: 0;
  background: transparent;
  color: #0F766E;
  font-weight: 700;
  font-size: 0.88rem;
  cursor: pointer;
}

/* Responsive Tablet & Mobile */
@media (max-width: 959px) {
  .vb-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}

@media (max-width: 639px) {
  .vb-row {
    grid-template-columns: 1fr;
  }
  .vb-dd-row {
    gap: 14px;
  }
  .vb-dd-slot {
    display: flex;
    flex-direction: column;
  }
  .vb-dd-trigger-cell,
  .vb-dd-tray-wrap {
    order: initial;
  }
  .vb-dd-tray,
  .vb-dd-tray.is-slots {
    grid-template-columns: 1fr;
  }
  .vb-visit-card,
  .vb-booking-card {
    border-radius: 24px;
    padding: 22px 18px;
  }
  .vb-root { padding: 52px 0 64px; }
  .vb-grid { gap: 30px; }
  .vb-form { margin-top: 20px; gap: 20px; }
  .vb-row { gap: 16px; }
  .vb-field { gap: 8px; }
}

@media (prefers-reduced-motion: reduce) {
  .vb-root *,
  .vb-root *::before,
  .vb-root *::after {
    animation: none !important;
    transition: none !important;
  }
  .vb-left-slot,
  .vb-booking-card {
    opacity: 1 !important;
    transform: none !important;
  }
}
`;
