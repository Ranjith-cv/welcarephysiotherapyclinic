import { useEffect, useState } from "react";
import "./cookie-consent.css";

const CONSENT_KEY = "welcare_cookie_consent_v1";
const CONSENT_COOKIE = "welcare_cookie_consent";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 180;

function readSavedConsent() {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.essential === true) return parsed;
    }
  } catch {
    // Ignore storage read errors.
  }

  try {
    const match = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${CONSENT_COOKIE}=`));
    if (match) {
      const parsed = JSON.parse(decodeURIComponent(match.split("=").slice(1).join("=")));
      if (parsed && parsed.essential === true) return parsed;
    }
  } catch {
    // Ignore malformed cookie values.
  }
  return null;
}

function persistConsent(consent) {
  const record = {
    version: 1,
    essential: true,
    preferences: Boolean(consent.preferences),
    analytics: Boolean(consent.analytics),
    updatedAt: new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
    if (!record.preferences) {
      window.localStorage.removeItem("welcare_pref_lang");
    }
  } catch {
    // Ignore storage errors.
  }

  try {
    document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(record))}; max-age=${MAX_AGE_SECONDS}; path=/; SameSite=Lax`;
  } catch {
    // Ignore cookie errors.
  }

  window.__welcareConsent = record;
  window.dispatchEvent(new CustomEvent("welcare:consentchange", { detail: record }));
  return record;
}

export default function CookieConsent({ ready = true }) {
  const [visible, setVisible] = useState(false);
  const [managing, setManaging] = useState(false);
  const [preferences, setPreferences] = useState(true);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const existing = readSavedConsent();
    if (existing) {
      window.__welcareConsent = existing;
      setPreferences(Boolean(existing.preferences));
      setAnalytics(Boolean(existing.analytics));
      return;
    }
    if (!ready) return;
    const timer = window.setTimeout(() => setVisible(true), 450);
    return () => window.clearTimeout(timer);
  }, [ready]);

  useEffect(() => {
    const openSettings = () => {
      const existing = readSavedConsent();
      if (existing) {
        setPreferences(Boolean(existing.preferences));
        setAnalytics(Boolean(existing.analytics));
      }
      setManaging(true);
      setVisible(true);
    };
    window.addEventListener("welcare:open-cookie-settings", openSettings);
    return () => window.removeEventListener("welcare:open-cookie-settings", openSettings);
  }, []);

  if (!visible) return null;

  function applyChoice(next) {
    persistConsent(next);
    setVisible(false);
    setManaging(false);
  }

  return (
    <aside
      className={`cookie-banner${managing ? " is-managing" : ""}`}
      role="dialog"
      aria-live="polite"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-desc"
    >
      <div className="cookie-head">
        <span className="cookie-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        </span>
        <div className="cookie-copy">
          <h3 id="cookie-consent-title">Cookie preferences</h3>
          <p id="cookie-consent-desc">
            We use essential cookies to keep this site and clinic booking reliable, plus optional cookies to remember your assistant language and improve care info.
          </p>
        </div>
      </div>

      {managing && (
        <div className="cookie-options">
          <div className="cookie-row">
            <div>
              <strong>Essential cookies</strong>
              <span>Required for site security, booking forms, and saving this choice.</span>
            </div>
            <span className="cookie-badge">Always on</span>
          </div>

          <label className="cookie-row cookie-toggle-row">
            <div>
              <strong>Assistant &amp; display preferences</strong>
              <span>Remembers your preferred chat language and UI choices.</span>
            </div>
            <input
              type="checkbox"
              checked={preferences}
              onChange={(e) => setPreferences(e.target.checked)}
              aria-label="Allow assistant and display preferences cookies"
            />
          </label>

          <label className="cookie-row cookie-toggle-row">
            <div>
              <strong>Clinic experience insights</strong>
              <span>Helps us understand which treatment sections visitors find useful.</span>
            </div>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              aria-label="Allow clinic experience insights cookies"
            />
          </label>
        </div>
      )}

      <div className="cookie-actions">
        <button
          type="button"
          className="cookie-btn cookie-btn-link"
          onClick={() => setManaging((v) => !v)}
          aria-expanded={managing}
        >
          {managing ? "Hide options" : "Manage cookies"}
        </button>

        <div className="cookie-actions-right">
          <button
            type="button"
            className="cookie-btn cookie-btn-secondary"
            onClick={() => applyChoice({ preferences: false, analytics: false })}
          >
            Essential only
          </button>

          {managing ? (
            <button
              type="button"
              className="cookie-btn cookie-btn-primary"
              onClick={() => applyChoice({ preferences, analytics })}
            >
              Save preferences
            </button>
          ) : (
            <button
              type="button"
              className="cookie-btn cookie-btn-primary"
              onClick={() => applyChoice({ preferences: true, analytics: true })}
            >
              Accept all
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
