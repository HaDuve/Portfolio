#!/usr/bin/env node
/**
 * Red-capable Ahrefs-aligned checks against the static export (frontend/out).
 * Exit 1 if any check fails. Run after `next build`.
 *
 * Thresholds mirror Ahrefs site-audit heuristics used in the 2026-07-31 crawl:
 * - meta description short < 120, long > 160
 * - OG incomplete without og:image
 * - html[lang] must match the locale segment (hreflang/lang mismatch)
 * - schema.org: Person/Service must not use invalid inLanguage
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const OUT = join(__dirname, "..", "out");

const META_MIN = 120;
const META_MAX = 160;
const REQUIRED_OG = ["og:title", "og:description", "og:image", "og:url", "og:type"];

/** @type {{ path: string; severity: string; message: string }[]} */
const failures = [];

function walkHtml(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (name === "_next" || name === "projects" || name === "assets") continue;
      walkHtml(full, acc);
    } else if (name === "index.html") {
      acc.push(full);
    }
  }
  return acc;
}

function unescape(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'");
}

function analyze(filePath, html) {
  const rel = relative(OUT, filePath);
  const isEn = rel === "en/index.html" || rel.startsWith("en/");
  const expectedLang = isEn ? "en" : "de";

  // Skip root stub, 404 shells, and Next error documents (notFound static shells)
  if (
    rel === "index.html" ||
    rel.startsWith("404") ||
    rel.startsWith("_not-found") ||
    html.includes('id="__next_error__"')
  ) {
    return;
  }

  const langMatch = html.match(/<html[^>]*\slang=["']([^"']+)/i);
  const htmlLang = langMatch?.[1] ?? null;
  if (htmlLang !== expectedLang) {
    failures.push({
      path: rel,
      severity: "error",
      message: `html lang="${htmlLang}" expected "${expectedLang}" (hreflang/lang mismatch)`,
    });
  }

  const descTag =
    html.match(/<meta[^>]+name=["']description["'][^>]*>/i)?.[0] ??
    html.match(/<meta[^>]+content=["'][^"']*["'][^>]+name=["']description["'][^>]*>/i)?.[0];
  const descContent = descTag?.match(/content=["']([^"']*)["']/i)?.[1];
  const desc = descContent ? unescape(descContent) : null;
  if (!desc) {
    failures.push({
      path: rel,
      severity: "warning",
      message: "missing meta description",
    });
  } else if (desc.length < META_MIN) {
    failures.push({
      path: rel,
      severity: "warning",
      message: `meta description too short (${desc.length} < ${META_MIN})`,
    });
  } else if (desc.length > META_MAX) {
    failures.push({
      path: rel,
      severity: "warning",
      message: `meta description too long (${desc.length} > ${META_MAX})`,
    });
  }

  /** @type {Set<string>} */
  const og = new Set();
  for (const tag of html.matchAll(/<meta[^>]+property=["'](og:[^"']+)["'][^>]*>/gi)) {
    og.add(tag[1].toLowerCase());
  }
  for (const tag of html.matchAll(
    /<meta[^>]+content=["'][^"']*["'][^>]+property=["'](og:[^"']+)["'][^>]*>/gi,
  )) {
    og.add(tag[1].toLowerCase());
  }
  const missingOg = REQUIRED_OG.filter((k) => !og.has(k));
  if (missingOg.length) {
    failures.push({
      path: rel,
      severity: "warning",
      message: `Open Graph incomplete: missing ${missingOg.join(", ")}`,
    });
  }

  const jsonlds = [
    ...html.matchAll(
      /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ].map((m) => m[1]);

  for (const raw of jsonlds) {
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      failures.push({
        path: rel,
        severity: "notice",
        message: "JSON-LD is not valid JSON",
      });
      continue;
    }
    const nodes = [];
    if (Array.isArray(data["@graph"])) nodes.push(...data["@graph"]);
    else nodes.push(data);

    for (const node of nodes) {
      const type = node["@type"];
      if (type === "Person" && "inLanguage" in node) {
        failures.push({
          path: rel,
          severity: "notice",
          message: "Person.inLanguage is invalid on schema.org (use knowsLanguage)",
        });
      }
      if (type === "Service" && "inLanguage" in node) {
        failures.push({
          path: rel,
          severity: "notice",
          message:
            "Service.inLanguage is invalid on schema.org (omit; language belongs on WebSite/FAQPage)",
        });
      }
      if (type === "Service" && "availableLanguage" in node) {
        failures.push({
          path: rel,
          severity: "notice",
          message:
            "Service.availableLanguage is invalid on schema.org (use ServiceChannel if needed)",
        });
      }
    }
  }

  // Internal link to site root without locale (308 → /de/)
  for (const href of html.matchAll(/href=["'](https:\/\/hannesduve\.com\/?)["']/gi)) {
    failures.push({
      path: rel,
      severity: "warning",
      message: `links to redirecting URL ${href[1]} (use /de/ or /en/)`,
    });
  }

  // Apple store URLs without country segment redirect 301 → /us/...
  for (const href of html.matchAll(
    /href=["'](https:\/\/apps\.apple\.com\/app\/[^"']+)["']/gi,
  )) {
    failures.push({
      path: rel,
      severity: "notice",
      message: `external Apple URL redirects: ${href[1]} (use /de/app/ or /us/app/)`,
    });
  }
}

if (!existsSync(OUT)) {
  console.error(`Missing export dir: ${OUT} — run next build first`);
  process.exit(2);
}

for (const file of walkHtml(OUT)) {
  analyze(file, readFileSync(file, "utf8"));
}

if (failures.length === 0) {
  console.log("site-audit-check: OK (0 issues)");
  process.exit(0);
}

console.log(`site-audit-check: ${failures.length} issue(s)\n`);
for (const f of failures) {
  console.log(`[${f.severity}] ${f.path}: ${f.message}`);
}
process.exit(1);
