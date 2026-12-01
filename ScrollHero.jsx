import { useEffect, useRef, useState } from "react";
import poster from "./images/hero/frame_001.jpg";
import mobilePoster from "./images/hero/mobile-poster.jpg";
import desktopVideo from "./images/hero/hero-desktop.mp4";
import mobileAtlas01 from "./images/hero/mobile-atlas/atlas-01.jpg";
import mobileAtlas02 from "./images/hero/mobile-atlas/atlas-02.jpg";
import mobileAtlas03 from "./images/hero/mobile-atlas/atlas-03.jpg";
import mobileAtlas04 from "./images/hero/mobile-atlas/atlas-04.jpg";

const FPS = 60;
const MOBILE_FRAME_COUNT = 155;
const MOBILE_FRAMES_PER_ATLAS = 40;
const MOBILE_FRAME_WIDTH = 288;
const MOBILE_FRAME_HEIGHT = 512;
const MOBILE_ATLASES = [mobileAtlas01, mobileAtlas02, mobileAtlas03, mobileAtlas04];
const chapters = [
  { title: "Move without", accent: "pain.", lead: "Evidence-based spine, joint & recovery care." },
  { title: "Rebuild your", accent: "strength.", lead: "Work one-to-one with a physiotherapist on strength, balance and mobility." },
  { title: "Move with", accent: "confidence.", lead: "Practise the movements that matter to you, from walking to getting back to sport." },
];

export default function ScrollHero() {
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    const hero = heroRef.current;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d", { alpha: false, desynchronized: true });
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
    const atlases = new Map();
    let lastDrawnFrame = -1;
    let lastRequestedFrame = 0;

    function loadAtlas(index) {
      if (index < 0 || index >= MOBILE_ATLASES.length) return null;
      if (atlases.has(index)) return atlases.get(index);
      const image = new Image();
      image.decoding = "async";
      image.onload = () => {
        if (mobile.matches && visible) drawMobileFrame();
      };
      image.src = MOBILE_ATLASES[index];
      atlases.set(index, image);
      return image;
    }

    function drawMobileFrame() {
      if (!mobile.matches || !context) return;
      const frame = motion.matches ? 0 : Math.round(progress * (MOBILE_FRAME_COUNT - 1));
      const atlasIndex = Math.floor(frame / MOBILE_FRAMES_PER_ATLAS);
      const direction = frame >= lastRequestedFrame ? 1 : -1;
      const atlas = loadAtlas(atlasIndex);
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.round(bounds.width * scale);
      const height = Math.round(bounds.height * scale);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      context.fillStyle = "#09141a";
      context.fillRect(0, 0, width, height);
      if (!atlas?.complete || !atlas.naturalWidth) return;
      const frameInAtlas = frame % MOBILE_FRAMES_PER_ATLAS;
      const sourceX = (frameInAtlas % 4) * MOBILE_FRAME_WIDTH;
      const sourceY = Math.floor(frameInAtlas / 4) * MOBILE_FRAME_HEIGHT;
      const cover = Math.max(width / MOBILE_FRAME_WIDTH, height / MOBILE_FRAME_HEIGHT);
      const coverWidth = MOBILE_FRAME_WIDTH * cover;
      const coverHeight = MOBILE_FRAME_HEIGHT * cover;
      context.save();
      context.filter = `blur(${Math.round(16 * scale)}px) brightness(.58)`;
      context.drawImage(
        atlas,
        sourceX, sourceY, MOBILE_FRAME_WIDTH, MOBILE_FRAME_HEIGHT,
        (width - coverWidth) / 2, (height - coverHeight) / 2, coverWidth, coverHeight,
      );
      context.restore();
      const fit = Math.min(width / MOBILE_FRAME_WIDTH, height / MOBILE_FRAME_HEIGHT);
      const drawWidth = MOBILE_FRAME_WIDTH * fit;
      const drawHeight = MOBILE_FRAME_HEIGHT * fit;
      context.drawImage(
        atlas,
        sourceX, sourceY, MOBILE_FRAME_WIDTH, MOBILE_FRAME_HEIGHT,
        (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight,
      );
      lastDrawnFrame = frame;
      lastRequestedFrame = frame;
      const neighbourIndex = atlasIndex + direction;
      loadAtlas(neighbourIndex);
      for (const [index, image] of atlases) {
        if (index !== atlasIndex && index !== neighbourIndex) {
          image.src = "";
          atlases.delete(index);
        }
      }
    }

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
      if (mobile.matches) {
        if (visible && lastDrawnFrame !== (motion.matches ? 0 : Math.round(progress * (MOBILE_FRAME_COUNT - 1)))) drawMobileFrame();
        return;
      }
      if (!visible || motion.matches) return;
      if (!video.hasAttribute("src")) {
        video.src = desktopVideo;
        video.load();
      }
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
      if (mobile.matches) drawMobileFrame();
      requestUpdate();
    }

    function resetMedia() {
      if (video.hasAttribute("src")) {
        video.removeAttribute("src");
        video.load();
      }
      for (const image of atlases.values()) image.src = "";
      atlases.clear();
      lastDrawnFrame = -1;
      lastRequestedFrame = 0;
      requestUpdate();
    }

    // Keep only the latest requested position while the decoder finishes a seek.
    video.addEventListener("loadedmetadata", syncVideo);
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
      video.removeEventListener("loadedmetadata", syncVideo);
      video.removeEventListener("loadeddata", syncVideo);
      video.removeEventListener("seeked", syncVideo);
    };
  }, []);

  return (
    <section id="top" className="hero" ref={heroRef}>
      <div className="hero-sticky">
        <div className="hero-media" aria-hidden="true">
          <video ref={videoRef} className="hero-video" poster={poster} preload="metadata" muted playsInline />
          <canvas
            ref={canvasRef}
            className="hero-mobile-canvas"
            style={{ backgroundImage: `url(${mobilePoster})` }}
            aria-hidden="true"
          />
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
