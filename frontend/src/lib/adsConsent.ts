/** The visitor's answer to the ads question. Without "granted", nothing from Google may load. */
export type AdsConsent = "granted" | "denied";

export const ADS_CONSENT_KEY = "ads-consent";

/** Private windows may refuse storage. Then the answer holds until the page is left. */
let unsaved: AdsConsent | null = null;
let reopened = false;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

/** `null` means: not asked yet, or not answered. Treat it like a no. */
export function readAdsConsent(): AdsConsent | null {
  try {
    const saved = localStorage.getItem(ADS_CONSENT_KEY);
    if (saved === "granted" || saved === "denied") return saved;
  } catch {
    /* Falls through to the unsaved answer. */
  }
  return unsaved;
}

export function answerAdsQuestion(answer: AdsConsent) {
  try {
    localStorage.setItem(ADS_CONSENT_KEY, answer);
    unsaved = null;
  } catch {
    unsaved = answer;
  }
  reopened = false;
  notify();
}

/** From the footer: show the question again, whatever the answer was. */
export function reopenAdsQuestion() {
  reopened = true;
  notify();
}

export const isAdsQuestionReopened = () => reopened;

/** Also hears an answer given in another tab. */
export function subscribeToAdsConsent(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}
