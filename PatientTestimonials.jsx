import { useEffect, useRef, useState } from "react";
import { reviews } from "./patientReviews.js";
import "./patient-reviews.css";

const tones = ["#157a6e", "#c9922b", "#2b9989", "#b8861f", "#0e6f62"];

function ReviewCard({ review: [name, quote], index, read }) {
  const body = useRef(null);
  const [clipped, setClipped] = useState(false);
  useEffect(() => {
    const node = body.current;
    function measure() { setClipped(node.scrollHeight > node.clientHeight + 1); }
    const resize = new ResizeObserver(measure);
    resize.observe(node);
    measure();
    return () => resize.disconnect();
  }, []);
  function tilt(e) {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const b = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
    const style = e.currentTarget.style;
    style.setProperty("--ry", (x - .5) * 14 + "deg");
    style.setProperty("--rx", (.5 - y) * 14 + "deg");
    style.setProperty("--mx", x * 100 + "%");
    style.setProperty("--my", y * 100 + "%");
  }
  return (
    <div className="review-slide">
      <article className="review-tilt" style={{ "--tone": tones[index % tones.length] }}
        aria-label={`Review ${index + 1} of ${reviews.length}, ${name}`} onPointerMove={tilt}
        onPointerLeave={e => { e.currentTarget.style.removeProperty("--rx"); e.currentTarget.style.removeProperty("--ry"); }}>
        <div className="review-face">
          <span className="review-tag">Patient review</span>
          <span className="review-mark" aria-hidden="true">“</span>
          <blockquote ref={body}>{quote}</blockquote>
          {clipped && <button type="button" className="review-more" onClick={() => read(index)}>Read full review</button>}
          <div className="review-author"><span aria-hidden="true">{name[0].toUpperCase()}</span><strong>{name}</strong></div>
        </div>
      </article>
    </div>
  );
}

export default function PatientTestimonials({ reviewsUrl }) {
  const viewport = useRef(null), deck = useRef(null), dialog = useRef(null), drag = useRef(null);
  const [center, setCenter] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [reading, setReading] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(motion.matches);
    motion.addEventListener("change", sync); sync();
    let active = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      import("./reviewDeck.js").then(({ createReviewDeck }) => {
        if (!active) return;
        deck.current = createReviewDeck(viewport.current, setCenter);
        deck.current.hover(matchMedia("(hover: hover)").matches && viewport.current.matches(":hover"));
        setReady(true);
      }).catch(() => { /* The native horizontal track remains scrollable. */ });
    }, { rootMargin: "250px" });
    observer.observe(viewport.current);
    return () => {
      active = false; observer.disconnect(); motion.removeEventListener("change", sync);
      deck.current?.dispose(); deck.current = null;
    };
  }, []);
  useEffect(() => { deck.current?.play(!paused && reading === null, reduced); }, [paused, reduced, reading, ready]);
  useEffect(() => { if (reading !== null) dialog.current.showModal(); }, [reading]);

  function step(delta) {
    setPaused(true);
    if (deck.current) deck.current.step(delta);
    else viewport.current.scrollBy({ left: delta * viewport.current.firstElementChild.firstElementChild.offsetWidth });
  }
  function endDrag() { drag.current = null; deck.current?.dragEnd(); }
  function read(index) { setPaused(true); setReading(index); }
  return (
    <section id="reviews" className="patient-reviews" aria-labelledby="reviews-heading" aria-roledescription="carousel"
      onKeyDown={e => { if (reading === null && ["ArrowLeft","ArrowRight"].includes(e.key)) { e.preventDefault(); step(e.key === "ArrowLeft" ? -1 : 1); } }}>
      <header className="review-heading">
        <p>Patient stories</p><h2 id="reviews-heading">What our <em>clients say</em></h2>
        <a href={reviewsUrl} target="_blank" rel="noreferrer" className="review-score">
          <strong>5.0</strong><span><i aria-hidden="true">★★★★★</i>Google · 110 reviews</span>
        </a>
      </header>
      <div className="review-viewport" ref={viewport}
        onPointerEnter={e => { if (e.pointerType === "mouse") deck.current?.hover(true); }}
        onPointerLeave={() => deck.current?.hover(false)}
        onPointerDown={e => {
          if (!e.isPrimary || e.button !== 0 || e.target.closest("button") || !deck.current) return;
          drag.current = { id: e.pointerId, x: e.clientX }; e.currentTarget.setPointerCapture(e.pointerId); deck.current.dragStart();
        }}
        onPointerMove={e => {
          if (drag.current?.id !== e.pointerId) return;
          deck.current.dragBy(e.clientX - drag.current.x); drag.current.x = e.clientX;
        }}
        onPointerUp={endDrag} onLostPointerCapture={endDrag} onPointerCancel={endDrag}
        onFocusCapture={() => setPaused(true)}>
        <div className="review-track">{reviews.map((review, i) => <ReviewCard key={review[0]} review={review} index={i} read={read} />)}</div>
      </div>
      <div className="review-controls">
        <button type="button" aria-label="Previous review" onClick={() => step(-1)}>‹</button>
        <a href={reviewsUrl} target="_blank" rel="noreferrer">Read all reviews on Google</a>
        <button type="button" aria-label="Next review" onClick={() => step(1)}>›</button>
        {ready && !reduced && <button type="button" className="review-play" aria-label={paused ? "Resume automatic slides" : "Pause automatic slides"} onClick={() => setPaused(p => !p)}>{paused ? "Play" : "Pause"}</button>}
        <span className="review-index" aria-live={paused ? "polite" : "off"}>{center + 1} / {reviews.length}</span>
      </div>
      <dialog className="review-dialog" ref={dialog} aria-labelledby="review-reader-title" onClose={() => setReading(null)}>
        {reading !== null && <><h3 id="review-reader-title">{reviews[reading][0]}</h3><blockquote>{reviews[reading][1]}</blockquote>
          <button type="button" onClick={() => dialog.current.close()}>Close</button></>}
      </dialog>
    </section>
  );
}
