# Synthesis: re-reading the thesis against Conxian's actual code

Date: 2026-12-20. Basis: full read of the upstream repository at `616829c`, plus
a code-level read of `conxian-gateway`, `conxian-nexus`, `conxian_market` and
`conxian-business`.

## 0. The finding in one line

The transferable content of this thesis is not a law about 1450–2035. It is a
set of **measurement-failure mechanisms**, and three of them are live in
Conxian's own telemetry today.

## 1. The thesis is written in two registers that contradict each other

At the same commit, in the same tree:

| Document | Says |
| --- | --- |
| `research/UNIFIED_THEORY_SYNTHESIS.md` L11 | "**three unexpected structural laws** emerge" |
| `research/ENGINE_CAPABILITIES.md` L3 | shifts the project to "**programmable operational foresight**" |
| `research/CROSS_DOMAIN_FRONTIERS.md` L8 | "The **Thermodynamic Proof** of Why Energy Cannot Cancel Verification Lag" |
| `research/METHODOLOGY.md` L5–7 | "**No data have been analyzed and no empirical result is claimed here**" |
| `research/TESTING_ROADMAP.md` L5–9 | "not a preregistration, completed case selection, analysis or empirical result" |
| `research/PROPOSAL_AUDIT.md` L5–9 | "does **not** validate the Dual-Spiral Hypothesis" |

Both are honest. They describe different things: the first set describes the
*model*, the second describes the *evidence*. But a reader cannot tell which
register a given sentence belongs to, and the assertive register wins because
it is more quotable.

This is the primary scientific liability. It is not a data problem; it is a
labelling problem, and it is cheap to fix. Every claim needs a status header,
using the vocabulary the project already defines
(`upstream/research/PROGRAM_SPEC.md`, "Evidence-state vocabulary").

**Consequence for Conxian:** any internal document that quotes "three laws"
is unsupportable and will not survive contact with a reviewer. Any document
that quotes "three candidate regularities, of which the operations-level one
has supporting evidence" is defensible. There is no middle option.

## 2. What actually survives

### 2.1 The narrowed claim

`research/LITERATURE_REVIEW.md` §2.2 already did this work and did it well.
The claim that survives is:

> Whether λ_claims interacts **non-linearly and non-compensatingly** with
> μ_verify(N), modularity M, and calibration T ∈ [0,1], such that passive
> energy cannot compensate for missing checkpoints without adding latency τ_N;
> and such that overload produces bifurcation into a pre-verified branch, a
> dual-track triage branch, or a detection-lag branch.

The generic claim — "technology outpaces institutions, causing instability" —
is explicitly **rejected** by the same document as non-novel, overlapping
Ashby (1956), Polanyi (1944), Tainter (1988) and Eisenstein (1979). That
concession is correct and should be kept prominently.

### 2.2 The evidence that is real

| Result | Figure | Why it holds up |
| --- | --- | --- |
| Dual-track bifurcation | OR 46.0 (95% CI 26.3–80.5); 1.92% of KEV unanalyzed vs 48.42% of non-KEV, 2024–2026 | Cross-agency independence: CISA assigns exploitation status, NIST assigns enrichment status, so predictor and outcome are not the same act |
| DTCC T+1 | affirmation 73% → 94.55%; CNS fails 1.90%; clearing fund −29% (−$3.7B) | A genuine falsifying counter-example to "compression causes strain" |
| LBNL interconnection | median wait 55 months (2024), 70–77% withdrawal | Independent, large, well-documented |
| arXiv rate limit | Oct +4.43%, Nov +3.84% vs September | A clean 60-day null result, reported as null |
| OpenAlex retractions | 14.83/10k (2022) → 0.59/10k (2026), diagnosed as censoring + 90.7% denominator surge | A caught measurement artefact, reported as such |

The last two are the most valuable items in the repository, because they are
negative results that were published rather than buried. `FT-01`–`FT-07` is a
stronger asset than any of the "laws".

### 2.3 The evidence that cuts against

| Counter-case | What it shows |
| --- | --- |
| Tokugawa Japan, 1603–1867 | >250 years of internal peace under intense print expansion. Scale and velocity alone do not produce strain. |
| Dittmar (2011) | Cities adopting 15th-century presses grew **60% faster** 1500–1600. Expansion produced adaptation, not collapse. |
| `FT-06` | Compressing the settlement cycle 50% *lowered* fail rates. |
| `FT-04` | A quota cap did not reduce arrivals within 60 days. |

These are not embarrassments. Together they are the thesis's most defensible
contribution: **the mechanism is conditional on containment and pre-verification
structure, not on scale.** That is a real, well-evidenced, negative-flavoured
result. It is also the version Conxian can use, because containment and
pre-verification are things a software system actually has.

### 2.4 The competitor the project already named

`research/CRITICAL_CHALLENGES_AND_EXPANSION.md` §3 concedes, correctly:

- **Ashby (1956)** requisite variety formalises the core "capacity vs
  disturbance variety" condition.
- **Garicano (2000)** "directly models organizational processing throughput and
  escalation queues."
- **Tainter (1988)** already covers complexity plus energy-headroom exhaustion.
- **Turchin** competes directly on multi-trajectory strain.

And `LITERATURE_REVIEW.md` §2.3 states the falsifier for the novelty claim
itself: if Garicano 2000 or a single-sector mechanism matches out-of-sample
variance, the contribution **demotes** to "cross-domain empirical benchmark
and operational synthesis."

That test has not been run. It is the single highest-value research task
available, and it is cheap, because Garicano's model is analytic.

## 3. The reframing I would recommend

**Move the centre of gravity from macro-history to operations research on
verification pipelines.** Keep the historical work as scope conditions.

| | Current framing | Recommended framing |
| --- | --- | --- |
| Object | Civilisational coordination strain, 1450–2035 | Verification throughput in instrumented pipelines |
| Measurable | No (no λ or μ exists for 1450) | Yes (requests, service time, backlog, age) |
| Rival | Turchin, Tainter, Panov, von Foerster | Garicano 2000, Kingman 1961, Little 1961 |
| Falsifiable within | Decades | One release cycle |
| Conxian can test it | No | Yes |

Reasons this is the stronger position:

1. **Every quantity in the inequality is observable in an operations setting and
   unobservable in a historical one.** `λ_raw · τ_verify(N) ≤ C_verified ·
   M_parallel` is a meaningful sentence about a queue and a metaphor about a
   century.
2. **The evidence base is already operations research.** NVD, DTCC, LBNL and
   arXiv are all instrumented systems. The historical windows contribute
   nothing to the quantitative case and a great deal to the risk of
   unfalsifiability.
3. **The mathematics is standard and citable.** Kingman for heavy traffic,
   Little for L = λW, Garicano for hierarchical escalation. Nothing needs to be
   invented, which removes the novelty attack surface.
4. **The negative results become the thesis.** "Scale alone does not produce
   strain; containment rules are primary" (Tokugawa, Dittmar, DTCC T+1) is a
   defensible, useful, evidence-backed statement. It is also a design rule.

What to keep from the historical programme: Tokugawa and Dittmar as explicit
scope conditions, and the Panov/von Foerster work as a *falsified* baseline
(`FT-07`) — which is a legitimate and useful contribution to that literature
in its own right.

## 4. The five mechanisms worth taking

Independent of whether the model survives:

| # | Mechanism | Evidence | Instruction to Conxian |
| --- | --- | --- | --- |
| M1 | **Dual-track bifurcation** — under overload, systems keep the critical lane fast and starve the tail; they do not fail uniformly | OR 46.0; engine sweep reproduces it (critical clearance 99.2% while tail backlog 94.0%) | Measure per-lane. A global backlog or error rate will hide the starvation. |
| M2 | **Denominator surge and right-censoring** — a falling rate can mean a growing denominator or a detection lag | `FT-05`: −96% apparent improvement, entirely artefactual | Every rate metric needs a denominator note and a censoring note, or it is not a metric. |
| M3 | **Quota limiting redistributes rather than reduces** | `FT-04`: cap did not reduce arrivals in 60 days | A per-tenant rate limit changes the shape of traffic, not its volume, wherever identities are substitutable. |
| M4 | **Non-compensating verification stages** — accuracy is bought with stages, and stages cost throughput; it cannot be bought with compute at one stage | Hopfield 1974 / McKeithan 1995; engine ΔE = 2.5 k_BT assumption | Proof-depth policy is a throughput decision, not a compute decision. |
| M5 | **Detection-lag scissors** — the dashboard's health and the system's health diverge when generation outruns audit | `FT-05`; OpenAlex; arXiv | A green dashboard is a claim about the instrument, not the system. |

M5 is the one that matters most for Conxian, because it is currently true here.
See §5.

## 5. Six connections to Conxian's code

Each of these was verified by reading the source, not inferred.

### 5.1 Gateway cannot see its own API traffic

`internal/api/src/routes.rs:697–726`:

```rust
Router::new()
    .merge(mount_all(Router::new(), ROOT_ROUTES))
    .route("/openapi.json", get(get_openapi))
    .layer(middleware::from_fn_with_state(state.clone(), latency_tracker))
    .route("/metrics", get(get_prometheus_metrics))
    .nest("/api/v1", /* 139 operations */)
    .nest("/admin/v1", admin_routes)
```

In axum, `Router::layer` applies only to routes registered **before** the call.
`latency_tracker` therefore wraps `ROOT_ROUTES` and `/openapi.json` and nothing
else. `conxian_requests_total` counts almost no real traffic.

Instantiates **M5**. Also the cheapest possible fix: move the `.layer(...)`
call to the end of the chain.

### 5.2 Gateway publishes three verification counters that nothing increments

`conxian_verification_requests_total`, `_success_total` and `_failure_total`
are rendered at `handlers.rs:321–329` from `GatewayMetrics` fields declared at
`pkg/conxian-core/src/lib.rs:106–108`.

Repo-wide, those fields are assigned in exactly one place:
`cmd/gateway/tests/api_tests.rs:3061` — `s.metrics.verification_success = 5;`.
Production code only ever reads them.

So the gateway advertises three verification counters that are permanently
zero, and there is a passing test asserting they render correctly when set.
The test validates the render path and thereby creates confidence in a
production path that does not exist.

This is **M5** in its purest form, and it is the single most important finding
in this audit.

### 5.3 Gateway already runs dual-track triage — by accident

The rate limiter (`rate_limit.rs`, fixed 60 s window, per tenant) and the audit
sink (`audit.rs`) are both invoked only from `ManagedAuth::authorize`
(`tenant.rs:377–384`), i.e. only on `managed_routes` (`/api/v1/agent/*`) and
`ONBOARDING_TENANT_ROUTES`.

Everything else — the public routes, the ~60 institutional bearer routes, and
`/admin/v1` — is neither rate limited nor audited.

Instantiates **M1**, but as an unmanaged risk rather than a designed control.
The gateway has a permanent express lane and a permanent ungoverned tail, and
no metric distinguishes them.

### 5.4 Audit loss is silent

`PostgresAuditSink` uses a bounded `tokio::sync::mpsc` (default 1024) and
`try_send`; on a full channel it drops the event and increments an
`AtomicU64` `dropped()` counter which is **never exported** to `/metrics`.

Instantiates **M5** again: the mechanism that would reveal the loss exists and
is discarded.

### 5.5 Nexus is currently the dark branch of M1

Nexus's `src/verification/trust.rs` states the correct principle: a root,
height or block hash supplied in a request is data to be proven, never the
proof itself.

Open epic **#858** documents that 17 of 39 open alerts are one repeated
CWE-345/347 defect: the verifier accepts the caller's own claim as the trust
anchor. `src/executor/evm.rs` reports a constant `verified_at_height`, and
`src/executor/stacks.rs` format-checks a caller-supplied value.

That is precisely the failure the thesis predicts under overload: nominal
verification throughput maintained while independent verification is dropped.
The remediation (`trust.rs` anchors, `NEXUS_TRUST_ANCHORS`) is the
pre-verified branch. Nexus is mid-migration between the two.

### 5.6 There is no settlement to model

`settle_protocol_fee` is unimplemented (`internal/engine/src/stacks/contract_bridge.rs`
builds an unsigned `ContractCall` only). Issue **#975** is P0 and
`state:blocked`. `/api/v1/settle` is proposal-only. The L402 credential layer
is real; the value-moving layer is not.

So "settlement throughput" is not a measurable quantity in Conxian today.
Any figure describing it would be describing something that does not exist.
The model can only ever address verification load.

## 6. What this implies for the model

The order must be: **fix measurement → measure → model.** Not the reverse.

The measurement work is worth doing whether or not the model survives, which
is what makes it a safe investment. It is also small:

| Fix | Effort | Effect |
| --- | --- | --- |
| Move `.layer(latency_tracker)` to end of chain | minutes | Request counting starts working at all |
| Export `dropped()` from the audit sink | minutes | Audit loss becomes visible |
| Add `conxian_verification_duration_seconds` histogram at the four verification boundaries | hours | Service-time distribution exists; μ becomes measurable |
| Label request counter by `MatchedPath`, not raw URI | hours | Bounded cardinality; per-route λ becomes measurable |
| Add `reject_stage` to audit events | hours | Triage share becomes computable |
| Per-route ingress counter | days | Denominators exist for M2 |

Note what is **not** in that list: queue depth and backlog age. Those require
introducing a queue, which is a design change. Verification is currently
inline and synchronous, so there is no backlog to measure — and adding a queue
to measure one changes the system being measured. That should be an explicit
architectural decision, not an instrumentation task.

## 7. Research expansion: eight work packages

| # | Question | Method | Acceptance criterion | Cost |
| --- | --- | --- | --- | --- |
| W1 | Does Garicano (2000) match the triage result out-of-sample? | Analytic comparison of hierarchical escalation model against the NVD/KEV series | If it matches, demote the novelty claim per the project's own F5 | Low |
| W2 | What is backlog **age**, not backlog count? | Add M/G/1 and a fluid queue to the engine; implement Little's law | Engine reports a waiting time that can diverge from load | Medium |
| W3 | Can the two registers be reconciled? | Per-claim status register using the project's own evidence vocabulary | No claim without a status; synthesis docs carry the same headers as METHODOLOGY | Low |
| W4 | How uncertain is every number? | Bootstrap CIs on OR, on the growth rates, on the sweep | Every published figure carries an interval | Low |
| W5 | Is the "20.2× divergence" real? | It compares NVD CVE CAGR (31.25%) to population CAGR (1.55%) — an artefact count against a person count. Either derive a common unit or drop the claim | A dimensionally coherent statement, or removal | Low |
| W6 | Are the counter-cases scope conditions or footnotes? | Promote Tokugawa, Dittmar, `FT-06` to stated boundary conditions | The claim is explicitly restricted to *unverified* arrival overload | Low |
| W7 | Do the 2027 tests hold? | Pre-register NVD and arXiv tests with fixed indicators and dates | Registrable before observation | Low |
| W8 | Is DTCC T+1 a standalone result? | Write it up alone: one system, one intervention, measured before/after, with a mechanism | Publishable without the rest of the programme | Medium |

W1 and W8 carry the most value per unit of effort. W1 determines whether the
thesis is novel; W8 is the strongest evidence the programme has.

## 8. What would make it publishable

1. **One register.** Every claim carries a status.
2. **One falsifiable claim**, stated as an inequality with measured units and
   a named rival.
3. **An out-of-sample test** against that rival (W1).
4. **Uncertainty on every number** (W4).
5. **The negative results kept and foregrounded** — `FT-01`–`FT-07` is the
   most credible material in the repository.
6. **The scope condition stated as the finding**: scale alone does not produce
   strain; containment and pre-verification structure determine the branch.

## 9. What I would not do

- Merge the engine into Gateway. It would give an uncalibrated closed-form map
  the authority of production code.
- Let any model output touch an SLA, a contract, or a customer-facing number.
  `conxian-business/docs/SLA.md` is already honest that its 99.5% is unearned;
  adding a model would make it less honest, not more.
- Present the 64-cell phase-space sweep as a result. It is a design-space
  enumeration over assumed parameters.
- Claim anything about 2033, in either direction.
- Treat `cascadeRisk` as a risk estimate anywhere.
