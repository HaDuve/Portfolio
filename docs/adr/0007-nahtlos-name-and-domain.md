# ADR-0007: The site is called Nahtlos and lives on nahtlos.ai

## Status
Accepted. Extends ADR-0006.

## Context
`hannesduve.com` says who, not what. The offer is an AI system of your own that fits into the way you already work, so the name should say that in one serious word.

## Decision
- The name is **Nahtlos** ("seamless"), the address is `nahtlos.ai`. Hannes Duve stays visible as the person behind it: subhead, footer, contact, legal pages and structured data.
- Headline: "Deine eigene KI, eingebaut in deine Arbeit." The idea from ADR-0006 moves to the subhead: it asks before it gets serious.
- `hannesduve.com` redirects permanently (308), each page to the same path. It stays registered: links, search results and `hourden.hannesduve.com` depend on it.
- The frontend reads name and address from `frontend/src/lib/site.ts`. Caddy, the analytics origin allowlist and `docker-compose.yml` name the domain themselves.

## Considered options
- *Serve both domains:* rejected, two addresses for the same pages compete in search.
- *A subdomain or a `.de` only:* rejected, `nahtlos.de` is taken.

## Consequences
- "Nahtlos" is an everyday word. It is hard to protect as a word mark and hard to rank for alone, so titles lead with the service.
- Deploy only once `nahtlos.ai` resolves to the server. Before that, the redirect would lead nowhere.
- Consent for Google Ads is stored per domain, so visitors are asked again once.
