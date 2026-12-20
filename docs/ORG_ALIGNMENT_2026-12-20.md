# Org alignment: where this work attaches, and where it would be decorative

Date: 2026-12-20. Companion to `docs/SYNTHESIS_2026-12-20.md` and
`docs/CONXIAN_APPLICABILITY.md`.

## 0. Verdict

| Repository | Verdict | Reason |
| --- | --- | --- |
| `conxian-gateway` | **Attach — instrument only** | It is the request path. It has arrival traffic, an inline verification stage, and currently no capacity measurement at all. |
| `conxian-nexus` | **Attach — as a finding, not a model** | Its open epic #858 is an instance of the predicted failure. One narrow foothold exists (quota gate). |
| `conxian-business` | **Attach — as a gate, not a model** | It already has the right machinery (claim records, verifier scripts, research-candidate ledger). Do not feed the model into SLA. |
| `conxian_market` | **Do not touch** | Published library, no runtime, no requests, no service rate. There is nothing to measure. |
| `dual-spiral-research-extension` | **Keep as research** | Audit and agenda. Not a dependency. |

## 1. Gateway — instrument only

The gateway is the only honest home for this work, and only for measurement.
`docs/CONXIAN_APPLICABILITY.md` §3 already specifies the target; the code read
confirms it and adds six specific defects.

### 1.1 Defects found (verified by reading source at `main` `3026ca6`)

| # | Defect | Location | Severity |
| --- | --- | --- | --- |
| G1 | `latency_tracker` layer is registered before `/api/v1` and `/admin/v1` nests, so it wraps only `ROOT_ROUTES` and `/openapi.json`. `conxian_requests_total` is blind to the entire API surface. | `internal/api/src/routes.rs:697–726` | **High** |
| G2 | `conxian_verification_{requests,success,failure}_total` are rendered but never incremented in production. The only assignment in the repo is `s.metrics.verification_success = 5;` in a test. | `handlers.rs:321–329`; `pkg/conxian-core/src/lib.rs:106–108`; `cmd/gateway/tests/api_tests.rs:3061` | **High** |
| G3 | Rate limiting and audit are invoked only from `ManagedAuth::authorize`, so only `/api/v1/agent/*` and onboarding are governed. Public, ~60 institutional bearer routes and `/admin/v1` are neither limited nor audited. | `tenant.rs:377–384` | **High** |
| G4 | `PostgresAuditSink` drops events on a full channel and increments `dropped()`, which is never exported. Audit loss is invisible. | `internal/api/src/audit.rs` | Medium |
| G5 | No latency histogram, no `in_flight`, no queue depth, no backpressure counter anywhere in first-party code. | repo-wide | Medium |
| G6 | `latency_tracker` takes a global `state.shared.write()` per request and logs the raw URI path, which is unbounded cardinality for `/chains/{chain}`, `/devices/{id}`. Instrumenting more traffic through it as-is would add contention and label explosion. | `internal/api/src/middleware.rs:10–35` | Medium |

G1–G3 are not model problems. They are why the gateway cannot currently answer
"how much work are we doing, and are we verifying it?" That question matters
independently of this thesis.

### 1.2 Issue text, ready to file

> **Title:** Instrument the request path: fix request counting, add verification latency histograms and per-route arrival metrics
>
> **Context.** We cannot currently answer basic capacity questions about the gateway: how many requests arrive per route, how long verification takes, what fraction of traffic is resolved before the expensive verification path, or whether any requests are being shed. Three specific defects block this.
>
> **Defects.**
> 1. `internal/api/src/routes.rs:697–726` — `latency_tracker` is layered before the `/api/v1` and `/admin/v1` nests. In axum a `Router::layer` applies only to routes already registered, so the middleware wraps `ROOT_ROUTES` and `/openapi.json` only. `conxian_requests_total` therefore excludes all API traffic. Fix: move the `.layer(...)` call after the nests.
> 2. `conxian_verification_requests_total`, `_success_total` and `_failure_total` are rendered at `handlers.rs:321–329` from `GatewayMetrics` fields that no production code path increments. The only assignment in the repository is a test fixture at `cmd/gateway/tests/api_tests.rs:3061`. These three series are permanently zero in production while the test suite suggests otherwise. Fix: increment them at the verification boundaries, or remove them.
> 3. `PostgresAuditSink` drops events when its bounded channel is full and increments a `dropped()` counter that is never exported. Fix: export it.
>
> **Scope.**
> - Label the request counter by axum `MatchedPath`, not raw URI, to keep cardinality bounded. `route_registry.rs` is the natural label set.
> - Add `conxian_verification_duration_seconds{attestation,outcome}` as a histogram at `verify_tee_attestation`, `verify_attestation`, `UniversalVerifier::verify_state_proof`, and the L402 credential check.
> - Move counters off `SharedState`'s global `RwLock`; instrumentation must not become the bottleneck.
> - Add `reject_stage` to audit events so the triage share is computable.
> - Keep per-tenant dimensions behind the authenticated `GET /api/v1/metrics`, not the public `/metrics`.
>
> **Acceptance.** A request to any `/api/v1/*` route increments `conxian_requests_total{route=...}`; a verification call produces histogram observations with a non-zero count; an induced audit backlog makes `dropped()` visible in `/metrics`; no unbounded label values are emitted for parameterised routes.
>
> **Explicitly out of scope.** Adding a queue, admission control, or a capacity model. Verification is inline today; a queue would be an architectural change and should be decided separately.

Note that this issue is written without reference to Dual Spiral. That is
deliberate: it should survive the thesis.

### 1.3 What not to do in the gateway

- Do not import the engine. Do not add a `capacity_forecast` route.
- Do not gate routing or backpressure on any model output.
- Do not describe `/metrics` as capacity telemetry. It is mempool state plus
  counters that mostly do not increment.

## 2. Nexus — a finding, not a model

Two things attach, one of them uncomfortable.

### 2.1 Epic #858 is the predicted failure mode, already open

`src/verification/trust.rs` states the right principle. Open epic #858 records
that 17 of 39 alerts are one repeated CWE-345/347 defect: the verifier accepts
the caller's own claim as the trust anchor. `src/executor/evm.rs` reports a
constant `verified_at_height`; `src/executor/stacks.rs` format-checks a
caller-supplied value.

That is the thesis's dark branch — nominal throughput maintained while
independent verification is dropped — sitting in an open P1 epic. The
remediation already designed (`NEXUS_TRUST_ANCHORS`, `AnchorChain`) is the
pre-verified branch.

**Action:** none beyond existing work. This is a reason to prioritise #858, not
a reason to add a model. Worth recording that the failure was predicted
independently, because it is evidence that the mechanism is real in this
codebase.

### 2.2 The one genuine foothold: the quota gate

`src/api/billing/mod.rs` implements a real two-rate admission decision:

```rust
const GRACE_PERIOD_DURATION_SECONDS: i64 = 86400;
const GRACE_PERIOD_EFFICIENCY: f32 = 0.4;
enum QuotaDecision { WithinLimit, GraceAllowed, GraceThrottled, GraceExpired }
```

Full rate within the monthly limit, then 24 hours at 40% throughput, then hard
fail. That is a service-rate concept with a degradation ramp.

`0.4` is a constant. If Conxian ever measures a real degradation curve, that is
where a measured value could legitimately replace an assumed one. That is the
entire scope of legitimate model use in Nexus.

**Do not** model queueing in Nexus. Its `/metrics` surface is three BIP-110
series; λ and μ are unobservable there.

### 2.3 One stale pointer to fix in passing

`get_sla_scorecard_handler` returns 501 and its `"tracking"` field points at
nexus **#707**, which is closed and unrelated. If that file is touched, fix the
pointer.

## 3. Business — a gate, not a model

Business already has better reliability machinery than the model offers, and
the right admission path for anything new.

### 3.1 Do not feed the model into SLA

`docs/SLA.md` v1.1 is unusually honest: 99.5% monthly, with three named
preconditions — **Measured**, **Staffed**, **Redundant** — and the explicit
statement that one process on one Droplet in one region does not earn the
number. `ops/service-registry.json` records
`slo.status: "measured-since-2026-12-03-insufficient-history"`.

Adding a model-derived forecast to that would make the document less honest,
not more. `docs/CONXIAN_APPLICABILITY.md` §4.4 already forbids it.

### 3.2 Two things that do fit

**(a) A claim-audit gate.** Business already runs ~50 `scripts/verify_*.py`
reconcilers over `ops/*.json`. Add one that requires every quantitative
operational claim to carry three fields:

```json
{ "value": 99.5, "denominator": "calendar month, all requests",
  "censoring_note": "none / <explanation>", "triage_share": 0.94 }
```

That is mechanisms M2 and M1 from the synthesis turned into a check. It is
cheap, it is idiomatic to this repository, and it applies to every future claim
rather than to one model. This is the highest-value use of the research
anywhere in the org.

**(b) Verification debt as a cost line.** `docs/operations/COST_MODEL.md` and
`cost-model.json` already compute cost-to-serve with a bijection against
`deployment-inventory.json`. Age-weighted unverified work — security alerts
open beyond a threshold, CVEs deferred, attestations unverified — is a real
cost with a real half-life. Adding a `verification_debt` block, measured from
issue and alert ages, would give the org a quantity it currently lacks and
cannot fake.

### 3.3 The admission path already exists

`docs/BOS_RESEARCH_CANDIDATE_LEDGER.md` scores research candidates on
governance/risk, reuse, evidence readiness, dependency unblocking, containment
and autonomy, enforced by
`scripts/verify_bos_research_candidate_ledger.py`. That is the correct way to
admit any further work on this model — not a new process.

Suggested disposition: admit **the instrumentation work** as a candidate
(it scores well on reuse and unblocking, poorly on evidence readiness until
built), and **not** the model.

## 4. Market — do not touch

`conxian_market` is a published npm library (`@conxian/market-sdk` 0.2.4;
repository 0.3.0) with no runtime, consumed by `conxius-wallet` and
`conxius-platform` but not by gateway or nexus. Its own issue #263 records the
consumption gap as an open ownership question. All seven open issues are
governance, ops or finance; there is no engineering backlog.

Its `analysis/` directory is an economics surface (survival models, fee
elasticity), and `src/sla_engine.ts` evaluates locally only. Adding a queueing
model there would be decorative.

The correct action is the one already recorded in #263: leave the separation
intact, and do not introduce an artificial dependency.

## 5. Sequencing

| Order | Action | Repo | Effort | Blocking? |
| --- | --- | --- | --- | --- |
| 1 | Fix G1 (layer order) and G4 (export `dropped()`) | gateway | minutes | No |
| 2 | Fix G2 — increment or delete the three verification counters | gateway | hours | No |
| 3 | Add verification duration histograms and `MatchedPath` labels | gateway | hours–days | No |
| 4 | Add `reject_stage` to audit events | gateway | hours | Depends on 3 |
| 5 | Claim-audit reconciler | business | days | No |
| 6 | `verification_debt` cost block | business | days | No |
| 7 | Decide, explicitly, whether verification should be queued | gateway | design | Yes — blocks backlog-age measurement |
| 8 | Only then: consider calibration | — | — | Blocked on 1–7 |

Steps 1–6 are worth doing whether or not the thesis survives. Step 7 is an
architecture decision that should not be smuggled in as instrumentation. Step 8
is contingent on the upstream end-2029 checkpoint and on steps 1–7.

## 6. The question the org cannot currently answer

Worth stating plainly, because it is the real finding:

> How much verification work does Conxian perform per day, how long does it
> take, what fraction of arrivals is resolved before the expensive path, and
> what is the age of the oldest unverified item?

No Conxian repository can answer that today. `conxian-gateway` has the traffic
but not the instrumentation; `conxian-nexus` has verification but not the
metrics; `conxian-business` has the claims but not the underlying quantities;
`conxian_market` has no runtime.

That gap is the thesis's actual value. It is a description of what we are not
measuring.
