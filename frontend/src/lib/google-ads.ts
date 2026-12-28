import { readAdsConsent, type AdsConsent } from "./adsConsent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GOOGLE_ADS_ID_RE = /^AW-\d+$/;
const CONVERSION_SEND_TO_RE = /^AW-\d+\/[\w-]+$/;

export function parseGoogleAdsId(raw: string | undefined): string | null {
  const trimmed = raw?.trim();
  if (!trimmed || !GOOGLE_ADS_ID_RE.test(trimmed)) {
    return null;
  }
  return trimmed;
}

export function parseGoogleAdsConversionSendTo(
  raw: string | undefined,
): string | null {
  const trimmed = raw?.trim();
  if (!trimmed || !CONVERSION_SEND_TO_RE.test(trimmed)) {
    return null;
  }
  return trimmed;
}

const googleAdsId = parseGoogleAdsId(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID);
const conversionSendTo = parseGoogleAdsConversionSendTo(
  process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_SEND_TO,
);

/** Without an ID at build time there is nothing to ask the visitor about. */
export const googleAdsConfigured = googleAdsId !== null;

const isGoogleAdsLoaded = () => typeof window.gtag === "function";

/**
 * Loads Google's tag. The only place that does, and only after a yes: keep it out of the
 * static HTML, even if Google's tag checker then reports that it finds no tag.
 */
function loadGoogleAds() {
  if (!googleAdsId || isGoogleAdsLoaded() || readAdsConsent() !== "granted") return;

  const layer = (window.dataLayer ??= []);
  window.gtag = function gtag() {
    // Google's script reads the `arguments` object and ignores plain arrays.
    // eslint-disable-next-line prefer-rest-params
    layer.push(arguments);
  };
  const denied = {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  };
  window.gtag("consent", "default", denied);
  // The question asks about measuring, so personalised ads stay off.
  window.gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted" });
  window.gtag("js", new Date());
  window.gtag("config", googleAdsId);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`;
  document.head.append(script);
}

/** Removes what Google's tag has stored under this domain (`_gcl_au` and its siblings). */
function clearGoogleAdsStorage() {
  const labels = window.location.hostname.split(".");
  const domains = labels.map((_, index) => `; domain=${labels.slice(index).join(".")}`);
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!name.startsWith("_gcl")) continue;
    for (const domain of ["", ...domains]) {
      document.cookie = `${name}=; max-age=0; path=/${domain}`;
    }
  }
  try {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith("_gcl")) localStorage.removeItem(key);
    }
  } catch {
    /* No storage, nothing stored. */
  }
}

/** Makes the page match the answer. No answer yet counts as a no. */
export function followAdsConsent(consent: AdsConsent | null) {
  if (consent === "granted") {
    loadGoogleAds();
    return;
  }
  clearGoogleAdsStorage();
  // A script cannot be unloaded, so a withdrawn yes starts the page afresh without it.
  if (isGoogleAdsLoaded()) window.location.reload();
}

/** Tells Google about a Scheduling click. The link itself opens on its own, with or without this. */
export function reportSchedulingConversion() {
  if (!conversionSendTo || !isGoogleAdsLoaded() || readAdsConsent() !== "granted") return;
  window.gtag?.("event", "conversion", {
    send_to: conversionSendTo,
    value: 1.0,
    currency: "THB",
  });
}
