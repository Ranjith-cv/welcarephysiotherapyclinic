import { useEffect, useRef, useState } from "react";
import "./clinic-chat.css";
import chatCharacter from "./images/chat-character.svg";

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

function ChatIcon() {
  return <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M5 17.5 3.8 21l4.7-1.7H17a4 4 0 0 0 4-4V7a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v6.8a4 4 0 0 0 2 3.7Z"/><path d="M7.5 8.5h9m-9 4h6"/></svg>;
}

function ChatCharacter() {
  return (
    <span className="chat-character" aria-hidden="true">
      <span className="chat-character-aura" />
      <span className="chat-character-body">
        <span className="chat-character-cap"><i /><i /></span>
        <span className="chat-character-head">
          <i className="chat-character-eye left" /><i className="chat-character-eye right" />
          <i className="chat-character-smile" />
        </span>
        <span className="chat-character-coat"><i /><b /></span>
      </span>
    </span>
  );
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
      <button className="chat-launch" type="button" aria-label="Open clinic chat" aria-haspopup="dialog" aria-controls="clinic-chat-dialog" aria-expanded={open}
        onClick={() => { dialog.current.showModal(); setOpen(true); }}>
        <span className="chat-character-stage">
          <img src={chatCharacter} alt="" width="52" height="52" />
          <ChatCharacter />
        </span>
        <span>Clinic chat</span>
      </button>
      <dialog id="clinic-chat-dialog" ref={dialog} className="chat-panel" aria-labelledby="clinic-chat-title" onClose={() => setOpen(false)}
        onClick={e => { if (e.target === dialog.current) { const b = dialog.current.getBoundingClientRect(); if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) close(); } }}>
        <header className="chat-head">
          <div><h2 id="clinic-chat-title">Welcare clinic chat</h2><p>Automated reception assistant</p></div>
          <button type="button" className="chat-close" aria-label="Close clinic chat" onClick={close} autoFocus>×</button>
        </header>
        <div className="chat-feed" ref={feed}>
          {messages.length === 0 && <>
            <p className="chat-welcome">How can we help?</p>
            <div className="chat-topics">{TOPICS.map(topic => <button type="button" key={topic} onClick={() => send(topic)}>{topic}</button>)}</div>
          </>}
          <div role="log" aria-label="Clinic conversation" aria-relevant="additions">
            {messages.map((m,i) => <div key={i} className={'chat-message ' + m.role}>
              <p>{m.text}</p>
              {m.map && <a href={MAP} target="_blank" rel="noreferrer">Get directions</a>}
              {(m.book || m.service) && <button type="button" onClick={() => book(m.service)}>Request appointment</button>}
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
