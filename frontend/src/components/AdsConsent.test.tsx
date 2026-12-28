import { isValidElement, type MouseEventHandler, type ReactElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  ADS_CONSENT_KEY,
  answerAdsQuestion,
  isAdsQuestionReopened,
  readAdsConsent,
  reopenAdsQuestion,
} from "@/lib/adsConsent";
import { followAdsConsent } from "@/lib/google-ads";
import { AdsConsent, AdsConsentSettings, AdsQuestion } from "./AdsConsent";
import { SchedulingLink } from "./SchedulingLink";

vi.hoisted(() => {
  process.env.NEXT_PUBLIC_GOOGLE_ADS_ID = "AW-123";
  process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_SEND_TO = "AW-123/label";
});

vi.mock("next/navigation", () => ({ usePathname: () => "/de/" }));

/** The parts of a browser that the ads code touches. Cookies and storage outlive a page load. */
let cookies: Map<string, string>;
let storage: Record<string, unknown>;
let scripts: { src: string }[];
let reload: ReturnType<typeof vi.fn>;

function loadPage() {
  scripts = [];
  reload = vi.fn();
  const location = { hostname: "hannesduve.com", reload };
  vi.stubGlobal("window", { location, addEventListener: vi.fn(), removeEventListener: vi.fn() });
  vi.stubGlobal("localStorage", storage);
  vi.stubGlobal("document", {
    createElement: () => ({ src: "" }),
    head: { append: (script: { src: string }) => scripts.push(script) },
    get cookie() {
      return [...cookies].map(([name, value]) => `${name}=${value}`).join("; ");
    },
    set cookie(text: string) {
      const [name, value] = text.split(";")[0].split("=");
      if (text.includes("max-age=0")) cookies.delete(name);
      else cookies.set(name, value);
    },
  });
  followAdsConsent(readAdsConsent());
}

function emptyStorage(): Record<string, unknown> {
  return Object.create({
    getItem(key: string) {
      return Object.hasOwn(this, key) ? (this as Record<string, unknown>)[key] : null;
    },
    setItem(key: string, value: string) {
      (this as Record<string, unknown>)[key] = value;
    },
    removeItem(key: string) {
      delete (this as Record<string, unknown>)[key];
    },
  });
}

type Clickable = ReactElement<{ children?: ReactNode; className?: string; onClick: MouseEventHandler }>;

function findAll(node: ReactNode, type: string): Clickable[] {
  if (Array.isArray(node)) return node.flatMap((child) => findAll(child, type));
  if (!isValidElement<{ children?: ReactNode }>(node)) return [];
  const below = findAll(node.props.children, type);
  return node.type === type ? [node as Clickable, ...below] : below;
}

const buttons = () =>
  findAll(AdsQuestion({ locale: "de", consent: readAdsConsent(), onAnswer: answerAdsQuestion }), "button");

function press(name: "Ablehnen" | "Zustimmen") {
  const button = buttons().find((each) => each.props.children === name);
  button!.props.onClick({} as never);
  followAdsConsent(readAdsConsent());
}

/** Clicks the booking link. True when nothing keeps the browser from following it. */
function book() {
  const link = SchedulingLink({
    href: "https://calendly.com/x/30min",
    placement: "hero-freelance",
    locale: "de",
    children: "Buchen",
  }) as Clickable & ReactElement<{ href: string }>;
  const preventDefault = vi.fn();
  link.props.onClick({ preventDefault } as never);
  return link.props.href.startsWith("https://calendly.com/x/30min") && !preventDefault.mock.calls.length;
}

const commands = () => (window.dataLayer ?? []).map((entry) => Array.from(entry as ArrayLike<unknown>));
const conversions = () => commands().filter(([command, name]) => command === "event" && name === "conversion");

beforeEach(() => {
  cookies = new Map();
  storage = emptyStorage();
  loadPage();
});

describe("no answer yet", () => {
  it("offers both answers with the same look", () => {
    const [decline, agree] = buttons();
    expect([decline.props.children, agree.props.children]).toEqual(["Ablehnen", "Zustimmen"]);
    expect(decline.props.className).toBe(agree.props.className);
  });

  it("asks in the page's language and links the privacy text", () => {
    const html = (locale: "de" | "en") =>
      renderToStaticMarkup(<AdsQuestion locale={locale} consent={null} onAnswer={() => {}} />);
    expect(html("de")).toContain("Darf Google messen, ob meine Anzeigen wirken?");
    expect(html("de")).toContain("/de/datenschutz");
    expect(html("en")).toContain("May Google measure whether my ads work?");
  });

  it("loads nothing from Google and reports no booking, but the booking link works", () => {
    expect(readAdsConsent()).toBeNull();
    expect(book()).toBe(true);
    expect(scripts).toHaveLength(0);
    expect(window.dataLayer).toBeUndefined();
    expect(Object.keys(storage)).toHaveLength(0);
  });

  it("puts neither Google nor the question into the static HTML", () => {
    expect(renderToStaticMarkup(<AdsConsent locale="de" />)).toBe("");
  });
});

describe("declined", () => {
  beforeEach(() => press("Ablehnen"));

  it("loads nothing from Google and reports no booking, but the booking link works", () => {
    expect(book()).toBe(true);
    expect(scripts).toHaveLength(0);
    expect(window.dataLayer).toBeUndefined();
    expect(reload).not.toHaveBeenCalled();
  });

  it("is remembered on the next page", () => {
    loadPage();
    expect(readAdsConsent()).toBe("denied");
    expect(scripts).toHaveLength(0);
  });

  it("can be changed from the footer", () => {
    const [settings] = findAll(AdsConsentSettings({ locale: "de" }), "button");
    expect(settings.props.onClick).toBe(reopenAdsQuestion);
    reopenAdsQuestion();
    expect(isAdsQuestionReopened()).toBe(true);
    press("Zustimmen");
    expect(isAdsQuestionReopened()).toBe(false);
    expect(scripts).toHaveLength(1);
  });

  it("removes cookies that Google's tag set before the question existed", () => {
    cookies.set("_gcl_au", "1.1.123").set("other", "stays");
    loadPage();
    expect([...cookies.keys()]).toEqual(["other"]);
  });
});

describe("agreed", () => {
  beforeEach(() => press("Zustimmen"));

  it("loads Google's tag, for measuring and without personalised ads", () => {
    expect(scripts.map(({ src }) => src)).toEqual(["https://www.googletagmanager.com/gtag/js?id=AW-123"]);
    const [byDefault, update] = commands();
    expect(byDefault).toEqual(["consent", "default", expect.objectContaining({ ad_personalization: "denied" })]);
    expect(update).toEqual(["consent", "update", { ad_storage: "granted", ad_user_data: "granted" }]);
    expect(commands().at(-1)).toEqual(["config", "AW-123"]);
  });

  it("reports a booking once and leaves the link to the browser", () => {
    expect(book()).toBe(true);
    expect(conversions()).toEqual([["event", "conversion", expect.objectContaining({ send_to: "AW-123/label" })]]);
  });

  it("is remembered on the next page", () => {
    loadPage();
    expect(scripts).toHaveLength(1);
  });

  it("can be withdrawn: Google's entries go, the page reloads, no booking is reported", () => {
    cookies.set("_gcl_au", "1.1.123");
    storage._gcl_ls = "{}";
    press("Ablehnen");
    expect(Object.entries(storage)).toEqual([[ADS_CONSENT_KEY, "denied"]]);
    expect(cookies.size).toBe(0);
    expect(reload).toHaveBeenCalledOnce();
    expect(book()).toBe(true);
    expect(conversions()).toHaveLength(0);
  });
});

it("keeps the answer for this visit when the browser refuses storage", () => {
  vi.spyOn(Object.getPrototypeOf(storage), "setItem").mockImplementation(() => {
    throw new Error("refused");
  });
  press("Ablehnen");
  expect(readAdsConsent()).toBe("denied");
  expect(scripts).toHaveLength(0);
});
