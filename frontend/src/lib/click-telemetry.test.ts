import { describe, it, expect, vi } from "vitest";
import {
  ANALYTICS_INGEST_HEADER,
  buildSchedulingClickPayload,
  buildSchedulingHref,
  createSchedulingClickSender,
} from "./click-telemetry";
import { INSTRUMENTED_SCHEDULING_CLICKS } from "./scheduling-click-sites";

describe("INSTRUMENTED_SCHEDULING_CLICKS", () => {
  it("lists three home placements and two per landing page, in both languages", () => {
    expect(INSTRUMENTED_SCHEDULING_CLICKS).toHaveLength(18);
    expect(INSTRUMENTED_SCHEDULING_CLICKS).toEqual(
      expect.arrayContaining([
        { path: "/de/", placement: "hero-freelance", locale: "de" },
        { path: "/en/", placement: "contact-freelance", locale: "en" },
        { path: "/de/ki-integration-automatisierung/", placement: "contact-freelance", locale: "de" },
        { path: "/en/vibe-coding-coach/", placement: "hero-coaching", locale: "en" },
      ]),
    );
  });

  it("names the offering everywhere but in the home header, for the booking alert", () => {
    for (const { path, placement } of INSTRUMENTED_SCHEDULING_CLICKS) {
      if (placement === "header") expect(path).toMatch(/^\/(de|en)\/$/);
      else expect(placement).toMatch(/-(freelance|coaching)$/);
    }
  });
});

const CALENDLY_BASE = "https://calendly.com/hannes-duve-pbqa/30min";

describe("buildSchedulingHref", () => {
  it("appends placement passthrough utm params to the calendly url", () => {
    const href = buildSchedulingHref(
      CALENDLY_BASE,
      "/en/vibe-coding-coach/",
      "cta",
    );
    const url = new URL(href);
    expect(url.searchParams.get("utm_content")).toBe("cta");
    expect(url.searchParams.get("utm_medium")).toBe("/en/vibe-coding-coach/");
    expect(url.searchParams.get("utm_source")).toBe("hannesduve.com");
  });

  it.each(INSTRUMENTED_SCHEDULING_CLICKS)(
    "appends utm passthrough for $placement on $path ($locale)",
    ({ path, placement }) => {
      const url = new URL(buildSchedulingHref(CALENDLY_BASE, path, placement));
      expect(url.searchParams.get("utm_content")).toBe(placement);
      expect(url.searchParams.get("utm_medium")).toBe(path);
      expect(url.searchParams.get("utm_source")).toBe("hannesduve.com");
    },
  );
});

describe("buildSchedulingClickPayload", () => {
  it.each(INSTRUMENTED_SCHEDULING_CLICKS)(
    "builds scheduling_click for $placement on $path",
    ({ path, placement, locale }) => {
      expect(buildSchedulingClickPayload(path, placement, locale)).toEqual({
        type: "scheduling_click",
        path,
        placement,
        locale,
      });
    },
  );
});

describe("createSchedulingClickSender", () => {
  it("keepalive fetch posts JSON with ingest key in header (not query)", async () => {
    const fetch = vi.fn<typeof globalThis.fetch>(() =>
      Promise.resolve(new Response(null, { status: 204 })),
    );
    const send = createSchedulingClickSender({
      fetch,
      ingestKey: "site-key",
      endpoint: "/api/events",
    });

    const ok = send(
      buildSchedulingClickPayload("/de/", "hero-freelance", "de"),
    );

    expect(ok).toBe(true);
    expect(fetch).toHaveBeenCalledOnce();
    const [url, init] = fetch.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("/api/events");
    expect(init.method).toBe("POST");
    expect(init.keepalive).toBe(true);
    expect(init.headers).toMatchObject({
      "Content-Type": "application/json",
      [ANALYTICS_INGEST_HEADER]: "site-key",
    });
    expect(init.body).toBe(
      JSON.stringify({
        type: "scheduling_click",
        path: "/de/",
        placement: "hero-freelance",
        locale: "de",
      }),
    );
  });

  it("calls fetch the way a browser accepts it", () => {
    // Browsers refuse a fetch that is called as a method of another object ("Illegal invocation").
    const calledOn: unknown[] = [];
    const send = createSchedulingClickSender({
      fetch: function (this: unknown) {
        calledOn.push(this);
        return Promise.resolve(new Response(null, { status: 204 }));
      },
      ingestKey: "site-key",
      endpoint: "/api/events",
    });

    send(buildSchedulingClickPayload("/de/", "hero-freelance", "de"));

    expect(calledOn).toEqual([undefined]);
  });
});
