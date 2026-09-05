# AI_Wire Phases

## Phase 1: AI Bridge

`Web model → DOM bridge → Wire protocol → Agent runtime → permissions → filesystem`

Phase 1 is intentionally model-agnostic. A web model can participate through its normal session UI without requiring a provider API key for the session bridge.

### Phase 1 acceptance criteria

- Event-driven response detection with polling only as fallback.
- Request IDs and duplicate/replay state tracking.
- Canonicalized and policy-checked file paths.
- Bounded reads, writes, searches, and snapshots.
- Per-path write serialization and optimistic conflict detection.
- Deterministic tool-batch semantics.
- Cancellation propagation where operations are cancellable.
- Local audit records and latency traces.
- Persistent state with a virtual filesystem fallback.

## Phase 2: Browser Agent

`Agent runtime → Browser agent → browser session`

The browser agent is provider-neutral. The core uses a `BrowserController` interface so Playwright, a browser extension, or another local controller can be added without changing the policy/runtime layer.

### Design principles

1. Accessibility first; prefer roles and accessible names over brittle selectors.
2. Stable, short-lived element references in page snapshots.
3. Least privilege: inspection is safer than interaction.
4. Explicit URL validation before navigation.
5. Cancellation for long-running jobs.
6. Request IDs and audit records for browser actions.
7. Never expose stored passwords, cookies, tokens, or other secrets to the model.

### Next Phase 2 work

- screenshots and vision-assisted targeting
- download/upload mediation
- isolated browser profiles
- multi-tab orchestration
- recovery and retry policies
- browser E2E tests
- remote browser workers
