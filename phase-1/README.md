# Phase 1 — AI Bridge

This repository's Phase 1 baseline is the reviewed AI_Bridge(4) implementation supplied for this project.

## Baseline

- Source snapshot: AI_Bridge(4)
- Core: model-agnostic Wire bridge
- Protocol: versioned structured `wire` messages
- Runtime: permissioned filesystem tools
- Response detection: MutationObserver-first
- Safety: path policy, bounded operations, locks, optimistic conflict detection
- Reliability: request table, cancellation, audit trail, latency tracing

The complete supplied AI_Bridge(4) ZIP is retained as the Phase 1 distribution artifact during repository migration. The repository's Phase 2 code is intentionally layered independently so browser-agent work does not destabilize the Phase 1 runtime.

## Phase 1 production gates

Before public production, complete authentication on `/api/chat`, mandatory production auth/database configuration, strict pairing source binding and expiry, distributed rate limiting, strict protocol-version rejection, explicit max-hop failures, persistence error reporting, and full CI/browser E2E verification.
