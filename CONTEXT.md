# Portfolio – Domain Glossary

## Site

**nahtlos.ai** — the Site of **Nahtlos**, the name Hannes Duve works under as a freelancer (ADR-0007). `hannesduve.com` redirects here page by page. Presents Hannes as an **AI engineer**; offers **AI integration, automation and apps**. Coaching stays available but in the background (ADR-0006). A static Next.js export served by Caddy. Bilingual: DE (primary, default) and EN.

**Home page** — the primary page; it shows the work and closes. Structure: Hero with Agent demo → Document demo → Model trial → Project stage → Prices → Contact proposal. Landing Pages exist for depth and search.
_Avoid_: Hub, lane, landing page (when referring to the home)

**Agent demo** — the working approval flow in the Hero, rebuilt after the Baumfit agent with made-up data and scripted answers. Approve, decline, check and undo really run. A **request** leads to one of three outcomes: **proposed** (waits for the visitor), **approved** (done, can be undone), **stopped** (the app rejected it).
_Avoid_: Chatbot, mockup

**Document demo** — the Ondojo example: one document, one slide, and the author's rule for what blue text means.

**Model trial** — the measured comparison of four models on the same 26 tasks. Figures come from a real measurement and change only with a new one.

**Automation example** — Hannes's own booking alert, retold on the AI integration page with a made-up booking. Labelled as built for their own use, not as client work.

**Marker** — the highlighter stroke behind a word. Yellow means proposed, green approved, red stopped. Never decoration.

**Contact proposal** — the yellow closing section on every page: the site proposes a call, the visitor decides.

**Project stage** — the deck of project posters on the Home page and the app landing page. Each poster is a **still** (headline plus phone screenshot) that turns into a **film** (short, silent screen recording with captions) when the visitor presses play. Shows shipped products only, with demo data, never client or user data.
_Avoid_: Carousel, proof shots, slider

**Vibe Coding** — building software with AI tools (Cursor + Claude). Canonical usage: **"Vibe Coding" as the marketing hook, "Programmieren mit KI" / "Coding with AI" as the plain-language explainer**. Framed positively for the Coaching product: building with AI *and* keeping it maintainable.

## Service pages (Landing Pages)

**Landing Page** — an SEO-optimized page targeting a specific service keyword. Not the portfolio home. Each landing page has a DE and EN variant with independently optimized slugs, metadata, and copy.

Current landing pages:

| Service | DE slug | EN slug |
| --- | --- | --- |
| AI integration & automation | `/de/ki-integration-automatisierung/` | `/en/ai-integration-automation/` |
| App & web development (freelancer) | `/de/app-entwickeln-freelancer/` | `/en/freelance-app-development/` |
| AI coding coaching | `/de/programmieren-lernen-mit-ki/` | `/en/vibe-coding-coach/` |

## Audiences

**SME Client** — a small or medium-sized business in the DACH region (DE/AT/CH) looking to hire Hannes for AI integration, automation or an app. Primary audience for those landing pages.

**Vibe Coding Beginner** — a non-technical or semi-technical person who wants to build software products using AI tools (Claude, Cursor, etc.) with little or no prior programming background. Primary audience for the coaching landing page.

**Software Engineer (AI upskilling)** — a working developer who already codes but wants to use AI agents (Claude Code, Cursor) more effectively in their workflow. Secondary audience for the coaching landing page.

## Products

**AI Integration & Automation** — project-based engagement where Hannes builds AI into the client's existing software or automates a recurring workflow, with undo for entries and approval before anything is sent or paid. Same Offering Ladder as Freelance Development.

**Freelance Development** — project-based or hourly engagement where Hannes builds web apps (Next.js), mobile apps (React Native/Expo), and backends (Node.js, PostgreSQL, Supabase) for SME Clients. Priced transparently on the Site: a visible **hourly rate** as the unit anchor, plus an **Offering Ladder** so a visitor can ballpark a whole product.

**Offering Ladder** — three engagement tiers presented as **"ab/from" baselines** (not fixed quotes — scope varies too much) with a typical timeframe, and a one-line note that app vs web vs backend shifts the estimate. One ladder, not a per-type price matrix. Public **hourly rate 100 €/h** is the unit anchor.
- **Prototyp / Prototype** — one core flow, clickable and real. ~4–8 working days. **ab 1.500 €**
- **Fertige Version / Finished version** — auth, data, deploy/store-ready product. ~3–6 weeks. **ab 6.000 €**
- **Weiterentwicklung / Ongoing work** — ongoing build + support. **ab 1.500 €/Monat** (retainer); 100 €/h applies.

_Day rate:_ the exported `240 €/Tag (4 h)` is **dropped** — a 4-hour "Tag" misleads (an SME reader assumes ~8 h) and undercuts the senior positioning.

**Coaching Session** — a 1:1 video call where Hannes guides a Vibe Coding Beginner or Software Engineer through building their project using AI coding tools. Lead tool: Cursor. Underlying AI: Claude. Primary outcome: the client leaves unblocked on their specific project and with a repeatable workflow they can use independently. Price: 100 € for 60 minutes. Entry point: free 30-minute intro call via Calendly (same link as Freelance Development) to align on goals before the first paid session.

## Measurement

**Lead funnel** — how interest flows through the Site: views per page (Home page and each Landing Page, per locale) compared with clicks on the intro-call booking link (Calendly). Used to see which offers attract attention and which pages actually push people toward a call.

**Page view** — one counted view each time a visitor loads a page on the Site (full navigation or reload). Repeat visits and reloads count again; no deduplication into sessions or unique visitors. For the Lead funnel, page views are **server-derived**: inferred from the Site’s web server access log (one line per page request), not from browser beacons.

**Logged page view** — a Page view counted from an access-log entry for a content page path (Home page or Landing Page, per locale). Asset and non-page requests are excluded when building funnel totals.

**Scheduling click** — a visitor activates a link that opens Calendly to book the free 30-minute intro call (same URL for Freelance Development and Coaching Session). Counted separately from whether they complete a booking on Calendly. Recorded together with the page URL and an offering-aware **placement** label (e.g. `hero-freelance`). Captured in the browser at click time and sent to first-party **click telemetry** before the visitor leaves for Calendly.

**Click telemetry** — first-party recording of Scheduling clicks only (not page views). Distinct from access-log-based page views.

**Placement** — which booking control on a page produced a Scheduling click. **Offering-aware**: `hero-` or `contact-` plus `freelance` or `coaching`, on the Home page and on Landing Pages. Only the header on the Home page stays plain (`header`), because there the offering is unknown. AI and app work both count as `freelance`; the page path tells them apart. Older records also contain `lane-*`, `mobile-*` and `cta`. (Extends ADR-0003's click payload shape.)

**App-server analytics** — Lead funnel measurement entirely on the host that serves the Site (no separate database server). Scheduling clicks are kept in a **click store** on that host; Logged page views are derived on demand from the **access log**, not pre-aggregated in the click store.

**Click store** — durable local record of Click telemetry (Scheduling clicks and their page and placement). Used for funnel queries alongside access-log-derived page views.

**Access log** — the web server’s request log for the Site. Source for Logged page views when analyzed on demand.

**Site analytics (legitimate interest)** — App-server analytics processed under GDPR legitimate interest (not consent-based marketing tracking): first-party Click telemetry and access-log page counts to understand the Lead funnel. No analytics cookies; Scheduling clicks may include a **pseudonymous visitor key** (derived from a truncated or hashed IP) only to reduce duplicate or bot noise, not to profile individuals across sites.

**Ads consent** — the visitor's answer to the question whether Google Ads may measure which ads lead to a Scheduling click. Kept in the browser (`ads-consent`), changeable from the footer. Without a yes, nothing from Google loads and no conversion is reported. Separate from Site analytics, which does not depend on it.

**Analytics retention** — Site analytics records (click store and access logs used for the Lead funnel) are kept up to **12 months**, then deleted or rotated so older data is not retained.

**Click telemetry ingestion** — the app server accepts Scheduling click events from the Site over HTTPS. Requests must come from the Site (origin/referrer checks), are rate-limited, and include a **site-issued ingest credential** embedded in the static site scripts so random internet clients cannot post arbitrary events. The credential deters automated noise; it is not end-user authentication.

**Funnel report** — a periodic summary of Logged page views and Scheduling clicks per page (and placement where relevant), produced on demand from the app server via operator tooling (not a public dashboard).
