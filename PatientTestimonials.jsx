import { useEffect, useRef, useState } from "react";
import { reviews } from "./patientReviews.js";
import "./patient-reviews.css";

const wrap = value => ((value % reviews.length) + reviews.length) % reviews.length;

export default function PatientTestimonials({ reviewsUrl }) {
  const stage = useRef(null);
  const deck = useRef(null);
  const current = useRef(0);
  const touch = useRef(null);
  const [position, setPosition] = useState(0);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const index = wrap(position);
  const playing = visible && pageVisible && !paused && !hovered && !reduced;
  const delay = Math.max(8500, reviews[index][1].split(/\s+/).length * 320 + 1800);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduced(motion.matches);
    const syncPage = () => setPageVisible(!document.hidden);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(stage.current);
    syncMotion();
    syncPage();
    motion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncPage);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncPage);
    };
  }, []);

  useEffect(() => {
    current.current = position;
    deck.current?.move(position, reduced);
  }, [position, reduced]);

  useEffect(() => {
    if (!visible || reduced) return;
    let active = true;
    import("./reviewDeck.js").then(({ createReviewDeck }) => {
      if (active) deck.current = createReviewDeck(stage.current, current.current);
    }).catch(() => { /* Navigation remains available through the HTML cards. */ });
    return () => {
      active = false;
      deck.current?.dispose();
      deck.current = null;
    };
  }, [visible, reduced]);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setPosition(p => p + 1), delay);
    return () => clearTimeout(timer);
  }, [position, delay, playing]);

  function navigate(delta) {
    setPaused(true);
    setPosition(p => p + delta);
  }

  return (
    <section id="reviews" className="patient-reviews" aria-labelledby="reviews-heading" aria-roledescription="carousel"
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          navigate(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
      <div className="review-layout">
        <div className="review-intro">
          <h2 id="reviews-heading">Patient <em>reviews.</em></h2>
          <div className="review-rating">
            <strong>5.0 <span aria-hidden="true">★</span></strong>
            <a href={reviewsUrl} target="_blank" rel="noreferrer">110 Google reviews <span aria-hidden="true">↗</span></a>
          </div>
          <div className="review-controls">
            <button type="button" aria-label="Previous review" onClick={() => navigate(-1)}>←</button>
            <span className="review-count">{String(index + 1).padStart(2, "0")} / {reviews.length}</span>
            <button type="button" aria-label="Next review" onClick={() => navigate(1)}>→</button>
            {!reduced && <button type="button" className="review-play" onClick={() => setPaused(p => !p)}
              aria-label={paused ? "Resume automatic slides" : "Pause automatic slides"}>
              <span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span> {paused ? "Play" : "Pause"}
            </button>}
          </div>
        </div>
        <div ref={stage} className="review-stage" aria-live={playing ? "off" : "polite"}
          onPointerEnter={e => { if (e.pointerType === "mouse") setHovered(true); }}
          onPointerLeave={() => setHovered(false)}
          onTouchStart={e => { const p = e.touches[0]; touch.current = [p.clientX, p.clientY]; setHovered(true); }}
          onTouchCancel={() => { touch.current = null; setHovered(false); }}
          onTouchEnd={e => {
            setHovered(false);
            if (!touch.current) return;
            const dx = e.changedTouches[0].clientX - touch.current[0];
            const dy = e.changedTouches[0].clientY - touch.current[1];
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) navigate(dx < 0 ? 1 : -1);
            touch.current = null;
          }}>
          {reviews.map(([name, quote], i) => (
            <figure key={name} className="review-paper" aria-hidden={i !== index} role="group"
              aria-roledescription="slide" aria-label={`Review ${i + 1} of ${reviews.length}`}>
              <div className="review-mark" aria-hidden="true">“</div>
              <blockquote className={quote.length > 390 ? "review-long" : undefined}>{quote}</blockquote>
              <figcaption><span aria-hidden="true" className="review-initial">{name.slice(0, 1).toUpperCase()}</span>{name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
