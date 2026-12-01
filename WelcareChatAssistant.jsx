import { lazy, Suspense, useEffect, useRef, useState } from "react";
import "./clinic-chat.css";
const PhysiotherapistAvatar = lazy(() => import("./PhysiotherapistAvatar.jsx"));

const PHONE = "09633336625";
const MAP = "https://maps.google.com/maps?q=Welcare+Physiotherapy+clinic+Kunnummal+Rd+Kottacherry+Kanhangad";
const TOPICS = ["Book an appointment", "Hours and directions", "Available treatments", "Home visits"];
const VISIT = "The clinic is on Kunnummal Road, Kottacherry, Kanhangad. Clinic hours are Monday to Saturday until 6:00 PM; the clinic is closed on Sunday. Call 096333 36625 to confirm appointment availability.";

function replyTo(question) {
  const q = question.toLowerCase();
  if (/sunday|surgeon|deekshith|acl|pcl|arthroscop/.test(q))
    return { text: "For Sunday orthopaedic consultations with Dr. Deekshith Shetty K., contact reception to confirm the next available time.", service: "Post-Surgical Rehabilitation" };
  if (/home/.test(q))
    return { text: "The clinic offers home-visit physiotherapy. Contact reception with your locality to check coverage, fees and availability." };
  if (/hour|time|locat|direction|where|address|open|clos|visit/.test(q)) return { text: VISIT, map: true };
  if (/fee|cost|price/.test(q)) return { text: "Reception can confirm fees for your assessment, treatment or home visit. Call or message the clinic below." };
  if (/stroke|neuro|nerve|spinal cord|glove|vestibular/.test(q))
    return { text: "Our neurological rehabilitation programme includes support for stroke recovery, balance and mobility.", service: "Neurological & Vestibular Care" };
  if (/child|p[a]?ediatric|senior|geriatric|older/.test(q))
    return { text: "We offer age-specific physiotherapy for children and older adults, including mobility and balance support.", service: "Paediatric / Geriatric Physiotherapy" };
  if (/pain|back|neck|knee|pivd|shoulder|heel|elbow|fracture/.test(q))
    return { text: "The clinic offers assessments for spine and joint pain. Your physiotherapist can discuss treatment options during your visit.", service: "Back & Spine Pain" };
  if (/service|treatment|hydro|massage|needle|taping|exercise|manual|heat/.test(q))
    return { text: "Services include guided exercise, manual therapy, electrotherapy, taping and rehabilitation after surgery. An assessment helps the team plan your care.", book: true };
  if (/book|appointment|session|consult/.test(q)) return { text: "Use the appointment form to request a visit. For the earliest available time, contact reception directly.", book: true };
  return { text: "I can help with clinic services, appointment requests and directions. For a personal question, contact the clinic by phone or WhatsApp." };
}

export default function WelcareChatAssistant({ onBookService }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);
  const feed = useRef(null);
  const close = () => dialog.current?.close();

  useEffect(() => {
    if (!open) return;
    const panel = dialog.current;
    const view = window.visualViewport;
    function fit() {
      panel.style.setProperty("--visible-height", (view?.height ?? innerHeight) + "px");
      panel.style.setProperty("--keyboard-gap", Math.max(0, innerHeight - (view?.height ?? innerHeight) - (view?.offsetTop ?? 0)) + "px");
    }
    fit();
    view?.addEventListener("resize", fit);
    view?.addEventListener("scroll", fit);
    return () => { view?.removeEventListener("resize", fit); view?.removeEventListener("scroll", fit); };
  }, [open]);
  useEffect(() => {
    if (open) feed.current.scrollTop = feed.current.scrollHeight;
  }, [messages, open]);

  function send(question) {
    const text = question.trim();
    if (!text) return;
    setMessages(prev => [...prev, { role: "user", text }, { role: "assistant", ...replyTo(text) }]);
    setInput("");
  }
  function book(service) {
    close();
    if (onBookService) onBookService(service);
    else document.getElementById("visit")?.scrollIntoView();
  }
  return (
    <div className="clinic-chat">
      <button className="chat-launch" type="button" aria-label="Open Welcare physiotherapist assistant" title="Chat with Welcare" aria-haspopup="dialog" aria-controls="clinic-chat-dialog" aria-expanded={open}
        onClick={() => { dialog.current.showModal(); setOpen(true); }}>
        <Suspense fallback={<span className="chat-character-stage" data-fallback="true" aria-hidden="true" />}>
          <PhysiotherapistAvatar />
        </Suspense>
      </button>
      <dialog id="clinic-chat-dialog" ref={dialog} className="chat-panel" aria-labelledby="clinic-chat-title" onClose={() => setOpen(false)}
        onClick={e => { if (e.target === dialog.current) { const b = dialog.current.getBoundingClientRect(); if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) close(); } }}>
        <header className="chat-head">
          <span className="chat-head-mark" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M16 4v24M4 16h24"/><circle cx="16" cy="16" r="13"/></svg></span>
          <div className="chat-head-copy"><h2 id="clinic-chat-title">Welcare assistant</h2><p><i aria-hidden="true" /> Reception · Mon–Sat</p></div>
          <button type="button" className="chat-close" aria-label="Close clinic chat" onClick={close} autoFocus>×</button>
        </header>
        <div className="chat-feed" ref={feed}>
          {messages.length === 0 && <>
            <div className="chat-welcome"><span>Welcome to Welcare</span><p>What can we help you with today?</p></div>
            <div className="chat-topics">{TOPICS.map(topic => <button type="button" key={topic} onClick={() => send(topic)}>{topic}</button>)}</div>
          </>}
          <div role="log" aria-label="Clinic conversation" aria-relevant="additions">
            {messages.map((m,i) => <div key={i} className={'chat-message ' + m.role}>
              {m.role === "assistant" && <span className="chat-message-label">Welcare</span>}
              <p>{m.text}</p>
              {m.map && <a href={MAP} target="_blank" rel="noreferrer">Get directions ↗</a>}
              {(m.book || m.service) && <button type="button" onClick={() => book(m.service)}>Request appointment →</button>}
            </div>)}
          </div>
        </div>
        <form className="chat-compose" onSubmit={e => { e.preventDefault(); send(input); }}>
          <input aria-label="Your message" placeholder="Write a message…" value={input} onChange={e => setInput(e.target.value)} maxLength={1600} />
          <button type="submit" disabled={!input.trim()} aria-label="Send message"><svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden="true"><path d="m5 12 7-7 7 7m-7-7v15"/></svg></button>
        </form>
        <footer className="chat-contact"><a href={'tel:' + PHONE}>Call reception</a><a href="https://wa.me/919633336625" target="_blank" rel="noreferrer">WhatsApp clinic</a></footer>
      </dialog>
    </div>
  );
}
