import { lazy, Suspense, useEffect, useRef, useState } from "react";
import "./clinic-chat.css";
const PhysiotherapistAvatar = lazy(() => import("./PhysiotherapistAvatar.jsx"));

const PHONE = "09633336625";
const MAP = "https://maps.google.com/maps?q=Welcare+Physiotherapy+clinic+Kunnummal+Rd+Kottacherry+Kanhangad";
const STORAGE_KEY = "welcare_chat_history_v1";

const STARTERS = [
  {
    label: "Knee or back pain",
    hint: "Treatments & rehab options",
    prompt: "What physiotherapy treatments help with persistent knee or lower back pain?",
  },
  {
    label: "Book & clinic hours",
    hint: "Mon–Sat timings & directions",
    prompt: "What are your clinic hours, address, and how do I book an appointment?",
  },
  {
    label: "23 clinic treatments",
    hint: "Robotic gloves, hydrotherapy & more",
    prompt: "Can you list the specialised physiotherapy treatments and equipment at Welcare?",
  },
  {
    label: "Home visits & Sunday care",
    hint: "Home physio & Dr. Deekshith",
    prompt: "Do you offer home-visit physiotherapy or Sunday consultations with Dr. Deekshith?",
  },
];

const VISIT = "The clinic is on Kunnummal Road, Kottacherry, Kanhangad. Clinic hours are Monday to Saturday until 6:00 PM; the clinic is closed on Sunday. Call 096333 36625 to confirm appointment availability.";

function getActions(question, answerText = "") {
  const q = `${question} ${answerText}`.toLowerCase();
  if (/sunday|surgeon|deekshith|acl|pcl|arthroscop|post-surg/.test(q))
    return { service: "Post-Surgical Rehabilitation" };
  if (/stroke|neuro|nerve|spinal cord|glove|vestibular/.test(q))
    return { service: "Neurological & Vestibular Care" };
  if (/child|p[a]?ediatric|senior|geriatric|older/.test(q))
    return { service: "Paediatric / Geriatric Physiotherapy" };
  if (/knee|hip|shoulder|elbow|ankle|heel|arthritis/.test(q))
    return { service: "Knee, Hip & Shoulder Pain" };
  if (/pain|back|neck|pivd|spine|fracture/.test(q))
    return { service: "Back & Spine Pain" };
  if (/hydro|massage|manual|heat|dry needling|taping|electro/.test(q))
    return { service: "Hydrotherapy / Manual & Heat Therapy" };
  if (/hour|time|locat|direction|where|address|kunnummal|kanhangad/.test(question.toLowerCase()))
    return { map: true };
  if (/book|appointment|session|consult|service|treatment/.test(question.toLowerCase()))
    return { book: true };
  return {};
}

function getClientFollowUps(question = "", answerText = "") {
  const combined = `${question} ${answerText}`.toLowerCase();
  if (/sunday|deekshith|surgeon|acl|pcl|tkr|post-surg|fracture/.test(combined)) {
    return [
      "What happens in a post-surgery assessment?",
      "Are home visits available after surgery?",
    ];
  }
  if (/stroke|neuro|glove|vestibular|dizz|balance/.test(combined)) {
    return [
      "How do robotic hand gloves support recovery?",
      "Can you arrange home visits for stroke rehab?",
    ];
  }
  if (/home\s*visit|home-visit|home/.test(combined)) {
    return [
      "Which treatments can be done at home?",
      "How do I book an evaluation?",
    ];
  }
  if (/hour|time|locat|address|where|kunnummal|direction/.test(combined)) {
    return [
      "What should I bring to my first visit?",
      "Which 23 treatments do you offer?",
    ];
  }
  return [
    "Which treatments fit my symptoms best?",
    "What are your clinic hours and address?",
  ];
}

function replyTo(question) {
  const q = question.toLowerCase();
  let result;
  if (/sunday|surgeon|deekshith|acl|pcl|arthroscop/.test(q))
    result = { text: "For Sunday orthopaedic consultations with **Dr. Deekshith Shetty K.**, contact reception to confirm the next available time.", service: "Post-Surgical Rehabilitation" };
  else if (/home/.test(q))
    result = { text: "Welcare offers **home-visit physiotherapy**. Contact reception with your locality around Kanhangad to check coverage, fees, and timing." };
  else if (/hour|time|locat|direction|where|address|open|clos|visit/.test(q))
    result = { text: VISIT, map: true };
  else if (/fee|cost|price/.test(q))
    result = { text: "Reception can confirm fees for your assessment, clinic sessions, or home visit. Call or WhatsApp `096333 36625` below." };
  else if (/stroke|neuro|nerve|spinal cord|glove|vestibular/.test(q))
    result = { text: "Our **neurological & vestibular rehabilitation** includes stroke recovery, robotic hand gloves, balance training, and occupational therapy.", service: "Neurological & Vestibular Care" };
  else if (/child|p[a]?ediatric|senior|geriatric|older/.test(q))
    result = { text: "We offer age-specific physiotherapy for **children and older adults**, supporting mobility, balance, and daily function.", service: "Paediatric / Geriatric Physiotherapy" };
  else if (/knee|hip|shoulder|elbow|ankle|heel/.test(q))
    result = { text: "The clinic provides targeted rehabilitation and pain relief for **knee, hip, shoulder, and joint conditions**, including arthritis.", service: "Knee, Hip & Shoulder Pain" };
  else if (/pain|back|neck|pivd|fracture/.test(q))
    result = { text: "Welcare provides thorough evaluations for **spine, back, and neck pain** (including PIVD and post-fracture care).", service: "Back & Spine Pain" };
  else if (/service|treatment|hydro|massage|needle|taping|exercise|manual|heat/.test(q))
    result = { text: "Our **23 clinical modalities** include guided exercise, manual therapy, dry needling, therapeutic taping, electrotherapy, ultrasound, chiropractic care, and hydrotherapy.", book: true };
  else if (/book|appointment|session|consult/.test(q))
    result = { text: "Use the **Request appointment** button below or contact reception directly on `096333 36625` for the earliest slot.", book: true };
  else
    result = { text: "I can help with clinic treatments, post-op rehab questions, directions, and appointment requests. Call or WhatsApp reception on `096333 36625` for personal scheduling." };

  return {
    ...result,
    followUps: getClientFollowUps(question, result.text),
  };
}

function renderInlineMarkdown(line, keyPrefix) {
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;
  const parts = String(line || "").split(tokenRegex);
  return parts.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={key}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return <code key={key}>{part.slice(1, -1)}</code>;
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={key}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

function ChatMarkdown({ text, streaming }) {
  const lines = String(text || "").replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (!trimmed) {
      i += 1;
      continue;
    }

    if (/^#{1,4}\s+/.test(trimmed)) {
      const heading = trimmed.replace(/^#{1,4}\s+/, "");
      blocks.push(
        <p key={`h-${i}`} className="chat-md-heading">
          {renderInlineMarkdown(heading, `h-${i}`)}
        </p>
      );
      i += 1;
      continue;
    }

    if (/^[-*•]\s+/.test(trimmed)) {
      const items = [];
      const start = i;
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ""));
        i += 1;
      }
      blocks.push(
        <ul key={`ul-${start}`} className="chat-md-list">
          {items.map((item, idx) => (
            <li key={`uli-${start}-${idx}`}>{renderInlineMarkdown(item, `uli-${start}-${idx}`)}</li>
          ))}
        </ul>
      );
      continue;
    }

    if (/^\d+[.)]\s+/.test(trimmed)) {
      const items = [];
      const start = i;
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+[.)]\s+/, ""));
        i += 1;
      }
      blocks.push(
        <ol key={`ol-${start}`} className="chat-md-list is-ordered">
          {items.map((item, idx) => (
            <li key={`oli-${start}-${idx}`}>{renderInlineMarkdown(item, `oli-${start}-${idx}`)}</li>
          ))}
        </ol>
      );
      continue;
    }

    const paraLines = [];
    const start = i;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^#{1,4}\s+/.test(lines[i].trim()) &&
      !/^[-*•]\s+/.test(lines[i].trim()) &&
      !/^\d+[.)]\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    blocks.push(
      <p key={`p-${start}`}>
        {renderInlineMarkdown(paraLines.join(" "), `p-${start}`)}
      </p>
    );
  }

  return (
    <div className={`chat-md${streaming ? " is-streaming" : ""}`}>
      {blocks}
      {streaming && <span className="chat-stream-caret" aria-hidden="true" />}
    </div>
  );
}

function loadSavedMessages() {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.text === "string" && m.text.trim())
      .map((m, idx) => ({ ...m, id: m.id || `saved-${idx}`, streaming: false }));
  } catch {
    return [];
  }
}

export default function WelcareChatAssistant({ onBookService }) {
  const [messages, setMessages] = useState(loadSavedMessages);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const dialog = useRef(null);
  const feed = useRef(null);
  const composerRef = useRef(null);
  const abortRef = useRef(null);
  const shouldStickToBottom = useRef(true);
  const msgCounter = useRef(messages.length + 1);

  const nextId = () => `msg-${Date.now()}-${msgCounter.current++}`;
  const close = () => dialog.current?.close();

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  useEffect(() => {
    try {
      const completed = messages.filter((m) => !m.streaming && m.text.trim());
      if (completed.length) {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(completed.slice(-24)));
      } else {
        window.sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota or privacy-mode errors.
    }
  }, [messages]);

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
    const el = feed.current;
    if (!open || !el || !shouldStickToBottom.current) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, pending, open]);

  useEffect(() => {
    const el = composerRef.current;
    if (!el) return;
    el.style.height = "auto";
    const nextHeight = Math.min(el.scrollHeight, 108);
    el.style.height = `${nextHeight}px`;
    el.style.overflowY = el.scrollHeight > 108 ? "auto" : "hidden";
  }, [input, open]);

  function handleFeedScroll() {
    const el = feed.current;
    if (!el) return;
    shouldStickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 96;
  }

  function stopGenerating() {
    abortRef.current?.abort();
  }

  function startNewChat() {
    abortRef.current?.abort();
    abortRef.current = null;
    setPending(false);
    setMessages([]);
    setInput("");
    setCopiedId(null);
    shouldStickToBottom.current = true;
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage access errors.
    }
  }

  async function copyMessage(id, text) {
    try {
      await navigator.clipboard?.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur));
      }, 1800);
    } catch {
      // Clipboard blocked or unavailable.
    }
  }

  function applyMessageDelta(targetId, chunk) {
    setMessages((prev) =>
      prev.map((m) => (m.id === targetId ? { ...m, text: `${m.text}${chunk}`, streaming: true } : m))
    );
  }

  function finalizeAssistantMessage(targetId, questionText, { model, followUps } = {}) {
    setMessages((prev) =>
      prev
        .map((m) => {
          if (m.id !== targetId) return m;
          const finalText = m.text.trim();
          if (!finalText) return null;
          const actions = getActions(questionText, finalText);
          return {
            ...m,
            text: finalText,
            streaming: false,
            model: model || m.model,
            followUps: Array.isArray(followUps) && followUps.length ? followUps : getClientFollowUps(questionText, finalText),
            ...actions,
          };
        })
        .filter(Boolean)
    );
  }

  async function runAssistantRequest(questionText, historySnapshot) {
    const assistantId = nextId();
    let receivedAnyToken = false;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setPending(true);
    shouldStickToBottom.current = true;

    try {
      const res = await fetch(`${import.meta.env.BASE_URL}api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/event-stream, application/json",
        },
        body: JSON.stringify({ question: questionText, history: historySnapshot, stream: true }),
        signal: controller.signal,
      });

      const contentType = res.headers.get("content-type") || "";

      if (res.ok && contentType.includes("text/event-stream") && res.body) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let streamModel = "";
        let streamFollowUps = null;
        let streamError = "";

        const handleSseLine = (rawLine) => {
          const line = rawLine.trim();
          if (!line.startsWith("data:")) return;
          const rawJson = line.slice(5).trim();
          if (!rawJson) return;
          let evt;
          try {
            evt = JSON.parse(rawJson);
          } catch {
            return;
          }

          if (evt.type === "start" && evt.model) {
            streamModel = evt.model;
          } else if (evt.type === "delta" && evt.text) {
            if (!receivedAnyToken) {
              receivedAnyToken = true;
              setMessages((prev) => [
                ...prev,
                { id: assistantId, role: "assistant", text: evt.text, streaming: true, model: streamModel },
              ]);
            } else {
              applyMessageDelta(assistantId, evt.text);
            }
          } else if (evt.type === "done") {
            streamModel = evt.model || streamModel;
            streamFollowUps = evt.followUps || null;
          } else if (evt.type === "error") {
            streamError = evt.error || "Stream failed";
          }
        };

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          let nl;
          while ((nl = buffer.indexOf("\n")) !== -1) {
            const line = buffer.slice(0, nl);
            buffer = buffer.slice(nl + 1);
            handleSseLine(line);
          }
        }
        buffer += decoder.decode();
        if (buffer.trim()) {
          for (const rem of buffer.split(/\r?\n/)) {
            handleSseLine(rem);
          }
        }

        if (receivedAnyToken) {
          finalizeAssistantMessage(assistantId, questionText, {
            model: streamModel,
            followUps: streamFollowUps,
          });
          return;
        }
        throw new Error(streamError || "Assistant stream returned no content");
      }

      const data = await res.json().catch(() => null);
      if (res.ok && data?.text) {
        const actions = getActions(questionText, data.text);
        setMessages((prev) => [
          ...prev,
          {
            id: assistantId,
            role: "assistant",
            text: data.text,
            model: data.model,
            followUps: data.followUps || getClientFollowUps(questionText, data.text),
            ...actions,
          },
        ]);
        return;
      }
      throw new Error(data?.error || "Assistant unavailable");
    } catch (err) {
      if (err?.name === "AbortError") {
        if (receivedAnyToken) {
          finalizeAssistantMessage(assistantId, questionText);
        }
        return;
      }
      if (!receivedAnyToken) {
        setMessages((prev) => [
          ...prev,
          { id: assistantId, role: "assistant", ...replyTo(questionText) },
        ]);
      } else {
        finalizeAssistantMessage(assistantId, questionText);
      }
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
        setPending(false);
      }
    }
  }

  async function send(question) {
    const text = question.trim();
    if (!text || pending) return;

    const historySnapshot = messages
      .filter((m) => !m.streaming && m.text.trim())
      .slice(-20)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, { id: nextId(), role: "user", text }]);
    setInput("");
    await runAssistantRequest(text, historySnapshot);
  }

  async function regenerateLatest() {
    if (pending || messages.length < 2) return;
    const lastMsg = messages[messages.length - 1];
    const prevUser = [...messages].reverse().find((m) => m.role === "user");
    if (!lastMsg || lastMsg.role !== "assistant" || !prevUser) return;

    const trimmed = messages.slice(0, -1);
    const prevUserIndex = trimmed.map((m) => m.id).lastIndexOf(prevUser.id);
    const historySnapshot = trimmed
      .slice(0, Math.max(0, prevUserIndex))
      .filter((m) => !m.streaming && m.text.trim())
      .slice(-20)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages(trimmed);
    await runAssistantRequest(prevUser.text, historySnapshot);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent?.isComposing) {
      e.preventDefault();
      if (!pending && input.trim()) {
        send(input);
      }
    }
  }

  function book(service) {
    close();
    if (onBookService) onBookService(service);
    else document.getElementById("visit")?.scrollIntoView();
  }

  const isWaitingFirstToken = pending && (messages.length === 0 || !messages[messages.length - 1]?.streaming);
  const lastIndex = messages.length - 1;

  return (
    <div className="clinic-chat">
      <button
        className="chat-launch"
        type="button"
        aria-label="Open Welcare physiotherapist assistant"
        title="Chat with Welcare AI"
        aria-haspopup="dialog"
        aria-controls="clinic-chat-dialog"
        aria-expanded={open}
        onClick={() => {
          dialog.current.showModal();
          setOpen(true);
        }}
      >
        <span className="chat-bubble" aria-hidden="true">Hi!</span>
        <Suspense fallback={<span className="chat-character-stage" data-fallback="true" aria-hidden="true" />}>
          <PhysiotherapistAvatar />
        </Suspense>
      </button>

      <dialog
        id="clinic-chat-dialog"
        ref={dialog}
        className={`chat-panel${expanded ? " is-expanded" : ""}`}
        aria-labelledby="clinic-chat-title"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) {
            const b = dialog.current.getBoundingClientRect();
            if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) close();
          }
        }}
      >
        <header className="chat-head">
          <Suspense fallback={<span className="chat-head-avatar" data-fallback="true" aria-hidden="true" />}>
            <PhysiotherapistAvatar variant="badge" />
          </Suspense>
          <div className="chat-head-copy">
            <h2 id="clinic-chat-title">Welcare AI</h2>
            <p className="chat-head-sub">
              <i className={`chat-live-dot${pending ? " is-busy" : ""}`} aria-hidden="true" />
              <span>{pending ? "Thinking & typing…" : "Gemini physiotherapy assistant"}</span>
            </p>
          </div>
          <div className="chat-head-actions">
            {(messages.length > 0 || pending) && (
              <button
                type="button"
                className="chat-head-btn chat-new-btn"
                onClick={startNewChat}
                aria-label="Start new conversation"
                title="New chat"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                <span>New</span>
              </button>
            )}
            <button
              type="button"
              className="chat-head-btn chat-expand-btn"
              onClick={() => setExpanded((v) => !v)}
              aria-label={expanded ? "Compact chat window" : "Expand chat window"}
              aria-pressed={expanded}
              title={expanded ? "Compact size" : "Expand"}
            >
              {expanded ? (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 14h6v6M20 10h-6V4M14 10l7-7M10 14l-7 7" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              )}
            </button>
            <button type="button" className="chat-close" aria-label="Close clinic chat" onClick={close} autoFocus>
              ×
            </button>
          </div>
        </header>

        <div className="chat-feed" ref={feed} onScroll={handleFeedScroll}>
          {messages.length === 0 && !pending && (
            <>
              <div className="chat-welcome">
                <div className="chat-welcome-kicker">
                  <span className="chat-spark" aria-hidden="true">✦</span>
                  <span>Welcare Physiotherapy · AI Guide</span>
                </div>
                <h3>How can we help you move better today?</h3>
                <p>Ask about pain relief, post-surgical rehab, treatments, home visits, or booking.</p>
              </div>
              <div className="chat-topics">
                {STARTERS.map((item) => (
                  <button type="button" key={item.label} onClick={() => send(item.prompt)}>
                    <strong>{item.label}</strong>
                    <span>{item.hint}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {(messages.length > 0 || pending) && (
            <div role="log" aria-label="Clinic conversation" aria-relevant="additions text">
              {messages.map((m, idx) => {
                const isLatestAssistant = m.role === "assistant" && idx === lastIndex && !m.streaming && !pending;
                return (
                  <div key={m.id || idx} className={`chat-message ${m.role}${m.streaming ? " is-streaming" : ""}`}>
                    {m.role === "assistant" && (
                      <div className="chat-msg-head">
                        <span className="chat-message-label">
                          <span className="chat-spark" aria-hidden="true">✦</span>
                          <span>Welcare AI</span>
                        </span>
                      </div>
                    )}

                    {m.role === "assistant" ? (
                      <ChatMarkdown text={m.text} streaming={Boolean(m.streaming)} />
                    ) : (
                      <p className="chat-user-text">{m.text}</p>
                    )}

                    {m.role === "assistant" && !m.streaming && (
                      <>
                        {(m.map || m.book || m.service) && (
                          <div className="chat-cta-row">
                            {m.map && (
                              <a className="chat-cta-pill" href={MAP} target="_blank" rel="noreferrer">
                                Get directions ↗
                              </a>
                            )}
                            {(m.book || m.service) && (
                              <button type="button" className="chat-cta-pill is-primary" onClick={() => book(m.service)}>
                                Request appointment →
                              </button>
                            )}
                          </div>
                        )}

                        <div className="chat-msg-tools">
                          <button
                            type="button"
                            className={`chat-tool-btn${copiedId === m.id ? " is-copied" : ""}`}
                            onClick={() => copyMessage(m.id, m.text)}
                            aria-label="Copy response"
                          >
                            {copiedId === m.id ? (
                              <>
                                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="M20 6 9 17l-5-5" />
                                </svg>
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <rect x="9" y="9" width="13" height="13" rx="2" />
                                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                                </svg>
                                <span>Copy</span>
                              </>
                            )}
                          </button>

                          {isLatestAssistant && (
                            <button
                              type="button"
                              className="chat-tool-btn"
                              onClick={regenerateLatest}
                              aria-label="Regenerate response"
                            >
                              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M3 12a9 9 0 0 1 15.3-6.3L21 8" />
                                <path d="M21 3v5h-5" />
                                <path d="M21 12a9 9 0 0 1-15.3 6.3L3 16" />
                                <path d="M3 21v-5h5" />
                              </svg>
                              <span>Regenerate</span>
                            </button>
                          )}
                        </div>

                        {isLatestAssistant && Array.isArray(m.followUps) && m.followUps.length > 0 && (
                          <div className="chat-followups" aria-label="Suggested follow-up questions">
                            {m.followUps.map((q) => (
                              <button type="button" key={q} className="chat-followup-chip" onClick={() => send(q)}>
                                {q}
                              </button>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}

              {isWaitingFirstToken && (
                <div className="chat-message assistant is-pending" aria-label="Welcare AI is thinking">
                  <div className="chat-msg-head">
                    <span className="chat-message-label">
                      <span className="chat-spark" aria-hidden="true">✦</span>
                      <span>Welcare AI</span>
                    </span>
                  </div>
                  <div className="chat-thinking-row">
                    <span className="chat-typing" aria-hidden="true"><i /><i /><i /></span>
                    <span className="chat-thinking-label">Thinking…</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <form
          className="chat-compose"
          onSubmit={(e) => {
            e.preventDefault();
            if (pending) stopGenerating();
            else send(input);
          }}
        >
          <div className="chat-compose-box">
            <textarea
              ref={composerRef}
              rows={1}
              aria-label="Your message"
              placeholder="Ask Welcare AI anything…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              maxLength={1600}
            />
            {pending ? (
              <button
                type="button"
                className="chat-send-btn is-stop"
                onClick={stopGenerating}
                aria-label="Stop generating"
                title="Stop generating"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                  <rect x="6" y="6" width="12" height="12" rx="2.5" />
                </svg>
              </button>
            ) : (
              <button
                type="submit"
                className="chat-send-btn"
                disabled={!input.trim()}
                aria-label="Send message"
                title="Send message"
              >
                <svg viewBox="0 0 24 24" width="19" height="19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">
                  <path d="M12 19V5m-6 6 6-6 6 6" />
                </svg>
              </button>
            )}
          </div>
        </form>

        <footer className="chat-contact">
          <a href={"tel:" + PHONE}>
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
