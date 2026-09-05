# AI_Wire

AI_Wire is a model-agnostic local agent bridge. It lets ordinary web-model sessions emit a small structured Wire protocol while a local runtime performs controlled tools such as workspace inspection and file operations.

## Phases

### Phase 1 — AI Bridge

The Phase 1 foundation provides model-agnostic web-session bridging, MutationObserver-first response detection, a versioned Wire protocol, tool batching, request IDs, filesystem path policy, permissions, safe writes, conflict detection, audit trails, cancellation, persistence, and latency tracing.

The reviewed Phase 1 source snapshot is `phase-1/AI_Bridge-4.zip` in the project distribution. The production review identified final hardening items around API authentication, production auth gates, pairing source binding, distributed rate limits, and full CI/E2E verification.

### Phase 2 — Browser Agents

Phase 2 adds a provider-neutral browser-agent layer on top of the Phase 1 runtime. It separates browser control, page snapshots, semantic element references, permissions, navigation validation, cancellation, and audit hooks. The initial controller is deterministic and testable without requiring a real browser; a Playwright or extension controller can implement the same interface.

## Architecture

`Model → Wire bridge → Agent runtime → permissions → tools`

Phase 2 extends this to:

`Model → Agent runtime → Browser agent → browser session`

The model never receives unrestricted filesystem or browser privileges. All operations are treated as untrusted requests and pass through policy and execution boundaries.

## Security

For production deployments, authentication, distributed rate limiting, secure pairing, explicit production environment gates, and browser-sensitive-action confirmations must be enabled before exposing an agent runtime beyond a trusted environment.

## License

MIT. See `LICENSE`.
