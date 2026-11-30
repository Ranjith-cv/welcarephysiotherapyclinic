import { useState, useEffect, useRef } from "react";
import AboutClinic from "./AboutClinic.jsx";
import ServiceCards from "./ServiceCards.jsx";
import ClinicalDirectory from "./ClinicalDirectory.jsx";
import ClinicalFocus from "./ClinicalFocus.jsx";
import EquipmentSection from "./EquipmentSection.jsx";
import WhyChooseWelcare from "./WhyChooseWelcare.jsx";
import CareProcess from "./CareProcess.jsx";
import PatientTestimonials from "./PatientTestimonials.jsx";
import VisitBooking from "./VisitBooking.jsx";
import WelcareChatAssistant from "./WelcareChatAssistant.jsx";

const PHONE = "09633336625";
const PHONE_TXT = "096333 36625";
const SITE = "https://welcarephysiotherapyclinic.com/";
const MAP = "https://maps.google.com/maps?q=Welcare+Physiotherapy+clinic+Kunnummal+Rd+Kottacherry+Kanhangad";
const GOOGLE_REVIEWS = "https://www.google.com/search?q=Welcare+Physiotherapy+clinic+Kanhangad+reviews";
const ADDRESS = "Kunnummal Rd, Kottacherry, Puthiyavalapu, Kanhangad, Keralam 671315";

const HERO_FRAMES = Array.from(
  { length: 240 },
  (_, n) => `/frames/frame_${String(n).padStart(6, "0")}.jpg`
);

const GROUPS = [
  {
    t: "Pain care",
    summary: "Targeted relief for joint, muscle, and arthritic pain.",
    items: [
      "Back pain",
      "Knee pain",
      "Shoulder pain",
      "Hip pain",
      "Foot and ankle pain",
      "Arthritis treatment",
    ],
    s: "spine",
    featured: true,
  },
  {
    t: "Rehabilitation",
    summary: "Structured recovery after surgery, fractures, and spinal injury.",
    items: [
      "Post-surgery",
      "Post-surgical rehabilitation",
      "Spinal injuries",
      "Orthopaedics",
      "Therapeutic exercise",
      "Balance exercise therapy",
    ],
    s: "walk",
    featured: true,
  },
  {
    t: "Neuro and balance",
    summary: "Restoring coordination, stability, and daily functional independence.",
    items: [
      "Neurological physiotherapy",
      "Vestibular rehabilitation",
      "Occupational therapy",
    ],
    s: "brain",
  },
  {
    t: "Children and seniors",
    summary: "Gentle, age-appropriate physiotherapy for every stage of life.",
    items: ["Paediatric physiotherapy", "Geriatric physiotherapy"],
    s: "heart",
  },
  {
    t: "Hands-on and heat",
    summary: "Manual mobilization, soft-tissue release, and thermal care.",
    items: ["Massage", "Heat therapy", "Chiropractor"],
    s: "hands",
  },
  {
    t: "Water and inpatient",
    summary: "Low-impact aquatic conditioning and continuous clinical support.",
    items: ["Hydrotherapy training", "Inpatient", "Physical therapy"],
    s: "water",
  },
];

const SPECIALIZATIONS = [
  {
    id: "ortho",
    num: "01",
    label: "Orthopedic Rehabilitation",
    short: "Musculoskeletal, PIVD, knee & fracture recovery",
    title: "Orthopedic Rehabilitation",
    desc: "Focuses on musculoskeletal recovery, including Prolapsed Intervertebral Disc (PIVD), post-surgical knee replacement recovery, and sports fracture rehabilitation.",
    tags: [
      "Prolapsed Intervertebral Disc (PIVD)",
      "Post-surgical knee replacement recovery",
      "Sports fracture rehabilitation",
      "Musculoskeletal recovery",
    ],
    phases: ["Decompress & Stabilize", "Progressive Joint Loading", "Full Functional Return"],
    metric: "Musculoskeletal & Surgical Recovery",
    accent: "#2DD4BF",
    mode: "ortho",
  },
  {
    id: "neuro",
    num: "02",
    label: "Neurological Rehabilitation",
    short: "Nerve conditions & spinal cord injury programs",
    title: "Neurological Rehabilitation",
    desc: "Provides recovery programs for nerve-related conditions and spinal cord injuries to help patients regain mobility.",
    tags: [
      "Nerve-related conditions",
      "Spinal cord injuries",
      "Regaining mobility",
      "Neuromuscular retraining",
    ],
    phases: ["Neural Pathway Activation", "Motor Control & Balance", "Independent Mobility"],
    metric: "Nerve & Spinal Cord Recovery",
    accent: "#F3C167",
    mode: "neuro",
  },
  {
    id: "ages",
    num: "03",
    label: "Pediatric & Geriatric Care",
    short: "Children's development & senior mobility therapy",
    title: "Pediatric & Geriatric Care",
    desc: "Offers age-specific physical therapy tailored for children's developmental needs and mobility maintenance for older adults.",
    tags: [
      "Children's developmental needs",
      "Mobility maintenance for older adults",
      "Age-specific physical therapy",
      "Balance & posture support",
    ],
    phases: ["Gentle Baseline Check", "Age-Tailored Milestones", "Lifelong Strength & Balance"],
    metric: "All-Ages Mobility & Development",
    accent: "#38BDF8",
    mode: "ages",
  },
];

const WHY_US = [
  {
    num: "01",
    title: "Whole-movement diagnosis",
    desc: "We look beyond the sore spot to evaluate posture, joint alignment, and movement patterns so recovery actually lasts.",
  },
  {
    num: "02",
    title: "One-to-one clinical focus",
    desc: "Every session moves at your pace with hands-on guidance, clear explanations, and practical home exercise plans.",
  },
  {
    num: "03",
    title: "23 specialized treatments",
    desc: "From orthopaedic rehab and neurological care to hydrotherapy and heat therapy, all under one roof in Kanhangad.",
  },
  {
    num: "04",
    title: "5.0 ★ Google reputation",
    desc: "Trusted by patients across Kottacherry and Kanhangad with a 5.0 average rating across 110 verified Google reviews.",
  },
];

const STEPS = [
  ["Assess", "We listen, examine movement and find where the problem starts."],
  ["Plan", "A treatment plan built around your goals, work and daily routine."],
  ["Treat", "Manual therapy, exercise, heat, massage or hydrotherapy as needed."],
  ["Move on", "Home exercises and follow-ups so the relief lasts."],
];

const REVIEW_PILLARS = [
  {
    label: "Pain Relief & Mobility",
    detail: "Patients highlight thorough movement checks and steady relief for chronic back, knee, and shoulder pain.",
  },
  {
    label: "Post-Surgery & Stroke Care",
    detail: "Structured, patient-paced rehabilitation sessions that help families track measurable weekly progress.",
  },
  {
    label: "Clear Home Guidance",
    detail: "Simple, sustainable daily exercise routines so improvement continues well beyond clinic visits.",
  },
];

const FAQS = [
  {
    q: "Do I need a doctor\u2019s referral before visiting?",
    a: "You can book an initial physiotherapy assessment directly by calling 096333 36625 or requesting an appointment online. If you have prior X-rays, MRI reports, or surgical discharge notes, please bring them along.",
  },
  {
    q: "What conditions do you treat?",
    a: "We offer 23 treatments across pain care (back, knee, shoulder, hip, ankle, arthritis), post-surgical and orthopaedic rehabilitation, spinal injuries, neurological and vestibular care, paediatric and geriatric physiotherapy, manual therapy, heat therapy, and hydrotherapy training.",
  },
  {
    q: "What happens during my first appointment?",
    a: "Your physiotherapist takes time to listen to your symptoms, assess joint mobility and movement patterns, explain where the issue originates, and outline a tailored treatment and home-exercise plan.",
  },
  {
    q: "Do you provide post-surgical and stroke rehabilitation?",
    a: "Yes. We provide dedicated post-surgical rehabilitation, spinal injury recovery, neurological physiotherapy, balance therapy, and inpatient support tailored to your recovery stage.",
  },
  {
    q: "Where is Welcare located and what are your hours?",
    a: "We are located on Kunnummal Rd, Kottacherry, Puthiyavalapu, Kanhangad, Kerala 671315. The clinic is open today and closes at 6:00 PM.",
  },
];

function useReveal() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < (window.innerHeight || 800) + 120) {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting || e.boundingClientRect.top < (window.innerHeight || 800) + 120) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px 120px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, on];
}

function Reveal({ children, kind = "up", delay = 0, className = "" }) {
  const [ref, on] = useReveal();
  const cappedDelay = Math.min(delay, 140);
  return (
    <div
      ref={ref}
      className={`rv rv-${kind} ${on ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${cappedDelay}ms` }}
    >
      {children}
    </div>
  );
}

function Count({ to, dec = 0, suffix = "" }) {
  const ref = useRef(null);
  const [v, setV] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq && mq.matches) {
      setV(to);
      return;
    }

    let rafId = 0;
    let currentP = 0;
    let targetP = 0;
    let peakP = 0;

    const measureScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh * 0.96 - rect.top) / Math.max(vh * 0.30, 140);
      peakP = Math.max(peakP, Math.max(0, Math.min(1, raw)));
      targetP = peakP;
      if (!rafId) rafId = requestAnimationFrame(step);
    };

    const step = () => {
      const diff = targetP - currentP;
      if (Math.abs(diff) < 0.002) {
        currentP = targetP;
        rafId = 0;
      } else {
        currentP += diff * 0.16;
        rafId = requestAnimationFrame(step);
      }
      const ease = 1 - Math.pow(1 - currentP, 2.2);
      setV(to * ease);
    };

    measureScroll();
    window.addEventListener("scroll", measureScroll, { passive: true });
    window.addEventListener("resize", measureScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", measureScroll);
      window.removeEventListener("resize", measureScroll);
    };
  }, [to]);

  return (
    <span ref={ref}>
      {dec ? v.toFixed(dec) : Math.round(v)}
      {suffix}
    </span>
  );
}

function ServiceIcon({ kind }) {
  const props = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.75",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  if (kind === "spine") {
    return (
      <svg {...props}>
        <path d="M12 3v18" />
        <rect x="8.5" y="4.5" width="7" height="3" rx="1.5" />
        <rect x="8" y="10.5" width="8" height="3" rx="1.5" />
        <rect x="8.5" y="16.5" width="7" height="3" rx="1.5" />
      </svg>
    );
  }
  if (kind === "walk") {
    return (
      <svg {...props}>
        <circle cx="13" cy="5" r="2" />
        <path d="M10 21l2-6 3 2v4M9 11l3-2 3 2 2 2M8 14l2-3" />
      </svg>
    );
  }
  if (kind === "brain") {
    return (
      <svg {...props}>
        <path d="M9.5 4.5a3.5 3.5 0 0 0-3.5 3.5c0 .7.2 1.3.5 1.9A3.5 3.5 0 0 0 7 16.5a3 3 0 0 0 5 2V5a2.5 2.5 0 0 0-2.5-.5Z" />
        <path d="M14.5 4.5A3.5 3.5 0 0 1 18 8c0 .7-.2 1.3-.5 1.9A3.5 3.5 0 0 1 17 16.5a3 3 0 0 1-5 2V5a2.5 2.5 0 0 1 2.5-.5Z" />
      </svg>
    );
  }
  if (kind === "heart") {
    return (
      <svg {...props}>
        <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z" />
        <path d="M8.5 11h2l1.2-2.2 1.6 4.2 1.2-2h1.5" />
      </svg>
    );
  }
  if (kind === "hands") {
    return (
      <svg {...props}>
        <path d="M7 11V7a1.5 1.5 0 0 1 3 0v3m0-4a1.5 1.5 0 0 1 3 0v4m0-3a1.5 1.5 0 0 1 3 0v5.5a5.5 5.5 0 0 1-11 0V11a1.5 1.5 0 0 1 2 0Z" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <path d="M3 10c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
      <path d="M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
    </svg>
  );
}

/* Strictly scroll-driven canvas sequence using ./new vedio/frame_XXXXXX.jpg (no autoplay) */
function HeroVideoCanvas({ heroRef, heroContentRef, readoutRef, heroProgressBarRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    const total = HERO_FRAMES.length;
    const imgs = new Array(total);
    let currentFrame = 0;
    let targetFrame = 0;
    let drawnIdx = -1;
    let lastReadoutIdx = -1;
    let rafId = 0;
    let canvasW = 0;
    let canvasH = 0;
    let canvasDpr = 1;

    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext("2d", { alpha: false }) : null;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const syncCanvasSize = () => {
      if (!canvas || !ctx) return false;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return false;
      if (w !== canvasW || h !== canvasH || dpr !== canvasDpr) {
        canvasW = w;
        canvasH = h;
        canvasDpr = dpr;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return true;
      }
      return false;
    };

    const drawCover = (img) => {
      if (!ctx || !img || !img.complete || !img.naturalWidth) return;
      if (!canvasW || !canvasH) syncCanvasSize();
      if (!canvasW || !canvasH) return;

      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(canvasW / iw, canvasH / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = canvasW > 860 ? (canvasW - dw) * 0.65 : (canvasW - dw) * 0.5;
      const dy = (canvasH - dh) * 0.5;

      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const findNearestLoaded = (idx) => {
      if (imgs[idx]) return idx;
      for (let offset = 1; offset < total; offset++) {
        if (idx - offset >= 0 && imgs[idx - offset]) return idx - offset;
        if (idx + offset < total && imgs[idx + offset]) return idx + offset;
      }
      return -1;
    };

    const renderFrame = (idx, forceRedraw = false) => {
      const clamped = Math.max(0, Math.min(total - 1, idx));
      if (clamped !== lastReadoutIdx) {
        lastReadoutIdx = clamped;
        if (readoutRef.current) {
          readoutRef.current.textContent = `${String(clamped + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
        }
      }
      const loadedIdx = findNearestLoaded(clamped);
      if (loadedIdx !== -1 && (forceRedraw || loadedIdx !== drawnIdx)) {
        drawnIdx = loadedIdx;
        drawCover(imgs[loadedIdx]);
      }
    };

    const loadIndex = (i) =>
      new Promise((resolve) => {
        if (imgs[i]) return resolve(imgs[i]);
        const img = new Image();
        img.decoding = "async";
        if (i === 0) img.fetchPriority = "high";
        img.onload = async () => {
          try {
            if (img.decode) await img.decode();
          } catch {}
          if (cancelled) return resolve(null);
          imgs[i] = img;
          const wanted = Math.round(currentFrame);
          if (i === 0 || Math.abs(i - wanted) <= 2) {
            renderFrame(wanted, i === wanted);
          }
          resolve(img);
        };
        img.onerror = () => resolve(null);
        img.src = HERO_FRAMES[i];
      });

    syncCanvasSize();
    loadIndex(0).then(async () => {
      if (cancelled) return;
      const milestones = [];
      for (let m = 12; m < total - 1; m += 12) milestones.push(m);
      milestones.push(total - 1);
      await Promise.all(milestones.map((idx) => loadIndex(idx)));

      const remaining = [];
      for (let i = 1; i < total; i++) {
        if (!imgs[i]) remaining.push(i);
      }
      const batchSize = 16;
      for (let start = 0; start < remaining.length; start += batchSize) {
        if (cancelled) return;
        await Promise.all(
          remaining.slice(start, start + batchSize).map((idx) => loadIndex(idx))
        );
      }
    });

    const stepTween = () => {
      rafId = 0;
      if (cancelled) return;
      const diff = targetFrame - currentFrame;
      if (reducedMotion || Math.abs(diff) < 0.04) {
        currentFrame = targetFrame;
        renderFrame(Math.round(currentFrame));
        return;
      }
      currentFrame += diff * 0.22;
      renderFrame(Math.round(currentFrame));
      rafId = requestAnimationFrame(stepTween);
    };

    const onScroll = () => {
      const heroEl = heroRef.current;
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      const scrollable = Math.max(rect.height - window.innerHeight, 1);
      const raw = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      targetFrame = raw * (total - 1);

      if (heroProgressBarRef?.current) {
        heroProgressBarRef.current.style.transform = `scaleX(${raw})`;
      }

      if (heroContentRef?.current && !reducedMotion) {
        const lift = Math.max(0, (raw - 0.55) / 0.45);
        heroContentRef.current.style.transform = `translate3d(0, ${-lift * 28}px, 0)`;
        heroContentRef.current.style.opacity = String(Math.max(0.15, 1 - lift * 0.72));
      }

      if (reducedMotion) {
        currentFrame = targetFrame;
        renderFrame(Math.round(currentFrame));
      } else if (!rafId) {
        rafId = requestAnimationFrame(stepTween);
      }
    };

    const onResize = () => {
      if (syncCanvasSize()) {
        renderFrame(Math.round(currentFrame), true);
      }
      onScroll();
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [heroRef, heroContentRef, readoutRef]);

  return (
    <div className="hero-media" aria-hidden="true">
      <img
        src={HERO_FRAMES[0]}
        alt=""
        className="hero-poster"
        loading="eager"
        decoding="sync"
      />
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className="hero-overlay" />
    </div>
  );
}

/* Realistic Borderless Three.js 3D Anatomical Spine & Discs (No BG, No Border) */
function PhysioSpine3D() {
  const mountRef = useRef(null);
  const alignReadoutRef = useRef(null);

  useEffect(() => {
    const THREE = window.THREE;
    const container = mountRef.current;
    if (!THREE || !container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.05, 8.8);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    if (THREE.ACESFilmicToneMapping) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
    }
    container.appendChild(renderer.domElement);

    // 3-point anatomical studio lighting
    const hemi = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.0);
    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.45);
    keyLight.position.set(4.5, 6.5, 6);
    const rimLight = new THREE.DirectionalLight(0x5eead4, 0.9);
    rimLight.position.set(-5, -2, 4);
    const backLight = new THREE.DirectionalLight(0xf3c167, 0.55);
    backLight.position.set(0, -4, -5);
    scene.add(hemi, keyLight, rimLight, backLight);

    const spineGroup = new THREE.Group();
    scene.add(spineGroup);

    // Sculpted anatomical vertebral body profile (concave waist + cortical endplate rims)
    const bodyPts = [
      new THREE.Vector2(0.01, -0.135),
      new THREE.Vector2(0.42, -0.135),
      new THREE.Vector2(0.47, -0.105),
      new THREE.Vector2(0.4, 0),
      new THREE.Vector2(0.46, 0.105),
      new THREE.Vector2(0.41, 0.135),
      new THREE.Vector2(0.01, 0.135),
    ];
    const vertGeo = new THREE.LatheGeometry(bodyPts, 36);

    // Posterior neural arch & smooth sculpted processes
    const archGeo = new THREE.TorusGeometry(0.28, 0.055, 14, 28, Math.PI * 1.15);
    const transGeo = new THREE.CylinderGeometry(0.045, 0.065, 0.42, 16);
    const spinousGeo = new THREE.ConeGeometry(0.075, 0.42, 16);

    // Sculpted cushion-shaped intervertebral disc
    const discPts = [
      new THREE.Vector2(0.01, -0.06),
      new THREE.Vector2(0.37, -0.055),
      new THREE.Vector2(0.43, 0),
      new THREE.Vector2(0.37, 0.055),
      new THREE.Vector2(0.01, 0.06),
    ];
    const discGeo = new THREE.LatheGeometry(discPts, 32);

    const MatClass = THREE.MeshPhysicalMaterial || THREE.MeshStandardMaterial;
    const boneMat = new MatClass({
      color: 0xe9e3d5,
      roughness: 0.42,
      metalness: 0.04,
      clearcoat: 0.25,
      clearcoatRoughness: 0.35,
    });
    const processMat = new MatClass({
      color: 0xdfd8c8,
      roughness: 0.48,
      metalness: 0.04,
      clearcoat: 0.2,
    });
    const discMat = new MatClass({
      color: 0x0f766e,
      emissive: 0x0f766e,
      emissiveIntensity: 0.2,
      roughness: 0.18,
      metalness: 0.08,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
    });
    const nerveRootMat = new MatClass({
      color: 0xf3c167,
      emissive: 0xb45309,
      emissiveIntensity: 0.28,
      roughness: 0.28,
      clearcoat: 0.6,
    });

    const nerveCurveL = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.26, -0.17, -0.15),
      new THREE.Vector3(-0.56, -0.21, -0.12),
      new THREE.Vector3(-0.78, -0.34, 0.06),
    ]);
    const nerveCurveR = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.26, -0.17, -0.15),
      new THREE.Vector3(0.56, -0.21, -0.12),
      new THREE.Vector3(0.78, -0.34, 0.06),
    ]);
    const nerveGeoL = new THREE.TubeGeometry(nerveCurveL, 14, 0.018, 8, false);
    const nerveGeoR = new THREE.TubeGeometry(nerveCurveR, 14, 0.018, 8, false);

    const segments = [];
    const count = 9;
    for (let i = 0; i < count; i++) {
      const seg = new THREE.Group();
      const body = new THREE.Mesh(vertGeo, boneMat);

      const arch = new THREE.Mesh(archGeo, processMat);
      arch.rotation.x = Math.PI / 2;
      arch.rotation.z = Math.PI * 0.92;
      arch.position.set(0, 0, -0.18);

      const leftTrans = new THREE.Mesh(transGeo, processMat);
      leftTrans.rotation.z = Math.PI / 2.2;
      leftTrans.rotation.y = -0.25;
      leftTrans.position.set(-0.46, 0.02, -0.22);

      const rightTrans = new THREE.Mesh(transGeo, processMat);
      rightTrans.rotation.z = -Math.PI / 2.2;
      rightTrans.rotation.y = 0.25;
      rightTrans.position.set(0.46, 0.02, -0.22);

      const spinous = new THREE.Mesh(spinousGeo, processMat);
      spinous.rotation.x = -Math.PI * 0.62;
      spinous.position.set(0, -0.07, -0.52);

      seg.add(body, arch, leftTrans, rightTrans, spinous);

      if (i < count - 1) {
        const disc = new THREE.Mesh(discGeo, discMat);
        disc.position.y = -0.2;
        const nL = new THREE.Mesh(nerveGeoL, nerveRootMat);
        const nR = new THREE.Mesh(nerveGeoR, nerveRootMat);
        seg.add(disc, nL, nR);
      }

      const scale = 0.8 + (i / (count - 1)) * 0.24;
      seg.scale.setScalar(scale);
      seg.position.y = ((count - 1) / 2 - i) * 0.42;
      spineGroup.add(seg);
      segments.push(seg);
    }

    let scrollAlign = 0;
    let curAlign = 0;
    let dragX = 0.48;
    let dragY = 0.06;
    let targetDragX = 0.48;
    let targetDragY = 0.06;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let inView = false;
    let rafId = 0;

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();

    const updateScrollAlignment = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh * 0.88 - rect.top) / (vh * 0.68);
      scrollAlign = Math.min(Math.max(raw, 0), 1);
      if (inView && !rafId) rafId = requestAnimationFrame(render);
    };

    const onDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e) => {
      if (!dragging) return;
      targetDragX += (e.clientX - lastX) * 0.01;
      targetDragY = Math.max(-0.45, Math.min(0.45, targetDragY + (e.clientY - lastY) * 0.008));
      lastX = e.clientX;
      lastY = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(render);
    };
    const onUp = () => { dragging = false; };

    const render = (now) => {
      rafId = 0;
      if (!inView) return;

      curAlign += (scrollAlign - curAlign) * 0.1;
      dragX += (targetDragX - dragX) * 0.12;
      dragY += (targetDragY - dragY) * 0.12;

      const t = (now || 0) * 0.0007;
      const bendFactor = 1 - curAlign;
      segments.forEach((seg, i) => {
        const wave = Math.sin(i * 0.82 + 0.35);
        seg.position.x = wave * 0.34 * bendFactor;
        seg.position.z = Math.cos(i * 0.7) * 0.12 * (0.35 + 0.65 * curAlign);
        seg.rotation.z = -wave * 0.15 * bendFactor;
      });

      spineGroup.rotation.y = dragX + Math.sin(t * 0.65) * 0.24;
      spineGroup.rotation.x = dragY;

      if (alignReadoutRef.current) {
        const pct = Math.round(74 + curAlign * 26);
        alignReadoutRef.current.textContent = `Drag to rotate · Spinal alignment ${pct}%`;
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(render);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          updateScrollAlignment();
          if (!rafId) rafId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const canvasEl = renderer.domElement;
    canvasEl.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("scroll", updateScrollAlignment, { passive: true });
    window.addEventListener("resize", resize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      canvasEl.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("scroll", updateScrollAlignment);
      window.removeEventListener("resize", resize);
      [vertGeo, archGeo, transGeo, spinousGeo, discGeo, nerveGeoL, nerveGeoR].forEach((g) => g.dispose());
      [boneMat, processMat, discMat, nerveRootMat].forEach((m) => m.dispose());
      renderer.dispose();
      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, []);

  return (
    <div className="spine-3d-wrap">
      <div className="spine-3d-canvas" ref={mountRef} title="Drag to rotate 3D spine model" />
      <p className="spine-3d-caption" ref={alignReadoutRef}>
        Drag to rotate · Spinal alignment 74%
      </p>
    </div>
  );
}

/* Realistic Borderless 3D Synovial Ball-and-Socket Joint Model (No BG, No Border) */
function PhysioJoint3D({ mode }) {
  const mountRef = useRef(null);
  const modeRef = useRef(mode);
  modeRef.current = mode;

  useEffect(() => {
    const THREE = window.THREE;
    const container = mountRef.current;
    if (!THREE || !container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.1, 5.9);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    if (THREE.ACESFilmicToneMapping) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
    }
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xffffff, 0x09141a, 0.9);
    const key = new THREE.DirectionalLight(0xfff7ed, 1.55);
    key.position.set(4, 5, 5);
    const rim = new THREE.DirectionalLight(0x2dd4bf, 1.25);
    rim.position.set(-4, -2, 3);
    scene.add(hemi, key, rim);

    const root = new THREE.Group();
    scene.add(root);

    const MatClass = THREE.MeshPhysicalMaterial || THREE.MeshStandardMaterial;
    const boneMat = new MatClass({
      color: 0xebe5d7,
      roughness: 0.4,
      metalness: 0.05,
      clearcoat: 0.3,
    });
    const cartilageMat = new MatClass({
      color: 0x2dd4bf,
      emissive: 0x0f766e,
      emissiveIntensity: 0.25,
      roughness: 0.14,
      clearcoat: 0.95,
      clearcoatRoughness: 0.08,
    });
    const ligamentMat = new MatClass({
      color: 0xf3c167,
      emissive: 0xb45309,
      emissiveIntensity: 0.22,
      roughness: 0.28,
      clearcoat: 0.6,
    });

    // Proximal bone shaft + anatomical neck + spherical joint head (LatheGeometry)
    const femurPts = [
      new THREE.Vector2(0.01, -1.55),
      new THREE.Vector2(0.28, -1.55),
      new THREE.Vector2(0.22, -0.85),
      new THREE.Vector2(0.26, -0.35),
      new THREE.Vector2(0.36, -0.08),
      new THREE.Vector2(0.2, 0.18),
      new THREE.Vector2(0.01, 0.2),
    ];
    const shaftGeo = new THREE.LatheGeometry(femurPts, 32);
    const headGeo = new THREE.SphereGeometry(0.56, 32, 32);
    const capGeo = new THREE.SphereGeometry(0.585, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.56);

    const movingLimb = new THREE.Group();
    const shaft = new THREE.Mesh(shaftGeo, boneMat);
    shaft.rotation.z = -0.35;
    shaft.position.set(0.32, -0.15, 0);

    const head = new THREE.Mesh(headGeo, boneMat);
    head.position.set(-0.08, 0.12, 0);

    const cartilageCap = new THREE.Mesh(capGeo, cartilageMat);
    cartilageCap.position.set(-0.08, 0.12, 0);
    cartilageCap.rotation.z = 0.72;

    movingLimb.add(shaft, head, cartilageCap);

    // Glenoid / Acetabular Socket Cup
    const socketGeo = new THREE.SphereGeometry(0.76, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.44);
    const socketRimGeo = new THREE.TorusGeometry(0.74, 0.065, 16, 48);
    const socketGroup = new THREE.Group();
    const socketCup = new THREE.Mesh(socketGeo, boneMat);
    socketCup.rotation.z = 0.85;
    socketCup.position.set(-0.22, 0.24, 0);

    const socketRim = new THREE.Mesh(socketRimGeo, cartilageMat);
    socketRim.rotation.y = Math.PI / 2;
    socketRim.rotation.x = 0.85;
    socketRim.position.set(-0.18, 0.2, 0);
    socketGroup.add(socketCup, socketRim);

    // Sculpted ligament bands wrapping the joint capsule
    const ligCurve1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.62, 0.52, 0.42),
      new THREE.Vector3(-0.05, 0.26, 0.62),
      new THREE.Vector3(0.45, -0.45, 0.25),
    ]);
    const ligCurve2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.58, 0.45, -0.45),
      new THREE.Vector3(0.02, 0.14, -0.6),
      new THREE.Vector3(0.48, -0.5, -0.22),
    ]);
    const ligGeo1 = new THREE.TubeGeometry(ligCurve1, 24, 0.042, 12, false);
    const ligGeo2 = new THREE.TubeGeometry(ligCurve2, 24, 0.038, 12, false);
    const lig1 = new THREE.Mesh(ligGeo1, ligamentMat);
    const lig2 = new THREE.Mesh(ligGeo2, ligamentMat);

    // Mode-reactive vestibular / aquatic kinetic orbital gyro ring around joint
    const gyroGeo = new THREE.TorusGeometry(1.18, 0.022, 14, 72);
    const gyroMat = new MatClass({
      color: 0x2dd4bf,
      emissive: 0x0f766e,
      emissiveIntensity: 0.35,
      roughness: 0.18,
      metalness: 0.55,
      transparent: true,
      opacity: 0.68,
    });
    const gyroRing = new THREE.Mesh(gyroGeo, gyroMat);
    gyroRing.rotation.set(1.1, 0.35, 0);

    root.add(socketGroup, movingLimb, lig1, lig2, gyroRing);
    root.position.set(0.05, 0.12, 0);

    let scrollAngle = 0;
    let curScrollAngle = 0;
    let inView = false;
    let rafId = 0;

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();

    const updateScroll = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh - rect.top) / (vh + rect.height);
      scrollAngle = Math.min(Math.max(raw, 0), 1);
    };

    const modeColors = {
      ortho: 0x2dd4bf,
      neuro: 0xf3c167,
      ages: 0x38bdf8,
    };
    const modePostures = {
      ortho: { flex: 0.28, yaw: -0.25, gyro: 0.72 },
      neuro: { flex: -0.24, yaw: 0.55, gyro: 1.45 },
      ages: { flex: 0.1, yaw: 0.08, gyro: 0.32 },
    };
    let curFlex = 0.28;
    let curYaw = -0.25;
    let curGyro = 0.72;

    const render = (now) => {
      rafId = 0;
      if (!inView) return;
      const t = (now || 0) * 0.001;
      curScrollAngle += (scrollAngle - curScrollAngle) * 0.1;
      const mode = modeRef.current;
      const targetHex = modeColors[mode] || 0x2dd4bf;
      const targetPosture = modePostures[mode] || modePostures.ortho;
      curFlex += (targetPosture.flex - curFlex) * 0.08;
      curYaw += (targetPosture.yaw - curYaw) * 0.08;
      curGyro += (targetPosture.gyro - curGyro) * 0.08;

      const targetColor = new THREE.Color(targetHex);
      cartilageMat.color.lerp(targetColor, 0.08);
      gyroMat.color.lerp(targetColor, 0.08);

      root.rotation.y = curYaw + Math.sin(t * 0.55) * 0.3 + (curScrollAngle - 0.5) * 1.25;
      movingLimb.rotation.z = curFlex + Math.sin(t * 1.1) * 0.1 + (curScrollAngle - 0.5) * 0.34;
      movingLimb.rotation.x = Math.cos(t * 0.85) * 0.1;
      gyroRing.rotation.z = t * 0.9 + curScrollAngle * 1.6;
      gyroRing.rotation.x = curGyro + Math.sin(t * 0.5) * 0.22;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(render);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          updateScroll();
          if (!rafId) rafId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", resize);
      [shaftGeo, headGeo, capGeo, socketGeo, socketRimGeo, ligGeo1, ligGeo2, gyroGeo].forEach((g) => g.dispose());
      [boneMat, cartilageMat, ligamentMat, gyroMat].forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div className="spec-3d-box" ref={mountRef} aria-hidden="true" />;
}

/* Realistic Borderless 3D Hinged Knee & Meniscus Flexion Model (Why Choose Us Section) */
function PhysioKnee3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const THREE = window.THREE;
    const container = mountRef.current;
    if (!THREE || !container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.05, 6.8);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    if (THREE.ACESFilmicToneMapping) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
    }
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xffffff, 0x09141a, 0.9);
    const key = new THREE.DirectionalLight(0xfff7ed, 1.5);
    key.position.set(4, 6, 5);
    const rim = new THREE.DirectionalLight(0x2dd4bf, 1.25);
    rim.position.set(-5, -2, 4);
    scene.add(hemi, key, rim);

    const root = new THREE.Group();
    scene.add(root);

    const MatClass = THREE.MeshPhysicalMaterial || THREE.MeshStandardMaterial;
    const boneMat = new MatClass({
      color: 0xebe5d7,
      roughness: 0.4,
      metalness: 0.05,
      clearcoat: 0.28,
    });
    const meniscusMat = new MatClass({
      color: 0x2dd4bf,
      emissive: 0x0f766e,
      emissiveIntensity: 0.28,
      roughness: 0.16,
      clearcoat: 0.92,
    });
    const tendonMat = new MatClass({
      color: 0xf3c167,
      emissive: 0xb45309,
      emissiveIntensity: 0.24,
      roughness: 0.26,
      clearcoat: 0.6,
    });

    // Proximal femur shaft + flared condyles
    const femurPts = [
      new THREE.Vector2(0.01, 1.55),
      new THREE.Vector2(0.27, 1.55),
      new THREE.Vector2(0.24, 0.72),
      new THREE.Vector2(0.46, 0.22),
      new THREE.Vector2(0.48, 0.02),
      new THREE.Vector2(0.01, 0),
    ];
    const femurGeo = new THREE.LatheGeometry(femurPts, 32);
    const condyleGeo = new THREE.SphereGeometry(0.32, 24, 24);
    const femurGroup = new THREE.Group();
    const femur = new THREE.Mesh(femurGeo, boneMat);
    const condL = new THREE.Mesh(condyleGeo, boneMat);
    condL.position.set(-0.22, 0.12, 0);
    const condR = new THREE.Mesh(condyleGeo, boneMat);
    condR.position.set(0.22, 0.12, 0);
    femurGroup.add(femur, condL, condR);

    // Translucent teal meniscus cushion
    const meniscusGeo = new THREE.TorusGeometry(0.36, 0.085, 16, 40);
    const meniscus = new THREE.Mesh(meniscusGeo, meniscusMat);
    meniscus.rotation.x = Math.PI / 2;
    meniscus.scale.set(1.15, 0.85, 1);
    meniscus.position.y = -0.08;

    // Crossed ACL & PCL cruciate ligaments inside the joint notch
    const aclGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.44, 10);
    const acl = new THREE.Mesh(aclGeo, tendonMat);
    acl.position.set(-0.04, 0, 0.02);
    acl.rotation.z = 0.48;
    acl.rotation.x = 0.35;
    const pcl = new THREE.Mesh(aclGeo, tendonMat);
    pcl.position.set(0.04, 0, -0.03);
    pcl.rotation.z = -0.45;
    pcl.rotation.x = -0.3;

    // Articulating lower tibia + fibula + patella
    const tibiaGroup = new THREE.Group();
    tibiaGroup.position.set(0, -0.1, 0);
    const tibiaPts = [
      new THREE.Vector2(0.01, -0.02),
      new THREE.Vector2(0.46, -0.05),
      new THREE.Vector2(0.42, -0.22),
      new THREE.Vector2(0.24, -0.7),
      new THREE.Vector2(0.26, -1.55),
      new THREE.Vector2(0.01, -1.55),
    ];
    const tibiaGeo = new THREE.LatheGeometry(tibiaPts, 32);
    const tibia = new THREE.Mesh(tibiaGeo, boneMat);

    const patellaGeo = new THREE.SphereGeometry(0.21, 24, 20);
    const patella = new THREE.Mesh(patellaGeo, boneMat);
    patella.scale.set(1, 1.15, 0.65);
    patella.position.set(0, 0.14, 0.48);

    const tendonCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.48, 0.44),
      new THREE.Vector3(0, 0.14, 0.56),
      new THREE.Vector3(0, -0.45, 0.34),
    ]);
    const tendonGeo = new THREE.TubeGeometry(tendonCurve, 24, 0.055, 12, false);
    const tendon = new THREE.Mesh(tendonGeo, tendonMat);

    tibiaGroup.add(tibia, patella, tendon);
    root.add(femurGroup, meniscus, acl, pcl, tibiaGroup);
    root.rotation.y = -0.55;

    let scrollP = 0;
    let curP = 0;
    let dragY = -0.55;
    let targetDragY = -0.55;
    let dragging = false;
    let lastX = 0;
    let inView = false;
    let rafId = 0;

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();

    const updateScroll = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh - rect.top) / (vh + rect.height);
      scrollP = Math.min(Math.max(raw, 0), 1);
    };

    const onDown = (e) => { dragging = true; lastX = e.clientX; };
    const onMove = (e) => {
      if (!dragging) return;
      targetDragY += (e.clientX - lastX) * 0.012;
      lastX = e.clientX;
    };
    const onUp = () => { dragging = false; };

    const render = (now) => {
      rafId = 0;
      if (!inView) return;
      const t = (now || 0) * 0.0008;
      curP += (scrollP - curP) * 0.12;
      dragY += (targetDragY - dragY) * 0.12;

      const flex = Math.sin(curP * Math.PI) * 0.62;
      tibiaGroup.rotation.x = flex;
      root.rotation.y = dragY + (curP - 0.5) * 1.1 + Math.sin(t) * 0.18;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(render);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          updateScroll();
          if (!rafId) rafId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const canvasEl = renderer.domElement;
    canvasEl.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      canvasEl.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", resize);
      [femurGeo, condyleGeo, meniscusGeo, aclGeo, tibiaGeo, patellaGeo, tendonGeo].forEach((g) => g.dispose());
      [boneMat, meniscusMat, tendonMat].forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div className="why-3d-knee" ref={mountRef} aria-hidden="true" />;
}

/* Realistic Borderless 3D Kinetic Mobility Helix (Treatment Process Section) */
function PhysioRecovery3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const THREE = window.THREE;
    const container = mountRef.current;
    if (!THREE || !container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 7.2);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    if (THREE.ACESFilmicToneMapping) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
    }
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.0);
    const key = new THREE.DirectionalLight(0xfff7ed, 1.45);
    key.position.set(4, 5, 6);
    const rim = new THREE.DirectionalLight(0x2dd4bf, 1.1);
    rim.position.set(-4, -3, 4);
    scene.add(hemi, key, rim);

    const group = new THREE.Group();
    scene.add(group);

    const MatClass = THREE.MeshPhysicalMaterial || THREE.MeshStandardMaterial;
    const tealMat = new MatClass({
      color: 0x0f766e,
      emissive: 0x0f766e,
      emissiveIntensity: 0.18,
      roughness: 0.22,
      metalness: 0.25,
      clearcoat: 0.85,
    });
    const goldMat = new MatClass({
      color: 0xd99b26,
      emissive: 0xb45309,
      emissiveIntensity: 0.16,
      roughness: 0.25,
      metalness: 0.45,
      clearcoat: 0.75,
    });
    const boneMat = new MatClass({
      color: 0xe9e3d5,
      roughness: 0.38,
      clearcoat: 0.35,
    });

    // Twin physiological spiral strands + cross-bridge nodes (representing muscle fiber & nerve recovery)
    const ptsA = [];
    const ptsB = [];
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const x = (u - 0.5) * 4.4;
      const ang = u * Math.PI * 3.2;
      ptsA.push(new THREE.Vector3(x, Math.sin(ang) * 0.58, Math.cos(ang) * 0.58));
      ptsB.push(new THREE.Vector3(x, Math.sin(ang + Math.PI) * 0.58, Math.cos(ang + Math.PI) * 0.58));
    }
    const geoA = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptsA), 64, 0.075, 14, false);
    const geoB = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptsB), 64, 0.065, 14, false);
    const strandA = new THREE.Mesh(geoA, tealMat);
    const strandB = new THREE.Mesh(geoB, goldMat);
    group.add(strandA, strandB);

    const nodeGeo = new THREE.SphereGeometry(0.11, 18, 18);
    const rungGeo = new THREE.CylinderGeometry(0.025, 0.025, 1.12, 10);
    for (let i = 4; i <= steps - 4; i += 6) {
      const u = i / steps;
      const x = (u - 0.5) * 4.4;
      const ang = u * Math.PI * 3.2;
      const rung = new THREE.Mesh(rungGeo, boneMat);
      rung.position.set(x, 0, 0);
      rung.rotation.z = Math.PI / 2;
      rung.rotation.y = Math.PI / 2;
      rung.rotation.x = ang;
      group.add(rung);

      const n1 = new THREE.Mesh(nodeGeo, boneMat);
      n1.position.set(x, Math.sin(ang) * 0.58, Math.cos(ang) * 0.58);
      group.add(n1);
    }

    let scrollP = 0;
    let curP = 0;
    let inView = false;
    let rafId = 0;

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();

    const updateScroll = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh - rect.top) / (vh + rect.height);
      scrollP = Math.min(Math.max(raw, 0), 1);
    };

    const render = (now) => {
      rafId = 0;
      if (!inView) return;
      const t = (now || 0) * 0.0008;
      curP += (scrollP - curP) * 0.1;

      group.rotation.x = curP * Math.PI * 1.4 + t * 0.35;
      group.rotation.y = (curP - 0.5) * 0.55;
      group.rotation.z = 0.08;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(render);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          updateScroll();
          if (!rafId) rafId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", resize);
      [geoA, geoB, nodeGeo, rungGeo].forEach((g) => g.dispose());
      [tealMat, goldMat, boneMat].forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div className="process-3d-helix" ref={mountRef} aria-hidden="true" />;
}

/* Realistic Borderless 3D Equilibrium Gyroscope (Patient Trust / Reviews Section) */
function PhysioBalance3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const THREE = window.THREE;
    const container = mountRef.current;
    if (!THREE || !container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 5.4);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    if (THREE.ACESFilmicToneMapping) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
    }
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xffffff, 0x09141a, 0.9);
    const key = new THREE.DirectionalLight(0xfff7ed, 1.6);
    key.position.set(4, 5, 5);
    const rim = new THREE.DirectionalLight(0x2dd4bf, 1.25);
    rim.position.set(-4, -3, 4);
    scene.add(hemi, key, rim);

    const root = new THREE.Group();
    scene.add(root);

    const MatClass = THREE.MeshPhysicalMaterial || THREE.MeshStandardMaterial;
    const goldMat = new MatClass({
      color: 0xf3c167,
      emissive: 0xb45309,
      emissiveIntensity: 0.25,
      roughness: 0.18,
      metalness: 0.78,
      clearcoat: 1.0,
    });
    const tealMat = new MatClass({
      color: 0x2dd4bf,
      emissive: 0x0f766e,
      emissiveIntensity: 0.3,
      roughness: 0.16,
      metalness: 0.25,
      clearcoat: 0.95,
    });
    const pearlMat = new MatClass({
      color: 0xf7f5f0,
      roughness: 0.2,
      metalness: 0.1,
      clearcoat: 0.9,
    });

    const ringGeo1 = new THREE.TorusGeometry(1.18, 0.04, 18, 84);
    const ringGeo2 = new THREE.TorusGeometry(0.86, 0.032, 16, 72);
    const coreGeo = new THREE.SphereGeometry(0.38, 32, 32);
    const satGeo = new THREE.SphereGeometry(0.11, 20, 20);

    const outerRing = new THREE.Mesh(ringGeo1, goldMat);
    const innerRing = new THREE.Mesh(ringGeo2, tealMat);
    const core = new THREE.Mesh(coreGeo, pearlMat);

    const sat1 = new THREE.Mesh(satGeo, goldMat);
    sat1.position.set(1.18, 0, 0);
    const sat2 = new THREE.Mesh(satGeo, tealMat);
    sat2.position.set(0, 0.86, 0);

    outerRing.add(sat1);
    innerRing.add(sat2);
    root.add(outerRing, innerRing, core);

    let scrollP = 0;
    let curP = 0;
    let inView = false;
    let rafId = 0;

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();

    const updateScroll = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh - rect.top) / (vh + rect.height);
      scrollP = Math.min(Math.max(raw, 0), 1);
    };

    const render = (now) => {
      rafId = 0;
      if (!inView) return;
      const t = (now || 0) * 0.0009;
      curP += (scrollP - curP) * 0.1;

      outerRing.rotation.x = 0.55 + curP * 1.3 + Math.sin(t) * 0.2;
      outerRing.rotation.y = t * 0.55 + curP * 0.9;
      innerRing.rotation.y = -t * 0.75 + curP * 1.4;
      innerRing.rotation.z = 0.65 - curP * 0.8;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(render);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          updateScroll();
          if (!rafId) rafId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", resize);
      [ringGeo1, ringGeo2, coreGeo, satGeo].forEach((g) => g.dispose());
      [goldMat, tealMat, pearlMat].forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div className="reviews-3d-balance" ref={mountRef} aria-hidden="true" />;
}

export default function WelcareClinic() {
  const [navSolid, setNavSolid] = useState(false);
  const [navLightGlass, setNavLightGlass] = useState(false);
  const [activeNav, setActiveNav] = useState("");
  const [menu, setMenu] = useState(false);
  const [expandAll, setExpandAll] = useState(false);
  const [serviceFilter, setServiceFilter] = useState("all");
  const [activeSpec, setActiveSpec] = useState(SPECIALIZATIONS[0].id);
  const [openFaq, setOpenFaq] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "Back & Spine Pain",
    day: "Today",
    slot: "Morning · 9:30–1:00 PM",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const heroRef = useRef(null);
  const heroContentRef = useRef(null);
  const barRef = useRef(null);
  const heroProgressBarRef = useRef(null);
  const readoutRef = useRef(null);
  const stageRef = useRef(null);
  const processRef = useRef(null);
  const processBarRef = useRef(null);

  useEffect(() => {
    let lastSolid = false;
    let lastLightGlass = false;
    let lastStep = 0;
    let lastNav = "";
    const navIds = ["about", "services", "specializations", "care", "faq", "visit"];

    const onScroll = () => {
      const sy = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const p = docH > 0 ? Math.min(Math.max(sy / docH, 0), 1) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${p})`;
      }

      const nextSolid = sy > 40;
      if (nextSolid !== lastSolid) {
        lastSolid = nextSolid;
        setNavSolid(nextSolid);
      }

      // Switch between dark frosted glass (over Hero image) and off-white frosted glass (over all light sections)
      const topEl = document.getElementById("top");
      const overTop = topEl ? topEl.getBoundingClientRect().bottom > 45 : sy < 40;
      const nextLightGlass = !overTop;
      if (nextLightGlass !== lastLightGlass) {
        lastLightGlass = nextLightGlass;
        setNavLightGlass(nextLightGlass);
      }

      // Live scroll-spy for floating glassmorphism navbar
      let currentNav = "";
      for (const id of navIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          currentNav = id;
        }
      }
      if (currentNav !== lastNav) {
        lastNav = currentNav;
        setActiveNav(currentNav);
      }

      // Hero right-edge anatomical stage indicator
      if (heroRef.current && stageRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const scrollable = Math.max(rect.height - window.innerHeight, 1);
        const raw = Math.min(Math.max(-rect.top / scrollable, 0), 1);
        const stageIdx = raw < 0.34 ? 0 : raw < 0.7 ? 1 : 2;
        const labels = ["01 · Cervical Spine", "02 · Brachial Plexus", "03 · Thoracic Alignment"];
        if (stageRef.current.textContent !== labels[stageIdx]) {
          stageRef.current.textContent = labels[stageIdx];
        }
      }

      if (processRef.current) {
        const rect = processRef.current.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const procP = Math.min(Math.max((vh * 0.78 - rect.top) / Math.max(rect.height * 0.75, 1), 0), 1);
        if (processBarRef.current) {
          processBarRef.current.style.transform = `scaleX(${procP})`;
        }
        const stepIdx = Math.min(3, Math.floor(procP * 3.99));
        if (stepIdx !== lastStep) {
          lastStep = stepIdx;
          setActiveStep(stepIdx);
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const go = (id) => {
    setMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const digits = form.phone.replace(/\D/g, "");
    if (!form.name.trim() || digits.length !== 10) return;
    setSubmitted(true);
  };

  const currentSpec = SPECIALIZATIONS.find((s) => s.id === activeSpec) || SPECIALIZATIONS[0];

  return (
    <div className="wc">
      <style>{CSS}</style>
      <div className="bar" ref={barRef} style={{ transform: "scaleX(0)" }} />

      {/* FLOATING TRANSPARENT GLASSMORPHISM NAVBAR */}
      <header className={`nav ${navLightGlass ? "solid" : ""} ${menu ? "menu-open" : ""}`}>
        <button className="brand" onClick={() => go("top")} aria-label="Welcare Physiotherapy Clinic">
          <span className="brand-pill">
            <img
              src="./welcare-logo.png"
              alt="Welcare Physiotherapy Clinic"
              className="brand-logo-img"
            />
          </span>
        </button>

        <nav className={menu ? "open" : ""} aria-label="Primary navigation">
          {[
            ["about", "About"],
            ["services", "Services"],
            ["specializations", "Specializations"],
            ["care", "Process"],
            ["faq", "FAQ"],
            ["visit", "Contact"],
          ].map(([id, label]) => (
            <button
              key={id}
              className={activeNav === id ? "nav-active" : ""}
              onClick={() => go(id)}
            >
              {label}
            </button>
          ))}
          <button className="btn-nav" onClick={() => go("visit")}>
            Book Visit
          </button>
        </nav>

        <button
          className="burger"
          aria-label={menu ? "Close menu" : "Open menu"}
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          <i />
          <i />
        </button>
      </header>

      {/* 1. EDITORIAL HERO SECTION (Clean Scroll-Driven VEDIO Showcase, No Buttons, No 3D Overlay) */}
      <section id="top" className="hero" ref={heroRef}>
        <div className="hero-sticky">
          <HeroVideoCanvas
            heroRef={heroRef}
            heroContentRef={heroContentRef}
            readoutRef={readoutRef}
            heroProgressBarRef={heroProgressBarRef}
          />

          <div className="container hero-inner">
            <div className="hero-content" ref={heroContentRef}>
              <p className="hero-eyebrow">WELCARE PHYSIOTHERAPY · KANHANGAD</p>

              <h1>
                Move without <em className="serif-accent">pain.</em>
              </h1>

              <p className="hero-lead">
                Evidence-based spine, joint & recovery care.
              </p>

              <p className="hero-meta">
                Open today until 6 PM · 5.0 ★ from 110 Google reviews
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CLINICAL SPECIALTY STRIP */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((k) => (
            <span key={k}>
              {[
                "Back Pain",
                "Knee & Hip Care",
                "Shoulder Rehabilitation",
                "Spinal Injuries",
                "Post-Surgery Recovery",
                "Neurological Physiotherapy",
                "Vestibular Rehab",
                "Hydrotherapy Training",
                "Arthritis Care",
              ].map((item) => (
                <em key={item}>{item}</em>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* 2. ABOUT THE CLINIC (Draggable 3D Spine + 3D Stat Slab Cards) */}
      <AboutClinic />

      {/* 3. CORE SERVICES 3D COVERFLOW SHOWCASE */}
      <section id="services" className="section sc-showcase-sec">
        <div className="container">
          <div className="sc-showcase-head">
            <Reveal kind="up">
              <span className="eyebrow">PHYSIOTHERAPY SERVICES</span>
              <h2>
                What we <em className="serif-inline">treat</em>
              </h2>
              <p className="sc-showcase-sub">
                Six core physiotherapy programmes combining hands-on manual therapy, modern electrotherapy, and guided rehabilitation.
              </p>
            </Reveal>
          </div>
        </div>
        <ServiceCards embedded />
      </section>

      {/* 3B. COMPLETE CLINICAL DIRECTORY (Interactive Bento Showcase) */}
      <ClinicalDirectory />

      {/* 4. TREATMENT SPECIALIZATIONS (Responsive 3D Focus Cards Deck) */}
      <ClinicalFocus
        onSchedule={(preset) => {
          setForm((prev) => ({ ...prev, service: preset }));
          go("visit");
        }}
      />

      {/* 4B. OUR EQUIPMENT (Dual 3D Marquee + Clinical Equipment Groups) */}
      <EquipmentSection />

      {/* 5. WHY CHOOSE US (Interactive 3D Cards + Knee Stage Showcase) */}
      <WhyChooseWelcare />

      {/* 6. OUR TREATMENT PROCESS (3-Step Scroll Timeline + Interactive 3D Visuals) */}
      <CareProcess />

      {/* 7. PATIENT TESTIMONIALS (3D Gold Star Crest & Interactive Variety Pillars) */}
      <PatientTestimonials reviewsUrl={GOOGLE_REVIEWS} />

      {/* 8. FREQUENTLY ASKED QUESTIONS (Dark Card Accordion Layout) */}
      <section id="faq" className="section faq-sec">
        <div className="container faq-wrap">
          <div className="faq-head">
            <Reveal kind="up">
              <h2>
                Common questions <span className="faq-accent">before your visit</span>
              </h2>
              <p className="faq-sub">
                Not sure which treatment fits your condition? Our front desk will point you to the right clinician.
              </p>
              <a className="faq-call" href={`tel:${PHONE}`}>
                Call {PHONE_TXT}
              </a>
            </Reveal>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className={`faq-item ${isOpen ? "open" : ""}`}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true" />
                  </button>
                  <div className="faq-a-wrap" style={{ maxHeight: isOpen ? 420 : 0 }}>
                    <p className="faq-a">{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. CONTACT AND APPOINTMENT BOOKING (3D Sanctuary Card & Tactile 3D Dropdowns) */}
      <VisitBooking
        phone={PHONE}
        phoneTxt={PHONE_TXT}
        siteUrl={SITE}
        mapUrl={MAP}
        address={ADDRESS}
        form={form}
        setForm={setForm}
        submitted={submitted}
        setSubmitted={setSubmitted}
        onSubmit={handleBookingSubmit}
      />

      {/* 10. FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <button
              type="button"
              className="brand footer-logo"
              onClick={() => go("top")}
              aria-label="Welcare Physiotherapy Clinic"
            >
              <span className="brand-pill footer-pill">
                <img
                  src="./welcare-logo.png"
                  alt="Welcare Physiotherapy Clinic"
                  className="brand-logo-img"
                />
              </span>
            </button>
            <p>{ADDRESS}</p>
          </div>

          <div className="footer-links">
            <button onClick={() => go("about")}>About</button>
            <button onClick={() => go("services")}>Services</button>
            <button onClick={() => go("specializations")}>Specializations</button>
            <button onClick={() => go("care")}>Process</button>
            <button onClick={() => go("faq")}>FAQ</button>
            <a href={MAP} target="_blank" rel="noreferrer">
              Directions
            </a>
          </div>

          <div className="footer-contact">
            <a className="footer-phone" href={`tel:${PHONE}`}>
              {PHONE_TXT}
            </a>
            <span>Open today · Closes 6:00 PM</span>
            <button type="button" className="footer-top-btn" onClick={() => go("top")}>
              Back to top ↑
            </button>
          </div>
        </div>
      </footer>

      <a
        className={`float-call ${navSolid ? "visible" : ""}`}
        href={`tel:${PHONE}`}
        aria-label="Call Welcare Physiotherapy Clinic"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.6 3.6a1 1 0 01-.25 1z" />
        </svg>
      </a>

      <WelcareChatAssistant
        onBookService={(preset) => {
          setForm((prev) => ({ ...prev, service: preset }));
          go("visit");
        }}
      />
    </div>
  );
}

function ServiceCard({ g, i, forceOpen }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(forceOpen);
  }, [forceOpen]);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Reveal kind="tilt" delay={(i % 3) * 70} className={g.featured ? "sc-span" : ""}>
      <button
        className={`sc ${open ? "open" : ""} ${g.featured ? "featured" : ""}`}
        onClick={() => setOpen((prev) => !prev)}
        onPointerMove={onMove}
        aria-expanded={open}
      >
        <div className="sc-top">
          <span className="sc-icon">
            <ServiceIcon kind={g.s} />
          </span>
          <span className="sc-count">{g.items.length} services</span>
        </div>

        <h3>{g.t}</h3>
        <p className="sc-summary">{g.summary}</p>

        {!open && (
          <div className="sc-preview-chips">
            {g.items.slice(0, 3).map((x) => (
              <span key={x} className="sc-chip">
                {x}
              </span>
            ))}
            {g.items.length > 3 && (
              <span className="sc-chip more">+{g.items.length - 3}</span>
            )}
          </div>
        )}

        <div className="sc-list-wrap" style={{ maxHeight: open ? 420 : 0 }}>
          <ul>
            {g.items.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>

        <span className="sc-more">
          {open ? "Hide treatments −" : "View treatments +"}
        </span>
      </button>
    </Reveal>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

.wc {
  --obsidian: #0B2138;
  --obsidian-card: #122E4D;
  --teal: #009E49;
  --teal-hover: #00823B;
  --teal-bright: #16C167;
  --teal-soft: #E9F7EF;
  --gold: #0C4DA2;
  --gold-deep: #093C80;
  --red: #D92323;
  --alabaster: #FAF9F5;
  --stone: #F3F2EC;
  --ink: #0B2138;
  --muted: #4A5D73;
  --subtle: #64748B;
  --border: #E2E5E0;
  --white: #FFFFFF;
  --r-md: 14px;
  --r-lg: 20px;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  color: var(--ink);
  background: var(--alabaster);
  line-height: 1.65;
  overflow-x: clip;
  -webkit-font-smoothing: antialiased;
}
.wc *, .wc *::before, .wc *::after { box-sizing: border-box; }
.wc h1, .wc h2, .wc h3, .wc h4, .wc .brand {
  font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
  margin: 0;
  letter-spacing: -0.025em;
}
.wc p { margin: 0; }
:where(.wc button) { font: inherit; cursor: pointer; border: 0; background: none; color: inherit; }
.wc a { color: inherit; text-decoration: none; }
.wc :focus-visible { outline: 2px solid var(--teal); outline-offset: 3px; }

.serif-accent {
  font-family: 'Instrument Serif', Georgia, serif;
  font-style: italic;
  font-weight: 400;
  color: var(--gold);
  letter-spacing: 0;
}
.serif-inline {
  font-family: 'Instrument Serif', Georgia, serif;
  font-style: italic;
  font-weight: 400;
  color: var(--teal);
  letter-spacing: 0;
}

.container {
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 24px;
}

.bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 2.5px;
  background: linear-gradient(90deg, #009E49 0%, #0C4DA2 55%, #D92323 100%);
  transform-origin: 0 50%;
  z-index: 70;
}

/* FULL-TIME TRANSPARENT FROSTED GLASSMORPHISM NAVBAR */
.nav {
  position: fixed;
  top: 14px;
  left: 50%;
  transform: translateX(-50%);
  width: min(1160px, calc(100% - 32px));
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px 10px 22px;
  border-radius: 999px;
  color: var(--white);
  background: rgba(9, 20, 26, 0.24);
  backdrop-filter: blur(22px) saturate(180%);
  -webkit-backdrop-filter: blur(22px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.22);
  box-shadow: 0 10px 32px rgba(4, 10, 14, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.22);
  transition: background 0.3s ease, color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease, border-radius 0.25s ease;
}
.nav.solid {
  background: rgba(255, 255, 255, 0.26);
  backdrop-filter: blur(24px) saturate(190%);
  -webkit-backdrop-filter: blur(24px) saturate(190%);
  color: var(--obsidian);
  border-color: rgba(255, 255, 255, 0.62);
  box-shadow: 0 10px 32px rgba(9, 20, 26, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85);
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.08rem;
  font-weight: 700;
}
.brand-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(255, 255, 255, 0.45);
  box-shadow: 0 4px 14px rgba(2, 10, 14, 0.16);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.brand:hover .brand-pill {
  transform: translateY(-1px);
  box-shadow: 0 8px 20px rgba(2, 10, 14, 0.22);
}
.nav.solid .brand-pill {
  border-color: rgba(19, 32, 39, 0.12);
}
.brand-logo-img {
  display: block;
  height: 30px;
  width: auto;
  object-fit: contain;
}
.footer-pill {
  padding: 6px 14px;
}
.footer-pill .brand-logo-img {
  height: 36px;
}
.brand small {
  font-weight: 500;
  opacity: 0.72;
  font-size: 0.8rem;
  margin-left: 4px;
}
.logo {
  display: inline-flex;
  gap: 3px;
  align-items: flex-end;
  height: 19px;
}
.logo i {
  width: 4px;
  border-radius: 2px;
  background: var(--teal-bright);
  display: block;
}
.logo i:nth-child(1) { height: 10px; }
.logo i:nth-child(2) { height: 19px; background: var(--gold); }
.logo i:nth-child(3) { height: 13px; }
.nav.solid .logo i:nth-child(1),
.nav.solid .logo i:nth-child(3) { background: var(--teal); }
.nav.solid .logo i:nth-child(2) { background: var(--gold-deep); }

.nav nav {
  display: flex;
  align-items: center;
  gap: 2px;
}
.nav nav button {
  padding: 7px 12px;
  border-radius: 999px;
  font-size: 0.88rem;
  font-weight: 500;
  transition: background 0.2s ease, color 0.2s ease;
}
.nav nav button:hover {
  background: rgba(255, 255, 255, 0.1);
}
.nav nav button.nav-active {
  background: rgba(22, 193, 103, 0.24);
  color: var(--teal-bright);
  font-weight: 600;
}
.nav.solid nav button:hover {
  background: rgba(11, 33, 56, 0.06);
  color: var(--obsidian);
}
.nav.solid nav button.nav-active {
  background: rgba(0, 158, 73, 0.14);
  color: #00823B;
  font-weight: 700;
}
.nav nav .btn-nav {
  margin-left: 6px;
  background: #009E49;
  color: #FFFFFF;
  font-weight: 600;
  padding: 8px 17px;
}
.nav nav .btn-nav:hover {
  background: #00823B;
  color: #FFFFFF;
}
.nav.solid nav .btn-nav {
  background: #009E49;
  color: #FFFFFF;
}
.nav.solid nav .btn-nav:hover {
  background: #0C4DA2;
  color: #FFFFFF;
}
.burger {
  display: none;
  width: 38px;
  height: 38px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 6px;
}
.burger i {
  width: 20px;
  height: 1.75px;
  background: currentColor;
  border-radius: 2px;
}

/* Shared Buttons & Eyebrows */
.eyebrow {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--teal);
  margin-bottom: 12px;
}
.eyebrow.light { color: var(--teal-bright); }
.wc h2 {
  font-size: clamp(2rem, 3.8vw, 2.9rem);
  line-height: 1.1;
  font-weight: 700;
  color: var(--obsidian);
}
.wc h2.light-heading { color: var(--alabaster); }
.section { padding: 96px 0; scroll-margin-top: 96px; }
.stone-sec { background: var(--stone); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
.obsidian-sec { background: var(--obsidian); color: var(--alabaster); }

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px 24px;
  border-radius: 999px;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 600;
  font-size: 0.94rem;
  transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}
.btn.primary {
  background: var(--teal);
  color: var(--white);
}
.btn.primary:hover {
  background: var(--teal-hover);
  transform: translateY(-1px);
  box-shadow: 0 10px 24px rgba(15, 118, 110, 0.24);
}
.btn.gold {
  background: var(--gold);
  color: var(--obsidian);
}
.btn.gold:hover {
  background: #F6CD80;
  transform: translateY(-1px);
  box-shadow: 0 10px 24px rgba(243, 193, 103, 0.25);
}
.btn.ghost-light {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.28);
  color: var(--white);
  backdrop-filter: blur(10px);
}
.btn.ghost-light:hover {
  background: rgba(255, 255, 255, 0.16);
  border-color: rgba(255, 255, 255, 0.56);
}
.btn.outline {
  background: var(--white);
  border: 1px solid var(--border);
  color: var(--obsidian);
}
.btn.outline:hover {
  border-color: var(--teal);
  color: var(--teal);
  background: var(--teal-soft);
}
.btn.full { width: 100%; }
.btn-outline-sm {
  padding: 9px 16px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--white);
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--obsidian);
  transition: border-color 0.2s ease, color 0.2s ease;
}
.btn-outline-sm:hover { border-color: var(--teal); color: var(--teal); }
.btn-text {
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--teal);
}
.btn-text:hover { text-decoration: underline; }
.btn-text-light {
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--teal-bright);
}
.btn-text-light:hover { text-decoration: underline; }

/* 1. EDITORIAL HERO */
.hero {
  position: relative;
  height: 205vh;
  background: var(--obsidian);
  color: var(--white);
}
.hero-sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  min-height: 600px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
}
.hero-media {
  position: absolute;
  inset: 0;
  z-index: 0;
}
.hero-poster,
.hero-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 65% center;
  display: block;
}
.hero-overlay {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 91% 86%, rgba(9, 20, 26, 0.96) 0%, rgba(9, 20, 26, 0.68) 10%, transparent 22%),
    linear-gradient(100deg, rgba(9, 20, 26, 0.88) 0%, rgba(9, 20, 26, 0.56) 44%, rgba(9, 20, 26, 0.18) 100%),
    linear-gradient(to top, rgba(9, 20, 26, 0.82) 0%, transparent 28%);
}
.hero-inner {
  position: relative;
  z-index: 2;
  padding-top: 44px;
}
.hero-content {
  max-width: 540px;
  will-change: transform, opacity;
  animation: heroEnter 0.85s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes heroEnter {
  from { opacity: 0; transform: translate3d(0, 18px, 0); }
  to { opacity: 1; transform: none; }
}
.hero-eyebrow {
  font-size: 0.76rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--teal-bright);
  margin-bottom: 16px;
}
.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--teal-bright);
  display: inline-block;
  flex-shrink: 0;
}
.hero h1 {
  font-size: clamp(3rem, 6.6vw, 5.1rem);
  line-height: 1.06;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--alabaster);
}
.hero-lead {
  margin-top: 20px;
  font-size: clamp(1.05rem, 1.45vw, 1.22rem);
  color: rgba(247, 245, 240, 0.86);
}
.hero-meta {
  margin-top: 18px;
  font-size: 0.9rem;
  color: rgba(250, 249, 245, 0.92);
  letter-spacing: 0.01em;
}

.hero-footer-bar {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 24px;
  z-index: 2;
}
.hero-footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.8rem;
  color: rgba(226, 232, 240, 0.72);
}
.scroll-cue {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}
.scroll-wheel {
  width: 18px;
  height: 28px;
  border: 1.5px solid rgba(255, 255, 255, 0.45);
  border-radius: 999px;
  position: relative;
  display: inline-block;
}
.scroll-wheel::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 5px;
  width: 3px;
  height: 6px;
  margin-left: -1.5px;
  background: var(--gold);
  border-radius: 2px;
  animation: wheel 1.8s ease-in-out infinite;
}
@keyframes wheel {
  0% { transform: translateY(0); opacity: 1; }
  100% { transform: translateY(10px); opacity: 0; }
}
.hero-telemetry {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}
.stage-readout {
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--teal-bright);
  letter-spacing: 0.04em;
}
.hero-track-mini {
  width: 68px;
  height: 2px;
  background: rgba(255, 255, 255, 0.16);
  border-radius: 999px;
  overflow: hidden;
  display: inline-block;
}
.hero-track-mini i {
  display: block;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, var(--teal-bright), var(--gold));
  transform-origin: 0 50%;
}
.frame-readout {
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.08em;
  background: rgba(9, 20, 26, 0.7);
  backdrop-filter: blur(8px);
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
}

/* Ticker */
.ticker {
  background: var(--obsidian-card);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  overflow: hidden;
  white-space: nowrap;
  padding: 13px 0;
}
.ticker-track {
  display: inline-flex;
  animation: mq 38s linear infinite;
}
.ticker-track span { display: inline-flex; }
.ticker-track em {
  font-style: normal;
  font-size: 0.86rem;
  font-weight: 500;
  color: rgba(247, 245, 240, 0.76);
  padding: 0 24px;
  position: relative;
}
.ticker-track em::after {
  content: "◆";
  font-size: 0.5rem;
  position: absolute;
  right: -3px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--gold);
}
@keyframes mq { to { transform: translateX(-50%); } }

/* 2. ABOUT + BORDERLESS REALISTIC 3D SPINE */
.about-grid {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: clamp(32px, 5vw, 68px);
  align-items: center;
}
.about-3d-stage {
  background: transparent;
  border: none;
  padding: 0;
}
.spine-3d-wrap {
  position: relative;
  height: 430px;
  background: transparent;
  border: none;
  cursor: grab;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.spine-3d-wrap:active { cursor: grabbing; }
.spine-3d-canvas {
  width: 100%;
  flex: 1;
  min-height: 0;
}
.spine-3d-canvas canvas {
  width: 100%;
  height: 100%;
  display: block;
}
.spine-3d-caption {
  margin-top: 6px;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--teal);
  font-variant-numeric: tabular-nums;
}
.badge-dark {
  display: inline-block;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(45, 212, 191, 0.14);
  border: 1px solid rgba(45, 212, 191, 0.28);
  color: var(--teal-bright);
  font-size: 0.76rem;
  font-weight: 600;
}

.body-lg {
  margin-top: 18px;
  font-size: 1.06rem;
  color: var(--muted);
}
.stats-row {
  margin-top: 34px;
  padding-top: 28px;
  border-top: 1px solid var(--border);
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  perspective: 1100px;
}
.stat-item {
  position: relative;
  border-radius: 22px;
  padding: 22px 20px 24px;
  transform-style: preserve-3d;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.35s ease;
  animation: statFloat3D 6s ease-in-out infinite;
}
.stat-item:nth-child(2) { animation-delay: -2s; }
.stat-item:nth-child(3) { animation-delay: -4s; }
@keyframes statFloat3D {
  0%, 100% { transform: perspective(900px) rotateX(2deg) rotateY(-2deg) translateY(0px); }
  50% { transform: perspective(900px) rotateX(-2deg) rotateY(3deg) translateY(-5px); }
}
.stat-item:hover {
  animation-play-state: paused;
  transform: perspective(800px) translateY(-8px) rotateX(6deg) rotateY(-4deg) scale(1.02);
}

.stat-v-green {
  background: linear-gradient(155deg, #FFFFFF 0%, #E6F6ED 100%);
  border: 1.5px solid rgba(0, 158, 73, 0.24);
  box-shadow: 0 5px 0 rgba(0, 158, 73, 0.16), 0 18px 34px rgba(11, 33, 56, 0.08), inset 0 1px 0 #FFFFFF;
}
.stat-v-green:hover {
  border-color: #009E49;
  box-shadow: 0 7px 0 rgba(0, 158, 73, 0.22), 0 24px 44px rgba(0, 158, 73, 0.16);
}
.stat-v-blue {
  background: linear-gradient(155deg, #FFFFFF 0%, #EBF2FC 100%);
  border: 1.5px solid rgba(12, 77, 162, 0.24);
  box-shadow: 0 5px 0 rgba(12, 77, 162, 0.16), 0 18px 34px rgba(11, 33, 56, 0.08), inset 0 1px 0 #FFFFFF;
}
.stat-v-blue:hover {
  border-color: #0C4DA2;
  box-shadow: 0 7px 0 rgba(12, 77, 162, 0.22), 0 24px 44px rgba(12, 77, 162, 0.16);
}
.stat-v-red {
  background: linear-gradient(155deg, #FFFFFF 0%, #FDEEEE 100%);
  border: 1.5px solid rgba(217, 35, 35, 0.22);
  box-shadow: 0 5px 0 rgba(217, 35, 35, 0.15), 0 18px 34px rgba(11, 33, 56, 0.08), inset 0 1px 0 #FFFFFF;
}
.stat-v-red:hover {
  border-color: #D92323;
  box-shadow: 0 7px 0 rgba(217, 35, 35, 0.22), 0 24px 44px rgba(217, 35, 35, 0.16);
}

.stat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 14px;
  transform: translateZ(18px);
}
.stat-tag {
  font-size: 0.66rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 4px 8px;
  border-radius: 999px;
  white-space: nowrap;
}
.stat-v-green .stat-tag { background: rgba(0, 158, 73, 0.12); color: #00823B; }
.stat-v-blue .stat-tag { background: rgba(12, 77, 162, 0.12); color: #0C4DA2; }
.stat-v-red .stat-tag { background: rgba(217, 35, 35, 0.11); color: #B91C1C; }

/* 3D Micro-Scenes Inside Stat Cards */
.stat-3d {
  position: relative;
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  transform-style: preserve-3d;
}
.stat-3d-orbit .s3d-ring {
  position: absolute;
  inset: 2px;
  border-radius: 50%;
  border: 1.5px solid #009E49;
}
.stat-3d-orbit .s3d-ring.r1 { animation: statOrbA 5s linear infinite; }
.stat-3d-orbit .s3d-ring.r2 { inset: -1px; border-color: rgba(0, 158, 73, 0.38); border-style: dashed; animation: statOrbB 7s linear infinite; }
.stat-3d-orbit .s3d-core {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #A7F3D0, #009E49);
  box-shadow: 0 0 10px rgba(0, 158, 73, 0.6);
}
@keyframes statOrbA { from { transform: rotateX(60deg) rotateY(16deg) rotateZ(0deg); } to { transform: rotateX(60deg) rotateY(16deg) rotateZ(360deg); } }
@keyframes statOrbB { from { transform: rotateX(-52deg) rotateY(28deg) rotateZ(360deg); } to { transform: rotateX(-52deg) rotateY(28deg) rotateZ(0deg); } }

.stat-3d-bars {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  padding: 5px;
  animation: statRock 4.2s ease-in-out infinite;
}
.stat-3d-bars .s3d-bar {
  width: 4.5px;
  border-radius: 999px;
  background: linear-gradient(180deg, #60A5FA, #0C4DA2);
  transform-origin: bottom center;
}
.stat-3d-bars .b1 { height: 10px; animation: statPulseBar 2s ease-in-out infinite 0s; }
.stat-3d-bars .b2 { height: 18px; animation: statPulseBar 2s ease-in-out infinite 0.2s; }
.stat-3d-bars .b3 { height: 14px; animation: statPulseBar 2s ease-in-out infinite 0.4s; }
.stat-3d-bars .b4 { height: 22px; animation: statPulseBar 2s ease-in-out infinite 0.6s; }
@keyframes statRock { 0%, 100% { transform: rotateY(-18deg); } 50% { transform: rotateY(18deg); } }
@keyframes statPulseBar { 0%, 100% { transform: scaleY(0.55); opacity: 0.7; } 50% { transform: scaleY(1); opacity: 1; } }

.stat-3d-prism {
  animation: statSpinPrism 6s linear infinite;
}
.stat-3d-prism .s3d-layer {
  position: absolute;
  width: 18px;
  height: 18px;
  border-radius: 5px;
  border: 1.5px solid rgba(217, 35, 35, 0.55);
  background: linear-gradient(135deg, rgba(254, 202, 202, 0.85), rgba(217, 35, 35, 0.75));
}
.stat-3d-prism .l1 { transform: translateZ(-5px) rotate(45deg); opacity: 0.55; }
.stat-3d-prism .l2 { transform: translateZ(0px) rotate(45deg); opacity: 0.8; }
.stat-3d-prism .l3 { transform: translateZ(5px) rotate(45deg); box-shadow: 0 0 10px rgba(217, 35, 35, 0.4); }
@keyframes statSpinPrism { from { transform: rotateX(18deg) rotateY(0deg); } to { transform: rotateX(18deg) rotateY(360deg); } }

.stat-item strong {
  display: block;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: clamp(2.2rem, 3.3vw, 2.95rem);
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: -0.03em;
  color: var(--obsidian);
  font-variant-numeric: tabular-nums;
  transform: translateZ(24px);
}
.stat-v-green strong { color: #009E49; }
.stat-v-blue strong { color: #0C4DA2; }
.stat-v-red strong { color: #D92323; }
.stat-item > span {
  display: block;
  margin-top: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  color: #3B4E63;
  transform: translateZ(14px);
}

/* 3. CORE SERVICES 3D SHOWCASE */
.sc-showcase-sec {
  background: #F3F2EC;
  color: #0B2138;
  border-top: 1px solid #E2E5E0;
  border-bottom: 1px solid #E2E5E0;
  padding-bottom: 76px;
  overflow-x: clip;
}
.sc-showcase-head {
  text-align: center;
  max-width: 640px;
  margin: 0 auto 28px;
}
.sc-showcase-sub {
  margin: 12px auto 0;
  color: #4A5D73;
  font-size: 1rem;
  line-height: 1.65;
}

/* 3B. SERVICES BENTO GRID */
.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}
.section-sub {
  margin-top: 10px;
  color: var(--muted);
  max-width: 560px;
}
.services-controls {
  margin-top: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}
.filter-pills {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 8px;
}
.filter-pill {
  padding: 8px 15px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--white);
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--muted);
  transition: all 0.2s ease;
}
.filter-pill:hover {
  border-color: var(--teal);
  color: var(--teal);
}
.filter-pill.active {
  background: var(--obsidian);
  border-color: var(--obsidian);
  color: var(--alabaster);
}
.services-bento {
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 18px;
}
.services-bento > div {
  grid-column: span 6;
}
@media (min-width: 981px) {
  .services-bento > div:nth-child(1),
  .services-bento > div:nth-child(2) {
    grid-column: span 6;
  }
  .services-bento > div:nth-child(n + 3) {
    grid-column: span 3;
  }
  .services-bento.filtered > div {
    grid-column: span 6;
  }
}
.sc {
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 100%;
  text-align: left;
  background: var(--white);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  padding: 26px;
  display: flex;
  flex-direction: column;
  transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;
}
.sc::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  background: radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(15, 118, 110, 0.08), transparent 60%);
  transition: opacity 0.25s ease;
}
.sc:hover::after { opacity: 1; }
.sc.featured {
  background: linear-gradient(150deg, #FFFFFF 0%, #F4FAF9 100%);
  border-color: #CCE5E1;
}
.sc:hover {
  border-color: var(--teal);
  transform: translateY(-3px);
  box-shadow: 0 16px 34px rgba(9, 20, 26, 0.08);
}
.sc.open { border-color: var(--teal); }
.sc-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}
.sc-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--teal-soft);
  color: var(--teal);
  display: grid;
  place-items: center;
}
.sc-count {
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--subtle);
}
.sc h3 {
  font-size: 1.22rem;
  font-weight: 700;
  color: var(--obsidian);
}
.sc-summary {
  margin-top: 8px;
  font-size: 0.92rem;
  color: var(--muted);
}
.sc-preview-chips {
  margin-top: 14px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.sc-chip {
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--alabaster);
  border: 1px solid var(--border);
  font-size: 0.78rem;
  color: var(--obsidian);
  font-weight: 500;
}
.sc-chip.more {
  background: var(--teal-soft);
  border-color: transparent;
  color: var(--teal);
  font-weight: 600;
}
.sc-list-wrap {
  overflow: hidden;
  transition: max-height 0.38s ease;
}
.sc ul {
  list-style: none;
  margin: 16px 0 0;
  padding: 14px 0 0;
  border-top: 1px solid var(--border);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 0 16px;
}
.sc li {
  padding: 6px 0 6px 18px;
  position: relative;
  font-size: 0.9rem;
  color: var(--ink);
}
.sc li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 14px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--teal);
}
.sc-more {
  margin-top: auto;
  padding-top: 16px;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--teal);
}

/* 4. SPECIALIZATIONS + VARIED ANIMATED STUDIO */
.spec-layout {
  margin-top: 38px;
  display: grid;
  grid-template-columns: 0.9fr 1.3fr;
  gap: 24px;
  align-items: stretch;
}
.spec-tabs {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.spec-tab {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 20px 22px;
  border-radius: var(--r-md);
  border: 1px solid var(--border);
  background: var(--white);
  color: var(--obsidian);
  text-align: left;
  transition: transform 0.25s ease, border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
}
.spec-active-bar {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3.5px;
  background: var(--spec-accent, var(--teal));
  transform: scaleY(0);
  transform-origin: center;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.spec-tab.active .spec-active-bar { transform: scaleY(1); }
.spec-tab-body {
  display: grid;
  gap: 4px;
}
.spec-tab-top {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.spec-tab-top small {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--teal);
}
.spec-live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--spec-accent, var(--gold));
  box-shadow: 0 0 0 4px rgba(45, 212, 191, 0.16);
  animation: specPulse 1.8s ease-in-out infinite;
}
@keyframes specPulse {
  50% { transform: scale(1.25); opacity: 0.7; }
}
.spec-tab-body strong {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 700;
  font-size: 1.04rem;
}
.spec-tab-short {
  font-size: 0.84rem;
  color: var(--muted);
}
.spec-tab:hover {
  border-color: var(--teal);
  transform: translateX(3px);
  box-shadow: 0 10px 24px rgba(9, 20, 26, 0.06);
}
.spec-tab.active {
  background: var(--obsidian);
  border-color: var(--obsidian);
  color: var(--alabaster);
  transform: translateX(4px);
  box-shadow: 0 18px 36px rgba(9, 20, 26, 0.16);
}
.spec-tab.active small { color: var(--spec-accent, var(--gold)); }
.spec-tab.active .spec-tab-short { color: rgba(247, 245, 240, 0.7); }
.spec-tab .arrow { opacity: 0.45; transition: transform 0.2s ease, opacity 0.2s ease; }
.spec-tab.active .arrow { opacity: 1; color: var(--spec-accent, var(--gold)); transform: translateX(3px); }

.spec-panel {
  background: linear-gradient(145deg, #0E1F27 0%, #09141A 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: var(--r-lg);
  padding: clamp(26px, 4vw, 38px);
  color: var(--alabaster);
  display: flex;
  flex-direction: column;
  justify-content: center;
  box-shadow: 0 24px 52px rgba(9, 20, 26, 0.15);
}
.spec-animate-in {
  animation: specReveal 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes specReveal {
  from { opacity: 0; transform: translate3d(0, 12px, 0); }
  to { opacity: 1; transform: none; }
}
.spec-panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
}
.spec-3d-box {
  width: 175px;
  height: 175px;
  flex-shrink: 0;
  background: transparent;
  border: none;
}
.spec-3d-box canvas {
  width: 100%;
  height: 100%;
  display: block;
}
.spec-panel h3 {
  margin-top: 14px;
  font-size: clamp(1.3rem, 2.1vw, 1.65rem);
  color: var(--alabaster);
}
.spec-panel p {
  margin-top: 12px;
  color: rgba(247, 245, 240, 0.8);
  font-size: 1rem;
}
.spec-motion-strip {
  margin-top: 20px;
  padding: 14px 16px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(255, 255, 255, 0.08);
  display: grid;
  gap: 12px;
}
.spec-wave-svg {
  width: 100%;
  height: 30px;
  display: block;
}
.spec-wave-path {
  fill: none;
  stroke: var(--spec-accent, var(--teal-bright));
  stroke-width: 2;
  stroke-linecap: round;
  stroke-dasharray: 420;
  stroke-dashoffset: 420;
  animation: waveDraw 1.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
@keyframes waveDraw {
  to { stroke-dashoffset: 0; }
}
.spec-phases {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.spec-phase-item {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 0.79rem;
  font-weight: 500;
  color: rgba(247, 245, 240, 0.86);
  animation: specReveal 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.spec-phase-item i {
  font-style: normal;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--spec-accent, var(--teal-bright));
}
.spec-tags {
  margin-top: 20px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.spec-tag {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: var(--alabaster);
  padding: 6px 13px;
  border-radius: 999px;
  font-size: 0.83rem;
  font-weight: 500;
  animation: specReveal 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.spec-actions {
  margin-top: 28px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
}

/* 5. WHY CHOOSE US (Editorial Split) */
.why-split {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: clamp(28px, 4vw, 56px);
  align-items: start;
}
.why-lead {
  margin-top: 16px;
  color: rgba(247, 245, 240, 0.75);
  font-size: 1rem;
}
.why-badge-row {
  margin-top: 24px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.why-pill {
  padding: 7px 14px;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--gold);
  background: rgba(243, 193, 103, 0.1);
  border: 1px solid rgba(243, 193, 103, 0.28);
}
.why-3d-knee {
  margin-top: 18px;
  height: 285px;
  width: 100%;
  background: transparent;
  border: none;
  cursor: grab;
}
.why-3d-knee:active { cursor: grabbing; }
.why-3d-knee canvas {
  width: 100%;
  height: 100%;
  display: block;
}
.why-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}
.why-card {
  height: 100%;
  padding: 26px;
  border-radius: var(--r-lg);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.12);
  transition: border-color 0.25s ease, transform 0.25s ease, background 0.25s ease;
}
.why-card:hover {
  border-color: rgba(45, 212, 191, 0.45);
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.07);
}
.why-num {
  display: inline-block;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--gold);
  margin-bottom: 12px;
}
.why-card h3 {
  font-size: 1.08rem;
  color: var(--alabaster);
  margin-bottom: 10px;
}
.why-card p {
  font-size: 0.92rem;
  color: rgba(247, 245, 240, 0.72);
}

/* 6. PROCESS + SCROLL TRACK + 3D HELIX */
.process-head-split {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 24px;
  align-items: center;
}
.process-3d-helix {
  height: 150px;
  width: 100%;
  background: transparent;
  border: none;
}
.process-3d-helix canvas {
  width: 100%;
  height: 100%;
  display: block;
}
.process-track-bar {
  margin-top: 26px;
  height: 3px;
  width: 100%;
  background: var(--border);
  border-radius: 999px;
  overflow: hidden;
}
.process-track-fill {
  height: 100%;
  width: 100%;
  background: linear-gradient(90deg, var(--teal) 0%, var(--gold-deep) 100%);
  transform-origin: 0 50%;
}
.process-grid {
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}
.process-card {
  height: 100%;
  padding: 26px;
  border-radius: var(--r-lg);
  background: var(--white);
  border: 1px solid var(--border);
  transition: border-color 0.3s ease, background 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
}
.process-card.active-step {
  border-color: var(--teal);
  box-shadow: 0 14px 30px rgba(15, 118, 110, 0.1);
  transform: translateY(-2px);
}
.process-step-top {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}
.step-num {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: var(--obsidian);
  color: var(--alabaster);
  display: grid;
  place-items: center;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 0.84rem;
  font-weight: 700;
  flex-shrink: 0;
  transition: background 0.3s ease;
}
.process-card.active-step .step-num {
  background: var(--teal);
  color: var(--white);
}
.step-connector {
  flex: 1;
  height: 1px;
  background: var(--border);
}
.process-card h3 {
  font-size: 1.15rem;
  color: var(--obsidian);
  margin-bottom: 8px;
}
.process-card p {
  font-size: 0.92rem;
  color: var(--muted);
}

/* 7. REVIEWS (Dark Obsidian Score Card + Alabaster Pillars) */
.reviews-layout {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 28px;
  align-items: center;
}
.rating-card {
  background: var(--obsidian);
  color: var(--alabaster);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--r-lg);
  padding: clamp(28px, 4vw, 40px);
  box-shadow: 0 24px 52px rgba(9, 20, 26, 0.14);
}
.rating-head-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.reviews-3d-balance {
  width: 132px;
  height: 132px;
  flex-shrink: 0;
  background: transparent;
  border: none;
}
.reviews-3d-balance canvas {
  width: 100%;
  height: 100%;
  display: block;
}
.rating-score {
  display: flex;
  align-items: center;
  gap: 20px;
  margin: 8px 0 18px;
}
.rating-score strong {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: clamp(3.2rem, 6vw, 4.4rem);
  font-weight: 800;
  line-height: 1;
  color: var(--gold);
}
.rating-stars { color: var(--gold); letter-spacing: 3px; font-size: 1.1rem; }
.rating-score p { font-size: 0.94rem; color: rgba(247, 245, 240, 0.78); margin-top: 4px; }
.rating-note { color: rgba(247, 245, 240, 0.78); margin-bottom: 24px; font-size: 0.96rem; }
.pillars-col {
  display: grid;
  gap: 14px;
}
.pillar-card {
  background: var(--white);
  border: 1px solid var(--border);
  border-radius: var(--r-md);
  padding: 20px 22px;
}
.pillar-card h3 {
  font-size: 1.02rem;
  color: var(--obsidian);
  margin-bottom: 6px;
}
.pillar-card p { font-size: 0.9rem; color: var(--muted); }

/* 8. FAQ OFF-WHITE CARD ACCORDION */
.faq-sec {
  background: radial-gradient(820px 420px at 80% 10%, rgba(0, 158, 73, 0.06), transparent 65%), #FAF9F5;
  color: #0B2138;
}
.faq-wrap {
  max-width: 1120px;
}
.faq-head {
  margin-bottom: 34px;
}
.wc .faq-sec h2 {
  color: #0B2138;
  font-size: clamp(2.1rem, 4.2vw, 3.15rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.1;
}
.faq-accent {
  color: #009E49;
}
.faq-sub {
  margin-top: 14px;
  max-width: 470px;
  color: #4A5D73;
  font-size: 1.02rem;
  line-height: 1.6;
}
.faq-call {
  margin-top: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 15px 28px;
  border-radius: 999px;
  background: #009E49;
  color: #FFFFFF;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 700;
  font-size: 0.96rem;
  box-shadow: 0 4px 0 #007636, 0 12px 24px rgba(0, 158, 73, 0.22);
  transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
}
.faq-call:hover {
  background: #00823B;
  transform: translateY(-2px);
  box-shadow: 0 6px 0 #007636, 0 16px 30px rgba(0, 158, 73, 0.28);
}
.faq-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.faq-item {
  background: #FFFFFF;
  border: 1px solid #DDE4E0;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 26px rgba(11, 33, 56, 0.05);
  transition: border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease;
}
.faq-item:hover,
.faq-item.open {
  border-color: #009E49;
  background: #FFFFFF;
  box-shadow: 0 16px 34px rgba(0, 158, 73, 0.1);
}
.faq-q {
  width: 100%;
  padding: 24px 26px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  text-align: left;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 700;
  font-size: 1.06rem;
  color: #0B2138;
}
.faq-icon {
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #E8F6EE;
  border: 1px solid rgba(0, 158, 73, 0.24);
  flex-shrink: 0;
  transition: background 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
}
.faq-item.open .faq-icon {
  background: #009E49;
  border-color: #009E49;
}
.faq-icon::before,
.faq-icon::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: 13px;
  height: 1.75px;
  border-radius: 2px;
  background: #009E49;
  transform: translate(-50%, -50%);
  transition: transform 0.25s ease, opacity 0.2s ease, background 0.2s ease;
}
.faq-item.open .faq-icon::before,
.faq-item.open .faq-icon::after {
  background: #FFFFFF;
}
.faq-icon::after {
  transform: translate(-50%, -50%) rotate(90deg);
}
.faq-item.open .faq-icon::after {
  transform: translate(-50%, -50%) rotate(0deg);
  opacity: 0;
}
.faq-a-wrap {
  overflow: hidden;
  opacity: 0;
  visibility: hidden;
  transition: max-height 0.32s ease, opacity 0.22s ease, visibility 0.32s ease;
}
.faq-item.open .faq-a-wrap {
  opacity: 1;
  visibility: visible;
}
.faq-a {
  margin: 0;
  padding: 0 26px 24px;
  color: #4A5D73;
  font-size: 0.96rem;
  line-height: 1.65;
}

/* 9. VISIT & BOOKING */
.visit-grid {
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  gap: 28px;
  align-items: stretch;
}
.visit-info-card,
.booking-card {
  background: var(--white);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  padding: clamp(26px, 4vw, 36px);
  height: 100%;
  display: flex;
  flex-direction: column;
}
.visit-addr {
  margin-top: 12px;
  font-size: 1.02rem;
  color: var(--muted);
}
.visit-hours {
  margin-top: 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--obsidian);
}
.visit-actions {
  margin-top: 22px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.visit-actions .visit-call-btn { grid-column: 1 / -1; }
.visit-actions .btn {
  width: 100%;
  padding: 12px 16px;
  white-space: nowrap;
}
.mapcard {
  margin-top: 24px;
  position: relative;
  display: block;
  border-radius: var(--r-md);
  overflow: hidden;
  border: 1px solid var(--border);
  min-height: 170px;
  flex: 1;
}
.mapcard svg {
  display: block;
  width: 100%;
  height: 100%;
  transition: transform 0.5s ease;
}
.mapcard:hover svg { transform: scale(1.04); }
.maplabel {
  position: absolute;
  left: 14px;
  bottom: 14px;
  background: var(--white);
  border: 1px solid var(--border);
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--obsidian);
}

.booking-card h3 {
  font-size: 1.45rem;
  color: var(--obsidian);
}
.booking-sub {
  margin-top: 8px;
  color: var(--muted);
  font-size: 0.94rem;
}
.booking-form {
  margin-top: 24px;
  display: grid;
  gap: 16px;
}
.day-row {
  display: grid;
  gap: 7px;
}
.day-row > span {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--obsidian);
}
.day-pills {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.day-pill {
  height: 40px;
  padding: 0 8px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--alabaster);
  font-size: 0.82rem;
  font-weight: 500;
  white-space: nowrap;
  color: var(--muted);
  transition: all 0.2s ease;
}
.day-pill:hover {
  border-color: var(--teal);
  color: var(--teal);
}
.day-pill.active {
  background: var(--obsidian);
  border-color: var(--obsidian);
  color: var(--alabaster);
  font-weight: 600;
}
.field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}
.booking-form label {
  display: grid;
  gap: 6px;
}
.booking-form label span {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--obsidian);
}
.booking-form input,
.booking-form select,
.booking-form textarea {
  width: 100%;
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--alabaster);
  font: inherit;
  font-size: 0.92rem;
  color: var(--ink);
  transition: border-color 0.2s ease, background 0.2s ease;
}
.booking-form input,
.booking-form select { height: 44px; }
.booking-form input:focus,
.booking-form select:focus,
.booking-form textarea:focus {
  outline: none;
  border-color: var(--teal);
  background: var(--white);
}
.booking-success {
  margin-top: 24px;
  padding: 24px;
  border-radius: var(--r-md);
  background: var(--teal-soft);
  border: 1px solid #BFE5E0;
}
.success-badge {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--teal);
  color: var(--white);
  display: grid;
  place-items: center;
  font-weight: 700;
  margin-bottom: 12px;
}
.booking-success h4 { font-size: 1.1rem; color: var(--obsidian); }
.booking-success p { margin-top: 8px; font-size: 0.92rem; color: var(--muted); }
.booking-success-actions {
  margin-top: 18px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

/* 10. FOOTER */
.footer {
  background: #FAF9F5;
  color: #0B2138;
  border-top: 1px solid #DDE3DE;
  padding: 52px 0 164px;
}
.footer-inner {
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 32px;
  align-items: center;
}
.footer-logo { color: #0B2138; font-size: 1.05rem; margin-bottom: 10px; }
.footer-brand p { font-size: 0.88rem; color: #4A5D73; max-width: 340px; }
.footer-links {
  display: flex;
  flex-wrap: nowrap;
  gap: 20px;
  font-size: 0.88rem;
  font-weight: 600;
  color: #0B2138;
  white-space: nowrap;
}
.footer-links button:hover,
.footer-links a:hover { color: #009E49; }
.footer-contact {
  text-align: right;
  display: grid;
  gap: 4px;
}
.footer-phone {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 800;
  font-size: 1.08rem;
  color: #009E49;
}
.footer-contact span { font-size: 0.82rem; color: #4A5D73; }
.footer-top-btn {
  margin-top: 4px;
  font-size: 0.82rem;
  font-weight: 700;
  color: #0C4DA2;
  text-align: inherit;
}
.footer-top-btn:hover { text-decoration: underline; }

/* Floating call button */
.wc .float-call {
  position: fixed;
  left: 20px;
  bottom: 20px;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: var(--teal);
  color: var(--white);
  border: 1.5px solid rgba(255, 255, 255, 0.88);
  display: grid;
  place-items: center;
  z-index: 55;
  box-shadow: 0 10px 26px rgba(9, 20, 26, 0.28);
  opacity: 0;
  pointer-events: none;
  transform: translateY(10px);
  transition: opacity 0.25s ease, transform 0.25s ease, background 0.2s ease;
}
.wc .float-call.visible {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0);
}
.wc .float-call:hover {
  background: var(--teal-hover);
  transform: translateY(-2px);
}

/* Advanced 3D Perspective Scroll Reveals */
.rv {
  opacity: 0;
  transition: opacity 0.6s ease, transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: opacity, transform;
}
.rv-up { transform: perspective(1000px) translate3d(0, 32px, -24px) rotateX(10deg); }
.rv-left { transform: perspective(1000px) translate3d(-34px, 0, -24px) rotateY(12deg); }
.rv-right { transform: perspective(1000px) translate3d(34px, 0, -24px) rotateY(-12deg); }
.rv-tilt { transform: perspective(1000px) rotateX(18deg) scale(0.95) translate3d(0, 26px, -18px); transform-origin: top center; }
.rv-zoom { transform: perspective(1000px) translate3d(0, 24px, -60px) scale(0.92); }
.rv.in { opacity: 1; transform: none; }

@media (max-width: 980px) {
  .services-bento > div { grid-column: span 6 !important; }
  .about-grid, .spec-layout, .reviews-layout, .visit-grid, .footer-inner, .process-head-split {
    grid-template-columns: 1fr;
  }
  .process-grid { grid-template-columns: repeat(2, 1fr); }
  .footer-links { flex-wrap: wrap; }
  .footer-contact { text-align: left; }
}

@media (max-width: 940px) {
  .nav { padding: 9px 14px 9px 18px; }
  .nav.menu-open { border-radius: 20px; }
  .burger { display: flex; }
  .nav nav {
    position: absolute;
    top: calc(100% + 10px);
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    border-radius: 18px;
    background: #09141A;
    border: 1px solid rgba(255, 255, 255, 0.22);
    color: var(--alabaster);
    padding: 14px 18px 18px;
    gap: 6px;
    display: none;
    box-shadow: 0 22px 46px rgba(4, 10, 14, 0.56);
  }
  .nav.solid nav {
    background: #FFFFFF;
    color: var(--obsidian);
    border-color: var(--border);
    box-shadow: 0 22px 46px rgba(9, 20, 26, 0.18);
  }
  .nav nav.open { display: flex; }
  .nav nav button { text-align: left; padding: 10px 12px; }
  .nav nav .btn-nav { margin-left: 0; margin-top: 8px; text-align: center; }
}

@media (max-width: 780px) {
  .services-bento > div { grid-column: span 12 !important; }
  .hero { height: 155vh; }
  .hero-overlay {
    background:
      linear-gradient(to bottom, rgba(9, 20, 26, 0.72) 0%, rgba(9, 20, 26, 0.84) 65%, rgba(9, 20, 26, 0.94) 100%);
  }
  .brand small { display: none; }
  .brand-pill { padding: 4px 10px; }
  .brand-logo-img { height: 24px; }
  .footer-pill .brand-logo-img { height: 32px; }
  .footer { padding: 44px 0 156px; }
  .footer-inner { gap: 22px; }
  .footer-links { gap: 12px 18px; white-space: normal; }
  .section { padding: 72px 0; scroll-margin-top: 96px; }
  .wc .float-call {
    left: 14px;
    bottom: 14px;
    width: 46px;
    height: 46px;
  }
  .process-grid, .field-row, .visit-actions { grid-template-columns: 1fr; }
  .faq-q { padding: 18px 20px; font-size: 0.98rem; }
  .faq-a { padding: 0 20px 18px; }
  .faq-icon { width: 34px; height: 34px; }
  .spec-panel-head { align-items: flex-start; gap: 14px; }
  .spec-3d-box { width: 112px; height: 112px; }
  .spec-phases { grid-template-columns: 1fr; gap: 6px; }
  .spec-tab:hover, .spec-tab.active { transform: none; }
  .rating-head-row { flex-direction: column-reverse; align-items: flex-start; }
  .reviews-3d-balance { width: 104px; height: 104px; }
  .stage-readout, .hero-track-mini { display: none; }
  .spine-3d-wrap { height: 340px; }
  .btn.full { white-space: nowrap; padding: 13px 18px; }
  .stats-row { grid-template-columns: 1fr; gap: 12px; }
  .hero-footer-inner .scroll-cue { font-size: 0.75rem; }
}

@media (prefers-reduced-motion: reduce) {
  .wc *, .wc *::before, .wc *::after { animation: none !important; transition: none !important; }
  .rv { opacity: 1; transform: none; }
}
`;
