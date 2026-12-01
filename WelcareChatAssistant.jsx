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
      const visibleHeight = view?.height ?? innerHeight;
      const keyboardGap = Math.max(0, innerHeight - visibleHeight - (view?.offsetTop ?? 0));
      panel.style.setProperty("--visible-height", visibleHeight + "px");
      panel.style.setProperty("--keyboard-gap", keyboardGap + "px");
    }
    fit();
    window.addEventListener("resize", fit);
    view?.addEventListener("resize", fit);
    view?.addEventListener("scroll", fit);
    return () => {
      window.removeEventListener("resize", fit);
      view?.removeEventListener("resize", fit);
      view?.removeEventListener("scroll", fit);
    };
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
        <span className="chat-bubble" aria-hidden="true">Hi!</span>
        <Suspense fallback={<span className="chat-character-stage" data-fallback="true" aria-hidden="true" />}>
          <PhysiotherapistAvatar />
        </Suspense>
      </button>
      <dialog id="clinic-chat-dialog" ref={dialog} className="chat-panel" aria-labelledby="clinic-chat-title" onClose={() => setOpen(false)}
        onClick={e => { if (e.target === dialog.current) { const b = dialog.current.getBoundingClientRect(); if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) close(); } }}>
        <header className="chat-head">
          <Suspense fallback={<span className="chat-head-avatar" data-fallback="true" aria-hidden="true" />}>
            <PhysiotherapistAvatar variant="badge" />
          </Suspense>
          <div className="chat-head-copy"><h2 id="clinic-chat-title">Welcare assistant</h2></div>
          <button type="button" className="chat-close" aria-label="Close clinic chat" onClick={close} autoFocus>×</button>
        </header>
        <div className="chat-feed" ref={feed}>
          {messages.length === 0 && <>
            <div className="chat-welcome"><span>Welcome to Welcare</span><p>What can we help you with today?</p></div>
            <div className="chat-topics">{TOPICS.map(topic => <button type="button" key={topic} onClick={() => send(topic)}>{topic}</button>)}</div>
          </>}
          {messages.length > 0 && <div role="log" aria-label="Clinic conversation" aria-relevant="additions">
            {messages.map((m,i) => <div key={i} className={'chat-message ' + m.role}>
              {m.role === "assistant" && <span className="chat-message-label">Welcare</span>}
              <p>{m.text}</p>
              {m.map && <a href={MAP} target="_blank" rel="noreferrer">Get directions ↗</a>}
              {(m.book || m.service) && <button type="button" onClick={() => book(m.service)}>Request appointment →</button>}
            </div>)}
          </div>}
        </div>
        <form className="chat-compose" onSubmit={e => { e.preventDefault(); send(input); }}>
          <input aria-label="Your message" placeholder="Write a message..." value={input} onChange={e => setInput(e.target.value)} maxLength={1600} />
          <button type="submit" disabled={!input.trim()} aria-label="Send message"><svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg></button>
        </form>
        <footer className="chat-contact">
          <a href={'tel:' + PHONE}>
            <svg className="chat-contact-phone" viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24 11.36 11.36 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.58 1 1 0 0 1-.25 1.01l-2.2 2.2Z"/></svg>
            <span>Call reception</span>
          </a>
          <a href="https://wa.me/919633336625" target="_blank" rel="noreferrer">
            <svg className="chat-contact-wa" viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.79 13.5L3 21l4.65-1.22A9 9 0 1 0 12 3Z" stroke="#25D366" strokeWidth="1.9" strokeLinejoin="round"/><path d="M9.4 8.9c-.2-.45-.4-.46-.6-.47h-.5c-.18 0-.46.07-.7.33-.24.26-.92.9-.92 2.19s.94 2.54 1.07 2.72c.13.17 1.82 2.9 4.49 3.95 2.22.87 2.67.7 3.15.66.48-.05 1.56-.64 1.78-1.25.22-.62.22-1.14.15-1.25-.06-.11-.24-.18-.5-.31-.26-.13-1.56-.77-1.8-.86-.24-.09-.42-.13-.6.13-.17.26-.68.86-.83 1.03-.15.18-.31.2-.57.07-.26-.13-1.1-.41-2.1-1.3-.78-.7-1.3-1.55-1.45-1.82-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.18.04-.33-.02-.46-.07-.13-.59-1.44-.82-1.97Z" fill="#25D366"/></svg>
            <span>WhatsApp clinic</span>
          </a>
        </footer>
      </dialog>
    </div>
  );
}
