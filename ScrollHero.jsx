import { useEffect, useRef, useState } from "react";
import poster from "./images/hero/frame_001.jpg";
import desktopVideo from "./images/hero/hero-desktop.mp4";
import mobileVideo from "./images/hero/hero-mobile.mp4";

const FPS = 60;
const chapters = [
  { title: "Move without", accent: "pain.", lead: "Evidence-based spine, joint & recovery care." },
  { title: "Rebuild your", accent: "strength.", lead: "Work one-to-one with a physiotherapist on strength, balance and mobility." },
  { title: "Move with", accent: "confidence.", lead: "Practise the movements that matter to you, from walking to getting back to sport." },
];

export default function ScrollHero() {
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    const hero = heroRef.current;
    const video = videoRef.current;
    const sticky = hero.querySelector(".hero-sticky");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 780px)");
    let raf = 0;
    let start = 0;
    let travel = 1;
    let end = 0;
    let progress = 0;
    let activeChapter = -1;
    let visible = false;

    function syncVideo() {
      if (!visible || motion.matches || video.seeking || !Number.isFinite(video.duration)) return;
      const lastFrame = Math.max(0, Math.round(video.duration * FPS) - 1);
      const time = Math.round(progress * lastFrame) / FPS;
      if (Math.abs(video.currentTime - time) > 0.5 / FPS) video.currentTime = time;
    }

    function update() {
      raf = 0;
      const scroll = window.scrollY;
      visible = scroll < end && scroll + window.innerHeight > start;
      progress = Math.max(0, Math.min(1, (scroll - start) / travel));
      const next = Math.min(chapters.length - 1, Math.floor(progress * chapters.length));
      if (next !== activeChapter) {
        activeChapter = next;
        setChapter(next);
      }
      if (!visible || motion.matches) return;
      if (!video.hasAttribute("src")) video.src = mobile.matches ? mobileVideo : desktopVideo;
      syncVideo();
    }

    function requestUpdate() {
      if (!raf) raf = requestAnimationFrame(update);
    }

    function measure() {
      const rect = hero.getBoundingClientRect();
      start = window.scrollY + rect.top;
      end = start + rect.height;
      travel = Math.max(1, rect.height - sticky.clientHeight);
      requestUpdate();
    }

    function resetMedia() {
      if (video.hasAttribute("src")) {
        video.removeAttribute("src");
        video.load();
      }
      requestUpdate();
    }

    // Keep only the latest requested position while the decoder finishes a seek.
    video.addEventListener("loadeddata", syncVideo);
    video.addEventListener("seeked", syncVideo);
    const resize = new ResizeObserver(measure);
    resize.observe(hero);
    resize.observe(sticky);
    resize.observe(video.parentElement);
    window.addEventListener("scroll", requestUpdate, { passive: true });
    motion.addEventListener("change", resetMedia);
    mobile.addEventListener("change", resetMedia);
    measure();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", requestUpdate);
      motion.removeEventListener("change", resetMedia);
      mobile.removeEventListener("change", resetMedia);
      video.removeEventListener("loadeddata", syncVideo);
      video.removeEventListener("seeked", syncVideo);
    };
  }, []);

  return (
    <section id="top" className="hero" ref={heroRef}>
      <div className="hero-sticky">
        <div className="hero-media" aria-hidden="true">
          <video ref={videoRef} className="hero-video" poster={poster} preload="auto" muted playsInline />
          <div className="hero-overlay" />
        </div>
        <div className="container hero-inner">
          <div className="hero-content">
            <p className="hero-eyebrow">WELCARE PHYSIOTHERAPY · KANHANGAD</p>
            <h1 className="hero-copy-stack">
              {chapters.map(({ title, accent }, index) => (
                <span key={title} aria-hidden={index !== chapter}>
                  {title} <em className="serif-accent">{accent}</em>
                </span>
              ))}
            </h1>
            <p className="hero-lead hero-copy-stack">
              {chapters.map(({ lead }, index) => <span key={lead} aria-hidden={index !== chapter}>{lead}</span>)}
            </p>
            <p className="hero-meta">Monday–Saturday · Closes at 6 PM · Sunday closed · 5.0 ★ from 110 Google reviews</p>
          </div>
        </div>
      </div>
    </section>
  );
}
