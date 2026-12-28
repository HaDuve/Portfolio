# Dev portfolio (Next.js + Docker + Caddy)

Static Next.js site (`output: "export"`) with Tailwind CSS v4, served by Caddy on a Hetzner VM. Content lives in `frontend/src/data/*.json`.

## Local development

```bash
cd frontend
npm install
npm run dev
```

Build static export locally:

```bash
cd frontend
npm run build -- --webpack
# output: frontend/out
```

On Apple Silicon, `next build` without `--webpack` may fail (Turbopack native bindings). CI uses `--webpack`; match that flag locally.

## Edit content

- Profile & social: `frontend/src/data/profile.json`
- Home copy: `frontend/src/lib/homeCopy.ts`
- Landing pages: `frontend/src/data/{ai,app,coaching}Landing.ts`
- Prices: `frontend/src/lib/offeringLadder.ts`
- Project stage: `frontend/src/lib/projectStage.ts`
- Share images: open `frontend/scripts/og-card.html?lang=de` at 1200×630, save as `frontend/public/og-de.png` (same for `en`)

## Deploy on VM1 (app server)

**Policy:** deploy only code that is **merged to `main` on GitHub** (after PR review). The deploy script pulls `origin/main` on the server; it does not rsync your laptop or deploy feature branches.

**Assumptions:** Ubuntu 22.04, Docker Engine + Compose v2, ports 80/443 open, DNS A records for `nahtlos.ai`, `www.nahtlos.ai`, `hourden.app` and `www.hourden.app` → server IP. `hannesduve.com` and `hourden.hannesduve.com` keep their A records: Caddy redirects them page by page to `nahtlos.ai` (ADR-0007) and `hourden.app`.

### One-command deploy (from your laptop)

```bash
cp scripts/deploy-remote.example.sh scripts/deploy-remote.sh   # once
chmod +x scripts/deploy-remote.sh
# optional: export SSH_TARGET=root@YOUR_IP REMOTE_DIR=/opt/Portfolio
./scripts/deploy-remote.sh
```

On each run the script (over SSH):

1. Clones `https://github.com/HaDuve/Portfolio` into `/opt/Portfolio` on first deploy
2. Creates `/opt/Portfolio/.env` with `ANALYTICS_INGEST_SECRET` and `ANALYTICS_IP_HASH_SALT` if missing (see `.env.example`; never commit `.env`)
3. `git pull origin main`
4. `docker compose run --build --rm frontend` — static export into the `site_data` volume (ingest key baked in at build time)
5. `docker compose up -d --build caddy analytics`

Also available via `cd frontend && npm run deploy`.

### Operator automation (n8n) on the same VM

Optional — does not change the site deploy unless you opt in. n8n runs as a **separate** compose project at `/opt/n8n` (localhost-only port `5678`); Portfolio Caddy and frontend are untouched.

```bash
DEPLOY_N8N=1 ./scripts/deploy-remote.sh
```

First run creates `/opt/n8n/.env` from `.env.prod.example` and exits — fill `DISCORD_BOOKING_ALERT_WEBHOOK_URL`, `CALENDLY_PERSONAL_ACCESS_TOKEN`, and `WEBHOOK_URL`, then re-run. The **site deploy still completes** on that run; only n8n setup stops until secrets are filled.

On each `DEPLOY_N8N=1` run the script also:

1. Clones/pulls [HaDuve/n8n](https://github.com/HaDuve/n8n) into `/opt/n8n`
2. Builds `workflows/booking-alert.json` via a one-off `node:22` container (no Node required on the host)
3. Validates env with `npm run check:prod-stack`
4. `docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d`

Env: `REMOTE_N8N_DIR` (default `/opt/n8n`), `N8N_REPO_URL`. Requires [HaDuve/n8n](https://github.com/HaDuve/n8n) `main` at or past prod-stack merge ([#8](https://github.com/HaDuve/n8n/pull/8)). See [n8n docs/prod-stack.md](https://github.com/HaDuve/n8n/blob/main/docs/prod-stack.md).

Syntax check (local): `bash -n scripts/deploy-remote.example.sh scripts/lib/deploy-n8n-remote.sh`

### Manual deploy on the server

If you prefer to run Compose on the VM directly (same result as the script’s remote steps):

```bash
cd /opt/Portfolio   # or your REMOTE_DIR
git pull origin main
docker compose run --build --rm frontend
docker compose up -d --build caddy analytics
```

After content-only changes, rebuilding `frontend` is usually enough; Caddy picks up files from the volume without a restart.

### Server environment (`.env`)

| Variable | Where | Purpose |
| --- | --- | --- |
| `ANALYTICS_INGEST_SECRET` | Server `.env` + baked into static build as `NEXT_PUBLIC_ANALYTICS_INGEST_KEY` | Shared ingest credential (deters noise; not secret from a motivated attacker) |
| `ANALYTICS_IP_HASH_SALT` | Server `.env` only | Salt for pseudonymous visitor key (no raw IP in SQLite) |

Generate once on first deploy (the script does this) or copy from `.env.example` and fill with `openssl rand -hex 32`.

### Click telemetry retention (prune)

Scheduling clicks are stored in SQLite on the `analytics_data` volume. Per [ADR-0003](docs/adr/0003-app-server-analytics.md), **analytics retention** is **12 months** — older rows should be deleted.

**Normal deploys do not prune.** Run retention separately (e.g. monthly), not on every site update:

```bash
# From laptop (deploy script + prune in one SSH session)
PRUNE_CLICKS=1 ./scripts/deploy-remote.sh

# Or on the server only
cd /opt/Portfolio
docker compose run --rm analytics node dist/prune-clicks.js
```

Example monthly cron on the server (`crontab -e`):

```cron
0 3 1 * * cd /opt/Portfolio && docker compose run --rm analytics node dist/prune-clicks.js >> /var/log/portfolio-prune.log 2>&1
```

Caddy access logs used for page-view funnel analysis are rotated in `caddy/Caddyfile` (`roll_keep_for 8760h` ≈ 12 months).

### Lead funnel report (operator)

The **Funnel report** joins **Logged page views** (parsed from the Caddy **access log** on demand) with **Scheduling clicks** from the **click store** (SQLite). Run over SSH on VM1 after deploy; not a public dashboard. See [ADR-0003](docs/adr/0003-app-server-analytics.md) and `CONTEXT.md` (Measurement).

**From your laptop** (same SSH target as deploy; local script is gitignored):

```bash
cp scripts/funnel-report-remote.example.sh scripts/funnel-report-remote.sh   # once
chmod +x scripts/funnel-report-remote.sh
# optional: export SSH_TARGET=root@YOUR_IP REMOTE_DIR=/opt/Portfolio

./scripts/funnel-report-remote.sh                    # last 12 months → CSV under .local/funnel-reports/
./scripts/funnel-report-remote.sh 2026-05-01 2026-05-31
PLACEMENT_BREAKDOWN=1 ./scripts/funnel-report-remote.sh 2026-05-01 2026-05-31

# Copy rolled access logs + clicks.sqlite for offline / local Vitest-style runs:
GRAB_RAW=1 ./scripts/funnel-report-remote.sh 2026-05-01 2026-05-31
```

The script runs `funnel-report-cli` on the server, saves comma-separated output under `.local/funnel-reports/` (e.g. `funnel-2025-05-23_2026-05-23.csv`), and with `GRAB_RAW=1` also downloads snapshots to `analytics/.remote-data/` (both paths are gitignored).

**Access log on the server:** inside the Caddy container under `/var/log/caddy/` (Docker volume `caddy_logs`, JSON one object per line). The active file is `access.log`; Caddy also keeps rolled segments named like `access-<timestamp>-<reason>.log` (see [Caddy log rolling](https://caddyserver.com/docs/caddyfile/directives/log)).

**Which log files are read:** `funnel-report-remote` passes `--log '/var/log/caddy/access*.log'` so the active file and rolled segments are included. The CLI alone defaults to `/var/log/caddy/access.log` (current file only); long date ranges then **undercount** with no warning unless you pass a glob or repeat `--log`.

```bash
# Volume names may be prefixed with the compose project (e.g. portfolio_caddy_logs).
docker compose run --rm \
  -v portfolio_caddy_logs:/var/log/caddy:ro \
  -v portfolio_analytics_data:/data:ro \
  analytics node dist/funnel-report-cli.js \
  --from 2026-01-01 \
  --to 2026-05-31 \
  --log '/var/log/caddy/access*.log'
```

**Click store:** `/data/clicks.sqlite` on the `analytics_data` volume (same DB as ingest). The one-off `docker compose run` container must mount that volume read-only; otherwise the CLI opens an empty SQLite file and **clicks are always zero**.

**Caddy access logs:** after changing `caddy/Caddyfile` (e.g. adding `log { output file … }`), restart Caddy so the running process picks up the config (`docker compose restart caddy` — deploy script does this). Until then, the `caddy_logs` volume may stay empty and **views stay zero** even with traffic.

Manual run on the server (`/opt/Portfolio` or your `REMOTE_DIR`):

```bash
# Mount Caddy logs + click store read-only (volume names may be portfolio_*)
docker compose run --rm \
  -v portfolio_caddy_logs:/var/log/caddy:ro \
  -v portfolio_analytics_data:/data:ro \
  analytics node dist/funnel-report-cli.js \
  --from 2026-05-01 \
  --to 2026-05-31 \
  --log '/var/log/caddy/access*.log'

# Home page: offering + placement breakdown (Freelance vs Coaching intent)
docker compose run --rm \
  -v portfolio_caddy_logs:/var/log/caddy:ro \
  -v portfolio_analytics_data:/data:ro \
  analytics node dist/funnel-report-cli.js \
  --from 2026-05-01 \
  --to 2026-05-31 \
  --log '/var/log/caddy/access*.log' \
  --placement-breakdown
```

Output is tab-separated: `path`, `views`, `clicks`, `click_rate` (percent). Paths match the Lead funnel allowlist (Home `/de/`, `/en/` and the four Landing Page slug pairs in `CONTEXT.md`).

With `--placement-breakdown`, home rows list `offering:freelance` / `offering:coaching` rollups (from placement suffixes) plus per-placement lines. Legacy rows stored as `hero` or `contact` still appear in placement lines and in page `clicks`, but they do not count toward `offering:*` until they age out of the click store.

**Deploy:** Ship the analytics ingest service and the static frontend together when changing placement labels. Ingest rejects legacy `hero` / `contact` payloads; a frontend-only or analytics-only deploy can drop clicks in between.

**Retention:** **Analytics retention** is **12 months** for both the click store (monthly `prune-clicks` above) and access logs (`roll_keep_for 8760h` in `caddy/Caddyfile`). Funnel queries should use date ranges within that window.

Local (after `cd analytics && npm run build`):

```bash
npm run funnel-report -- --from 2026-05-22 --to 2026-05-22 \
  --log fixtures/access-sample.jsonl \
  --db /path/to/clicks.sqlite
```

Parser and report logic are covered by Vitest in `analytics/` (`access-log-parser`, `funnel-report`, `funnel-report-cli`).

## VM2 (database)

No database for this static stack. Click telemetry uses SQLite on VM1. If you add PostgreSQL later, run it on a separate VM and restrict access to the app VM only.

## References

- [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports)
- [Compose file](https://compose-spec.github.io/compose-spec/03-compose-file.html)
- [Caddy automatic HTTPS](https://caddyserver.com/docs/automatic-https)
- App-server analytics: `docs/adr/0003-app-server-analytics.md`, `CONTEXT.md` (Measurement)
