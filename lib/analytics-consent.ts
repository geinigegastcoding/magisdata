export type ConsentState = "unset" | "denied" | "analytics_granted";

export const CONSENT_STORAGE_KEY = "magisdata-consent";
export const GA_MEASUREMENT_ID = "G-H6G8TMGDWY";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

export function normalizeConsent(value: string | null): ConsentState {
  if (value === "denied" || value === "analytics_granted") {
    return value;
  }

  return "unset";
}

export function mayTrack(state: ConsentState): boolean {
  return state === "analytics_granted";
}

export function readConsent(): ConsentState {
  if (typeof window === "undefined") {
    return "unset";
  }

  try {
    return normalizeConsent(window.localStorage.getItem(CONSENT_STORAGE_KEY));
  } catch {
    return "unset";
  }
}

// Google Analytics komt pas van Google binnen nadat iemand toestemming geeft, zoals het privacybeleid belooft.
function ensureGtag() {
  if (window.gtag) {
    return;
  }

  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() {
    window.dataLayer?.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.append(script);
}

export function clearAnalyticsCookies() {
  if (typeof document === "undefined") {
    return;
  }

  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0]?.trim();
    if (!name || (!name.startsWith("_ga") && name !== "_gid")) {
      return;
    }

    document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.magisdata.nl; SameSite=Lax`;
  });
}

export function loadAnalytics(consent: ConsentState = readConsent()) {
  if (typeof window === "undefined" || !mayTrack(consent)) {
    return;
  }

  window[`ga-disable-${GA_MEASUREMENT_ID}`] = false;
  ensureGtag();
  window.gtag?.("consent", "update", { analytics_storage: "granted" });
}

export function setConsent(state: Exclude<ConsentState, "unset">) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, state);
  } catch {
    // Consent still applies for this page view when browser storage is unavailable.
  }

  if (state === "analytics_granted") {
    loadAnalytics(state);
  } else {
    // Ook als de tag eerder op deze pagina is geladen, stuurt hij hierna niets meer.
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
    window.gtag?.("consent", "update", { analytics_storage: "denied" });
    clearAnalyticsCookies();
  }

  window.dispatchEvent(new CustomEvent("magisdata:consent", { detail: state }));
}

export function trackEvent(name: string, parameters: Record<string, string | number> = {}) {
  if (!mayTrack(readConsent()) || !window.gtag) {
    return;
  }

  window.gtag("event", name, parameters);
}
