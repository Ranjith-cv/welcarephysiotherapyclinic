import { useState, useEffect, useRef } from "react";

const WHATSAPP_NUM = "919633336625";
const PHONE = "09633336625";
const PHONE_TXT = "096333 36625";
const ADDRESS = "Kunnummal Rd, Kottacherry, Puthiyavalapu, Kanhangad, Keralam 671315";
const MAP_URL = "https://maps.google.com/maps?q=Welcare+Physiotherapy+clinic+Kunnummal+Rd+Kottacherry+Kanhangad";

const QUICK_TOPICS = [
  { id: "pain", label: "Back, Knee & Joint Pain", tag: "Pain" },
  { id: "sunday", label: "Sunday Ortho Surgeon", tag: "SUN" },
  { id: "neuro", label: "Stroke & Neuro Rehab", tag: "Neuro" },
  { id: "visit", label: "Hours, Location & Home Visit", tag: "Info" },
];

function buildReply(rawText) {
  const q = (rawText || "").toLowerCase();

  if (q.includes("sunday") || q.includes("deekshith") || q.includes("surgeon") || q.includes("acl") || q.includes("thr")) {
    return {
      text: "Visiting orthopaedic surgeon Dr. Deekshith Shetty K. is available for Sunday orthopaedic consultations — covering joint replacement (TKR, THR), arthroscopic ligament reconstruction (ACL, PCL, meniscus), and shoulder repair.",
      chips: ["Sunday Consults", "TKR & THR", "ACL / PCL / Meniscus", "Shoulder Repair"],
      servicePreset: "Post-Surgical Rehabilitation",
      waText: "Hello Welcare Physiotherapy Clinic, I would like to enquire about Sunday orthopaedic consultation with Dr. Deekshith Shetty K.",
    };
  }

  if (q.includes("stroke") || q.includes("neuro") || q.includes("nerve") || q.includes("spinal cord") || q.includes("glove") || q.includes("robotic")) {
    return {
      text: "Our Neurological Rehabilitation programme supports nerve-related conditions, spinal cord injuries, vestibular balance recovery, and stroke rehabilitation — including modern rehab equipment such as robotic hand gloves.",
      chips: ["Neurological Rehab", "Robotic Hand Glove", "Spinal Cord Injury", "Vestibular Care"],
      servicePreset: "Neurological & Vestibular Care",
      waText: "Hello Welcare Physiotherapy Clinic, I would like details about Neurological / Stroke rehabilitation.",
    };
  }

  if (q.includes("back") || q.includes("neck") || q.includes("knee") || q.includes("pivd") || q.includes("pain") || q.includes("shoulder") || q.includes("heel") || q.includes("elbow") || q.includes("needle") || q.includes("taping")) {
    return {
      text: "We treat chronic and acute back, neck, knee, shoulder, heel, and elbow pain, as well as PIVD, fractures, and post-surgical knee replacement (TKR) using manual therapy, dry needling, therapeutic taping, ultrasound, and guided exercise.",
      chips: ["Back & Spine / PIVD", "Knee / TKR Rehab", "Dry Needling & Taping", "Ultrasound"],
      servicePreset: "Back & Spine Pain",
      waText: "Hello Welcare Physiotherapy Clinic, I need physiotherapy help for pain/joint recovery.",
    };
  }

  if (q.includes("child") || q.includes("pediatric") || q.includes("paediatric") || q.includes("senior") || q.includes("geriatric") || q.includes("older")) {
    return {
      text: "Our Paediatric & Geriatric Care programme provides gentle, age-specific physical therapy tailored for children's developmental needs as well as balance and mobility maintenance for older adults.",
      chips: ["Paediatric Therapy", "Geriatric Mobility", "Balance Support"],
      servicePreset: "Paediatric / Geriatric Physiotherapy",
      waText: "Hello Welcare Physiotherapy Clinic, I want to enquire about Paediatric / Geriatric physiotherapy.",
    };
  }

  if (q.includes("home") || q.includes("hydro") || q.includes("water") || q.includes("massage") || q.includes("heat") || q.includes("23") || q.includes("service")) {
    return {
      text: "Welcare offers 23 clinical modalities — including manual & exercise therapy, electrotherapy, ultrasound, dry needling, therapeutic taping, hydrotherapy training, heat therapy, and home-visit physiotherapy.",
      chips: ["23 Modalities", "Home-Visit Physio", "Hydrotherapy", "Manual & Heat Care"],
      servicePreset: "Hydrotherapy / Manual & Heat Therapy",
      waText: "Hello Welcare Physiotherapy Clinic, I would like information on your treatments / home-visit physiotherapy.",
    };
  }

  if (q.includes("hour") || q.includes("time") || q.includes("open") || q.includes("close") || q.includes("address") || q.includes("where") || q.includes("locat") || q.includes("fee") || q.includes("cost") || q.includes("price") || q.includes("visit")) {
    return {
      text: `We are located at ${ADDRESS}. Today's clinic hours close at 6:00 PM. Call ${PHONE_TXT} or message us on WhatsApp for consultation timings, home-visit slots, and fee details.`,
      chips: ["Closes 6:00 PM Today", "Kunnummal Rd, Kanhangad", "Call 096333 36625"],
      showMap: true,
      servicePreset: "Back & Spine Pain",
      waText: "Hello Welcare Physiotherapy Clinic, could you share appointment availability and consultation details?",
    };
  }

  return {
    text: `I can help guide you to the right care at Welcare Physiotherapy Clinic (Kanhangad). Ask about Back/Knee/PIVD pain, Stroke & Neuro rehab, Dry needling, Paediatric/Geriatric care, Home visits, or Sunday orthopaedic consultations with Dr. Deekshith Shetty K.`,
    chips: ["PIVD & Knee Rehab", "Stroke & Neuro", "Dry Needling", "Sunday Consults"],
    servicePreset: "Back & Spine Pain",
    waText: `Hello Welcare Physiotherapy Clinic, ${rawText ? rawText.slice(0, 120) : "I would like to book a physiotherapy consultation."}`,
  };
}

function MedicalCharacter3D({ mood = "idle", size = "lg" }) {
  return (
    <div className={`wca-char3d is-${size} mood-${mood}`} aria-hidden="true">
      <div className="wca-orbit-ring" />
      <div className="wca-avatar-body">
        {/* 3D Medical Cap & Glowing Cross */}
        <div className="wca-cap">
          <span className="wca-cross">
            <i className="v" />
            <i className="h" />
          </span>
        </div>

        {/* 3D Head & Expressive Glass Visor */}
        <div className="wca-head">
          <div className="wca-visor">
            <span className="wca-eye e-left" />
            <span className="wca-eye e-right" />
            <span className="wca-smile" />
          </div>
          <span className="wca-ear e-l" />
          <span className="wca-ear e-r" />
        </div>

        {/* White Medical Coat Torso + Stethoscope */}
        <div className="wca-torso">
          <span className="wca-collar" />
          <span className="wca-steth-arc" />
          <span className="wca-steth-bell" />
          <span className="wca-hand-wave" />
        </div>
      </div>
    </div>
  );
}

export default function WelcareChatAssistant({ onBookService } = {}) {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "bot",
      text: "Hello! I'm your Welcare Care Guide. Which pain condition, rehabilitation programme, or clinic question can I help you with today?",
      chips: ["5.0 ★ Rated", "23 Modalities", "Sunday Ortho"],
      servicePreset: "Back & Spine Pain",
      waText: "Hello Welcare Physiotherapy Clinic, I would like to book a physiotherapy consultation.",
    },
  ]);

  const rootRef = useRef(null);
  const feedRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    const onPointerDown = (e) => {
      if (open && rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [open]);

  const sendMessage = (text) => {
    const trimmed = (text || "").trim();
    if (!trimmed) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      const reply = buildReply(trimmed);
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          role: "bot",
          ...reply,
        },
      ]);
    }, 420);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const whatsappUrl = (msg) =>
    `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(
      msg || "Hello Welcare Physiotherapy Clinic, I would like to book an appointment."
    )}`;

  return (
    <div ref={rootRef} className="wca-root">
      <style>{CSS}</style>

      {/* Responsive Floating AI Chatbot Panel */}
      <div
        className={`wca-panel ${open ? "is-open" : ""}`}
        role="dialog"
        aria-label="Welcare Physiotherapy AI Care Guide"
        aria-hidden={!open}
      >
        <div className="wca-panel-head">
          <div className="wca-head-left">
            <div className="wca-mini-stage">
              <MedicalCharacter3D mood={typing ? "thinking" : "happy"} size="sm" />
            </div>
            <div>
              <div className="wca-bot-name">Welcare Care Guide</div>
              <div className="wca-bot-status">
                <span className="wca-status-dot" aria-hidden="true" />
                <span>{typing ? "Preparing guidance..." : "Physiotherapy Assistant"}</span>
              </div>
            </div>
          </div>

          <div className="wca-head-actions">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="wca-head-wa"
              title="Chat on WhatsApp"
              aria-label="Open WhatsApp chat"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.04 2a9.9 9.9 0 0 0-8.48 15l-1.08 3.96 4.06-1.06A9.93 9.93 0 1 0 12.04 2Zm5.79 14.08c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-4.99-4.36-5.14-4.56-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38h.58c.18 0 .44-.07.68.52.25.6.84 2.06.92 2.21.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.46.54-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.22.58.35.07.12.07.72-.17 1.4Z" />
              </svg>
            </a>
            <button
              type="button"
              className="wca-close"
              onClick={() => setOpen(false)}
              aria-label="Close chat assistant"
            >
              ×
            </button>
          </div>
        </div>

        {/* Variety Topic Pills Bar */}
        <div className="wca-topic-strip" role="group" aria-label="Quick health topics">
          {QUICK_TOPICS.map((t) => (
            <button
              key={t.id}
              type="button"
              className="wca-topic-pill"
              onClick={() => sendMessage(t.label)}
            >
              <span className="wca-topic-tag">{t.tag}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {/* Messages Feed */}
        <div ref={feedRef} className="wca-feed">
          {messages.map((m) => (
            <div key={m.id} className={`wca-msg is-${m.role}`}>
              <div className="wca-bubble">
                <p>{m.text}</p>

                {m.chips && m.chips.length > 0 && (
                  <div className="wca-msg-chips">
                    {m.chips.map((c) => (
                      <span key={c} className="wca-msg-chip">
                        {c}
                      </span>
                    ))}
                  </div>
                )}

                {m.role === "bot" && (
                  <div className="wca-msg-actions">
                    <button
                      type="button"
                      className="wca-act-book"
                      onClick={() => {
                        setOpen(false);
                        if (onBookService) {
                          onBookService(m.servicePreset || "Back & Spine Pain");
                        } else {
                          document.getElementById("visit")?.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                    >
                      Book Session ↓
                    </button>
                    <a
                      href={whatsappUrl(m.waText)}
                      target="_blank"
                      rel="noreferrer"
                      className="wca-act-wa"
                    >
                      WhatsApp ↗
                    </a>
                    {m.showMap && (
                      <a href={MAP_URL} target="_blank" rel="noreferrer" className="wca-act-map">
                        Maps ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}

          {typing && (
            <div className="wca-msg is-bot">
              <div className="wca-bubble is-typing">
                <span className="wca-dots" aria-label="Typing">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Composer */}
        <form className="wca-composer" onSubmit={handleSubmit}>
          <input
            type="text"
            className="wca-input"
            placeholder="Ask about pain, stroke, timings..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Message Welcare Care Guide"
          />
          <button type="submit" className="wca-send" aria-label="Send message">
            →
          </button>
        </form>

        <div className="wca-panel-foot">
          <span>Or call directly:</span>
          <a href={`tel:${PHONE}`}>{PHONE_TXT}</a>
        </div>
      </div>

      {/* Bottom-Right Floating Dock: 3D Medical AI Character Chatbot (Top) + WhatsApp Icon (Bottom) */}
      <div className="wca-dock">
        <button
          type="button"
          className={`wca-bot-fab ${open ? "is-open" : ""}`}
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close Welcare Care Guide" : "Open Welcare AI Care Guide"}
        >
          <span className="wca-bot-halo" aria-hidden="true" />
          <MedicalCharacter3D mood={open ? "happy" : "idle"} size="lg" />
          <span className="wca-ai-badge">AI</span>
          <span className="wca-tooltip">Care Guide</span>
        </button>

        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noreferrer"
          className="wca-wa-fab"
          aria-label="Chat with Welcare Physiotherapy on WhatsApp"
        >
          <span className="wca-wa-pulse" aria-hidden="true" />
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2a9.9 9.9 0 0 0-8.48 15l-1.08 3.96 4.06-1.06A9.93 9.93 0 1 0 12.04 2Zm5.79 14.08c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-4.99-4.36-5.14-4.56-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38h.58c.18 0 .44-.07.68.52.25.6.84 2.06.92 2.21.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.46.54-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.22.58.35.07.12.07.72-.17 1.4Z" />
          </svg>
          <span className="wca-tooltip">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}

const CSS = `
.wca-root {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
}
.wca-root * {
  box-sizing: border-box;
}

/* Floating Bottom-Right Dock */
.wca-dock {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 80;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.wca-wa-fab {
  position: relative;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(145deg, #25D366 0%, #128C7E 100%);
  color: #FFFFFF;
  display: grid;
  place-items: center;
  box-shadow: 0 10px 24px rgba(18, 140, 126, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.4);
  border: 2px solid #FFFFFF;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease;
}
.wca-wa-fab:hover {
  transform: translateY(-3px) scale(1.06);
  box-shadow: 0 16px 32px rgba(37, 211, 102, 0.42);
}
.wca-wa-pulse {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 2px solid rgba(37, 211, 102, 0.65);
  animation: wcaWaRing 2.6s cubic-bezier(0.2, 0.6, 0.4, 1) infinite;
}
@keyframes wcaWaRing {
  0% { transform: scale(0.9); opacity: 0.85; }
  100% { transform: scale(1.45); opacity: 0; }
}

.wca-bot-fab {
  position: relative;
  width: 68px;
  height: 68px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.95);
  background: radial-gradient(circle at 30% 25%, #FFFFFF 0%, #E7F6EE 65%, #D5EBDF 100%);
  box-shadow: 0 16px 38px rgba(11, 33, 56, 0.24), 0 0 0 1px rgba(0, 158, 73, 0.24);
  display: grid;
  place-items: center;
  cursor: pointer;
  padding: 0;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease;
}
.wca-bot-fab:hover {
  transform: translateY(-4px) scale(1.05);
  box-shadow: 0 22px 46px rgba(0, 158, 73, 0.32), 0 0 0 2px #009E49;
}
.wca-bot-fab.is-open {
  transform: scale(0.95);
  box-shadow: 0 12px 26px rgba(12, 77, 162, 0.28), 0 0 0 2px #0C4DA2;
}
.wca-bot-halo {
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  border: 1.5px dashed rgba(0, 158, 73, 0.45);
  animation: wcaSpinSlow 14s linear infinite;
  pointer-events: none;
}
@keyframes wcaSpinSlow {
  to { transform: rotate(360deg); }
}

.wca-ai-badge {
  position: absolute;
  top: -3px;
  right: -3px;
  padding: 2px 6px;
  border-radius: 999px;
  background: linear-gradient(135deg, #0C4DA2 0%, #009E49 100%);
  color: #FFFFFF;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 0.62rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  border: 1.5px solid #FFFFFF;
  box-shadow: 0 4px 10px rgba(11, 33, 56, 0.24);
}

.wca-tooltip {
  position: absolute;
  right: calc(100% + 10px);
  top: 50%;
  transform: translateY(-50%) translateX(6px);
  padding: 6px 12px;
  border-radius: 999px;
  background: #0B2138;
  color: #FFFFFF;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 0.74rem;
  font-weight: 700;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  box-shadow: 0 8px 20px rgba(11, 33, 56, 0.22);
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.wca-wa-fab:hover .wca-tooltip,
.wca-bot-fab:hover .wca-tooltip {
  opacity: 1;
  transform: translateY(-50%) translateX(0);
}

.wca-bot-fab:focus-visible,
.wca-wa-fab:focus-visible,
.wca-close:focus-visible,
.wca-topic-pill:focus-visible,
.wca-send:focus-visible,
.wca-act-book:focus-visible,
.wca-act-wa:focus-visible {
  outline: 2.5px solid #009E49;
  outline-offset: 3px;
}

/* ================= CSS 3D MEDICAL AI CHARACTER ================= */
.wca-char3d {
  position: relative;
  width: 54px;
  height: 54px;
  perspective: 360px;
  display: grid;
  place-items: center;
  transform-style: preserve-3d;
}
.wca-char3d.is-sm {
  transform: scale(0.84);
}
.wca-orbit-ring {
  position: absolute;
  bottom: 2px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1.5px solid rgba(0, 158, 73, 0.45);
  box-shadow: 0 0 10px rgba(0, 158, 73, 0.22);
  transform: rotateX(74deg);
  animation: wcaOrbit 6s linear infinite;
}
@keyframes wcaOrbit {
  from { transform: rotateX(74deg) rotateZ(0deg); }
  to { transform: rotateX(74deg) rotateZ(360deg); }
}

.wca-avatar-body {
  position: relative;
  width: 40px;
  height: 48px;
  transform-style: preserve-3d;
  animation: wcaFloat3D 4.2s ease-in-out infinite;
}
@keyframes wcaFloat3D {
  0%, 100% { transform: translateY(0px) rotateY(-10deg) rotateX(4deg); }
  50% { transform: translateY(-4px) rotateY(12deg) rotateX(-3deg); }
}

.wca-cap {
  position: relative;
  margin: 0 auto;
  width: 24px;
  height: 11px;
  border-radius: 8px 8px 3px 3px;
  background: linear-gradient(180deg, #FFFFFF 0%, #E6EEF8 100%);
  border: 1px solid rgba(12, 77, 162, 0.28);
  display: grid;
  place-items: center;
  transform: translateZ(10px);
  box-shadow: 0 2px 6px rgba(11, 33, 56, 0.14);
}
.wca-cross {
  position: relative;
  width: 8px;
  height: 8px;
}
.wca-cross i {
  position: absolute;
  background: #D92323;
  border-radius: 1px;
}
.wca-cross i.v { left: 3px; top: 1px; width: 2px; height: 6px; }
.wca-cross i.h { left: 1px; top: 3px; width: 6px; height: 2px; }

.wca-head {
  position: relative;
  margin: -2px auto 0;
  width: 32px;
  height: 22px;
  border-radius: 11px;
  background: linear-gradient(155deg, #FFFFFF 0%, #D9E8E4 100%);
  border: 1px solid rgba(11, 33, 56, 0.18);
  transform-style: preserve-3d;
  transform: translateZ(8px);
  display: grid;
  place-items: center;
  box-shadow: 0 5px 12px rgba(11, 33, 56, 0.16);
}
.wca-ear {
  position: absolute;
  top: 7px;
  width: 5px;
  height: 9px;
  border-radius: 4px;
  background: #009E49;
}
.wca-ear.e-l { left: -4px; }
.wca-ear.e-r { right: -4px; }

.wca-visor {
  position: relative;
  width: 24px;
  height: 13px;
  border-radius: 7px;
  background: #0B2138;
  transform: translateZ(4px);
  overflow: hidden;
}
.wca-eye {
  position: absolute;
  top: 4px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #4ADE80;
  box-shadow: 0 0 6px #4ADE80;
  animation: wcaBlink 4.2s ease-in-out infinite;
}
.wca-eye.e-left { left: 5px; }
.wca-eye.e-right { right: 5px; }
@keyframes wcaBlink {
  0%, 46%, 52%, 100% { transform: scaleY(1); }
  49% { transform: scaleY(0.12); }
}

.mood-thinking .wca-eye {
  background: #60A5FA;
  box-shadow: 0 0 8px #60A5FA;
  animation: wcaThinkScan 0.7s ease-in-out infinite alternate;
}
@keyframes wcaThinkScan {
  from { transform: translateX(-2px); }
  to { transform: translateX(2px); }
}

.wca-smile {
  position: absolute;
  left: 50%;
  bottom: 2.5px;
  width: 7px;
  height: 3px;
  margin-left: -3.5px;
  border-bottom: 1.5px solid #4ADE80;
  border-radius: 0 0 6px 6px;
}

.wca-torso {
  position: relative;
  margin: 1px auto 0;
  width: 28px;
  height: 15px;
  border-radius: 9px 9px 7px 7px;
  background: linear-gradient(180deg, #FFFFFF 0%, #E7EEF5 100%);
  border: 1px solid rgba(11, 33, 56, 0.16);
  transform: translateZ(6px);
  box-shadow: 0 5px 10px rgba(11, 33, 56, 0.14);
}
.wca-collar {
  position: absolute;
  top: 0;
  left: 50%;
  width: 8px;
  height: 6px;
  margin-left: -4px;
  background: #0C4DA2;
  clip-path: polygon(0 0, 100% 0, 50% 100%);
}
.wca-steth-arc {
  position: absolute;
  top: 1px;
  left: 50%;
  width: 18px;
  height: 10px;
  margin-left: -9px;
  border: 1.5px solid #009E49;
  border-top: 0;
  border-radius: 0 0 12px 12px;
}
.wca-steth-bell {
  position: absolute;
  bottom: 1px;
  left: 50%;
  width: 5px;
  height: 5px;
  margin-left: -2.5px;
  border-radius: 50%;
  background: #009E49;
  border: 1px solid #FFFFFF;
}
.wca-hand-wave {
  position: absolute;
  right: -6px;
  top: 1px;
  width: 7px;
  height: 10px;
  border-radius: 5px;
  background: #FFFFFF;
  border: 1px solid rgba(11, 33, 56, 0.18);
  transform-origin: bottom center;
  animation: wcaWave 2.4s ease-in-out infinite;
}
@keyframes wcaWave {
  0%, 100% { transform: rotate(12deg); }
  25% { transform: rotate(36deg); }
  50% { transform: rotate(6deg); }
  75% { transform: rotate(32deg); }
}

/* ================= CHATBOT PANEL ================= */
.wca-panel {
  position: fixed;
  right: 20px;
  bottom: 158px;
  z-index: 82;
  width: min(392px, calc(100% - 32px));
  max-height: min(540px, calc(100vh - 252px));
  max-height: min(540px, calc(100dvh - 252px));
  border-radius: 26px;
  background: #FAF9F5;
  border: 1px solid rgba(11, 33, 56, 0.14);
  box-shadow: 0 28px 64px rgba(11, 33, 56, 0.22), 0 0 0 1px rgba(255, 255, 255, 0.9) inset;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transform-origin: bottom right;
  transform: perspective(1000px) rotateX(10deg) translateY(18px) scale(0.92);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease, visibility 0.24s ease;
}
.wca-panel.is-open {
  transform: perspective(1000px) rotateX(0deg) translateY(0) scale(1);
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}

.wca-panel-head {
  flex-shrink: 0;
  padding: 14px 16px;
  background: linear-gradient(135deg, #FFFFFF 0%, #EDF7F1 100%);
  border-bottom: 1px solid #E2E7E3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.wca-head-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1;
}
.wca-mini-stage {
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: #FFFFFF;
  border: 1px solid rgba(0, 158, 73, 0.22);
  display: grid;
  place-items: center;
}
.wca-bot-name {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 800;
  font-size: 0.96rem;
  color: #0B2138;
}
.wca-bot-status {
  margin-top: 2px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #00823B;
}
.wca-status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #009E49;
}

.wca-head-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.wca-head-wa {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #E8F8EE;
  color: #128C7E;
  display: grid;
  place-items: center;
  transition: background 0.2s ease, transform 0.2s ease;
}
.wca-head-wa:hover {
  background: #25D366;
  color: #FFFFFF;
  transform: scale(1.06);
}
.wca-close {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid rgba(11, 33, 56, 0.14);
  background: #FFFFFF;
  color: #0B2138;
  font-size: 1.25rem;
  line-height: 1;
  display: grid;
  place-items: center;
  cursor: pointer;
}
.wca-close:hover {
  background: #F1F5F9;
}

/* Topic Bar */
.wca-topic-strip {
  flex-shrink: 0;
  padding: 9px 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  background: #F3F2EC;
  border-bottom: 1px solid #E4E6E0;
}
.wca-topic-pill {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 9px;
  border-radius: 999px;
  background: #FFFFFF;
  border: 1px solid rgba(11, 33, 56, 0.12);
  font-family: inherit;
  font-size: 0.72rem;
  font-weight: 600;
  color: #0B2138;
  cursor: pointer;
  transition: border-color 0.2s ease, transform 0.2s ease, background 0.2s ease;
}
.wca-topic-pill:hover {
  border-color: #009E49;
  background: #EDF8F2;
  transform: translateY(-1px);
}
.wca-topic-tag {
  padding: 2px 6px;
  border-radius: 6px;
  background: #E8F6EE;
  color: #00823B;
  font-size: 0.65rem;
  font-weight: 800;
}

/* Chat Feed */
.wca-feed {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.wca-msg {
  display: flex;
}
.wca-msg.is-user {
  justify-content: flex-end;
}
.wca-msg.is-bot {
  justify-content: flex-start;
}

.wca-bubble {
  max-width: 88%;
  border-radius: 18px;
  padding: 12px 14px;
  font-size: 0.86rem;
  line-height: 1.52;
}
.wca-msg.is-user .wca-bubble {
  background: linear-gradient(155deg, #0C4DA2 0%, #093C80 100%);
  color: #FFFFFF;
  border-bottom-right-radius: 6px;
}
.wca-msg.is-bot .wca-bubble {
  background: #FFFFFF;
  color: #0B2138;
  border: 1px solid #DFE5E2;
  border-bottom-left-radius: 6px;
  box-shadow: 0 6px 18px rgba(11, 33, 56, 0.05);
}
.wca-bubble p {
  margin: 0;
}

.wca-msg-chips {
  margin-top: 9px;
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.wca-msg-chip {
  padding: 3px 8px;
  border-radius: 999px;
  background: #EEF6F1;
  color: #00823B;
  font-size: 0.7rem;
  font-weight: 700;
}

.wca-msg-actions {
  margin-top: 10px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.wca-act-book,
.wca-act-wa,
.wca-act-map {
  padding: 6px 11px;
  border-radius: 999px;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: none;
  border: 0;
}
.wca-act-book {
  background: #009E49;
  color: #FFFFFF;
}
.wca-act-book:hover {
  background: #00823B;
}
.wca-act-wa {
  background: #E8F8EE;
  color: #128C7E;
  border: 1px solid rgba(37, 211, 102, 0.35);
}
.wca-act-wa:hover {
  background: #25D366;
  color: #FFFFFF;
}
.wca-act-map {
  background: #EEF4FC;
  color: #0C4DA2;
}

.wca-dots {
  display: inline-flex;
  gap: 4px;
  align-items: center;
  height: 14px;
}
.wca-dots i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #009E49;
  animation: wcaTypingDot 1s ease-in-out infinite;
}
.wca-dots i:nth-child(2) { animation-delay: 0.16s; }
.wca-dots i:nth-child(3) { animation-delay: 0.32s; }
@keyframes wcaTypingDot {
  0%, 100% { opacity: 0.35; transform: translateY(0); }
  50% { opacity: 1; transform: translateY(-4px); }
}

/* Composer */
.wca-composer {
  flex-shrink: 0;
  padding: 10px 12px;
  background: #FFFFFF;
  border-top: 1px solid #E2E7E3;
  display: flex;
  align-items: center;
  gap: 8px;
}
.wca-input {
  flex: 1 1 0;
  min-width: 0;
  width: 100%;
  height: 40px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid #D5DEDB;
  background: #F6F8F7;
  font-family: inherit;
  font-size: 0.88rem;
  color: #0B2138;
}
.wca-input:focus {
  outline: none;
  border-color: #009E49;
  background: #FFFFFF;
}
.wca-send {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 0;
  background: #009E49;
  color: #FFFFFF;
  font-weight: 800;
  font-size: 1.05rem;
  display: grid;
  place-items: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.2s ease, transform 0.2s ease;
}
.wca-send:hover {
  background: #00823B;
  transform: scale(1.06);
}

.wca-panel-foot {
  padding: 8px 14px 10px;
  background: #F3F2EC;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 0.74rem;
  color: #4A5D73;
}
.wca-panel-foot a {
  font-weight: 700;
  color: #009E49;
  text-decoration: none;
}

/* Tablet Responsive */
@media (max-width: 900px) and (min-width: 601px) {
  .wca-dock {
    right: 16px;
    bottom: 16px;
  }
  .wca-panel {
    right: 16px;
    bottom: 150px;
    width: min(380px, calc(100% - 32px));
    max-height: min(520px, calc(100vh - 236px));
    max-height: min(520px, calc(100dvh - 236px));
  }
}

/* Mobile Responsive */
@media (max-width: 600px) {
  .wca-dock {
    right: max(12px, env(safe-area-inset-right));
    bottom: max(12px, env(safe-area-inset-bottom));
    gap: 10px;
  }
  .wca-wa-fab {
    width: 44px;
    height: 44px;
  }
  .wca-bot-fab {
    width: 58px;
    height: 58px;
  }
  .wca-bot-fab .wca-char3d {
    transform: scale(0.88);
  }
  .wca-panel {
    left: 10px;
    right: 10px;
    bottom: calc(132px + env(safe-area-inset-bottom, 0px));
    width: auto;
    max-height: min(65vh, calc(100vh - 208px));
    max-height: min(65dvh, calc(100dvh - 208px));
    border-radius: 22px;
  }
  .wca-panel-head {
    padding: 11px 12px;
    gap: 8px;
  }
  .wca-mini-stage {
    width: 40px;
    height: 40px;
    border-radius: 12px;
    flex-shrink: 0;
  }
  .wca-bot-name {
    font-size: 0.9rem;
  }
  .wca-head-wa,
  .wca-close {
    width: 38px;
    height: 38px;
  }
  .wca-topic-strip {
    padding: 7px 10px;
    gap: 5px;
    max-height: none;
  }
  .wca-topic-pill {
    padding: 4px 8px;
    font-size: 0.68rem;
    gap: 4px;
  }
  .wca-feed {
    padding: 12px;
    gap: 10px;
  }
  .wca-bubble {
    max-width: 92%;
    padding: 10px 12px;
    font-size: 0.85rem;
  }
  .wca-composer {
    padding: 8px 10px;
  }
  .wca-input {
    height: 42px;
    font-size: 16px;
  }
  .wca-send {
    width: 42px;
    height: 42px;
  }
  .wca-panel-foot {
    padding: 7px 12px 9px;
  }
  .wca-tooltip {
    display: none;
  }
}

/* Landscape Mobile & Short Viewport Screens */
@media (max-height: 600px) {
  .wca-dock {
    right: 12px;
    bottom: 12px;
    gap: 8px;
  }
  .wca-bot-fab {
    width: 54px;
    height: 54px;
  }
  .wca-bot-fab .wca-char3d {
    transform: scale(0.82);
  }
  .wca-wa-fab {
    width: 42px;
    height: 42px;
  }
  .wca-panel {
    left: auto;
    right: 78px;
    bottom: 12px;
    width: min(370px, calc(100% - 92px));
    max-height: calc(100vh - 88px);
    max-height: calc(100dvh - 88px);
  }
  .wca-topic-strip {
    max-height: 70px;
    overflow-y: auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wca-root *,
  .wca-root *::before,
  .wca-root *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;
