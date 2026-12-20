# Conxian applicability

Decision record. What Conxian takes from this work, what it does not, and the
conditions attached.

**Decision:** the Dual-Spiral engine is not adopted as an architecture or
operational-intelligence layer. Four artifacts are taken, each justified
independently of the model. Nothing here authorises a change to any Conxian
system.

**Date:** 2026-12-20. **Revisit:** when the upstream end-2029 disconfirmation
checkpoint reports, or when the instrumentation in §3 has produced twelve
months of data, whichever is first.

## 1. Why not adopt the layer

| Proposal | Blocking finding |
| --- | --- |
| Use the composite "verification conservation" inequality as a foundation | Retired upstream as `FT-01` (2026-12-17). The repo's own ledger withdrew it. |
| Use the `dtcc_t0` simulation as evidence of equilibrium | The profile is over capacity for its whole horizon (raw ratio 1.05 → 1.13). Equilibrium is manufactured by the assumed 94% pre-verification divisor. `FINDINGS` §1–2. |
| Use `cascadeRisk` to predict cascading failure | Cannot reach its own 0.68 threshold in the profile (peak 0.064), and does not read backlog. It is decoupled from the overload axis. `FINDINGS` §4. |
| Use `modularity` as a system property | A network-science parameter with no measurement procedure for software. It moves cascade risk more than any other input, which makes it the highest-risk input to import. |
| Apply the 1450–2035 historical framing | Not applicable to a payment gateway, and unfalsifiable at Conxian's operating timescale. Not used by `dtcc_t0` either. |

The honest summary: the engine is a structured sensitivity model with roughly
forty uncalibrated constants (`docs/TRACEABILITY.md` §3). That is a legitimate
research object. It is not a measurement instrument.

## 2. What is taken

### 2.1 The component vector as an instrumentation target

Upstream replaced the retired scalar with `(λ, μ, burstiness, triage share,
Δμ/N)`. These map onto observables:

| Vector term | Conxian observable | Currently instrumented? |
| --- | --- | --- |
| λ — arrival rate | requests per second, per route, per tenant | No |
| μ — verification service rate | verification latency distribution per route | No |
| burstiness | coefficient of variation of inter-arrival and service times | No |
| triage share | fraction of requests resolved before the expensive verification path | No |
| Δμ/N — proofreading depth | verification stages applied before settlement eligibility | Partially (protocol-level, not measured as capacity) |

The gateway's current `/metrics` serves bounded `TrackedMempoolTx` aggregates —
Bitcoin mempool state, explicitly scoped to persisted tracked transactions. That
is not request-path capacity telemetry. Nothing in the list above exists today.

**This is the only item with an engineering action attached**, and it is
justified without reference to Dual Spiral: you cannot manage verification
capacity you do not measure.

### 2.2 Dual-track triage as a testable prediction

Upstream's strongest empirical result (`FT-02`): under overload, systems
bifurcate rather than failing uniformly. Non-KEV CVEs 48.42% unanalyzed versus
1.92% for KEV; OR 46.0 (95% CI 26.3–80.5), 2024–2026.

The engine reproduces the shape (0% pre-verification → critical clearance 99.2%,
tail backlog 94.0%).

**Prediction to test against Gateway:** under sustained load, per-route backlog
will diverge sharply, and a global backlog or error-rate metric will not show
it. Falsifiable: if per-route backlog stays proportional as load rises, the
prediction fails and the transfer does not hold.

This is worth testing because the result is useful even if the model is wrong.

### 2.3 Proofreading stage curve as a design input, not a forecast

`Pilot 4`: error 8.21% → 1.11% → 0.020% → 0.0004% at N = 1, 2, 4, 6 stages, at
latency multipliers 1.00× → 1.65× → 2.95× → 4.25× and maximum sustainable
arrival 1.000 → 0.606 → 0.339 → 0.235.

Use: as a framing for proof-depth policy in Gateway and Nexus — additional
verification stages buy accuracy and cost throughput, and cannot be substituted
for by more compute at a single stage. Do **not** use the specific multipliers:
they derive from `ΔE = 2.5 k_BT`, an assumption with no Conxian analogue
(`docs/TRACEABILITY.md` §2.1).

### 2.4 Two methodological traps

| Trap | Finding | Consequence for Conxian |
| --- | --- | --- |
| Quota limiting redistributes rather than reduces | `FT-04`: arXiv's 2-papers/month cap produced Oct `+4.43%`, Nov `+3.84%` vs September | The rate limiter merged in `#1396` will not reduce arrivals where clients can rotate keys or split requests. Measure redistribution, not just rejection counts. |
| Denominator and censoring artefacts | `FT-05`: "improved" retraction rate was a `+90.7%` corpus surge plus 1–4 year detection lag | Any Conxian KPI with a growing denominator (backlog %, SLA %, verification coverage) must be checked for denominator shift and right-censoring before it drives a decision. |

## 3. Prerequisite before any further use

Instrument the vector in §2.1. Specifically, per route and per tenant:

- arrival rate and inter-arrival coefficient of variation;
- verification service time distribution, not just mean;
- pre-verification share (requests resolved before the expensive path);
- backlog count and backlog **age** — age is the quantity that maps to
  customer harm, and neither the engine nor Gateway currently measures it;
- backpressure and admission-rejection events;
- audit-write lag.

This work does not depend on the hypothesis. It should be specified and tracked
as gateway engineering, with no mention of Dual Spiral in the issue, so that it
survives the model if the model fails.

## 4. Governance constraints

Applies to anything derived from this repository:

1. **Advisory only.** No output may change routing, admission, backpressure
   thresholds, or settlement eligibility.
2. **Behind a flag, off by default.** Same posture as `LIQUIDITY_LEASE_ENABLED`.
3. **Fail closed.** A missing or stale forecast is treated as no forecast, never
   as a healthy one.
4. **No customer-facing claim.** No SLA statement, contract term, or marketing
   claim may rest on this model. Its own pre-registered disconfirmation date is
   end-2029.
5. **Cite the commit.** Any figure quoted internally carries the upstream commit
   and the full parameter set. Version strings drift — `FINDINGS` §8.
6. **Do not add it to a delivery milestone** until §3 has produced data.

## 5. What would change this decision

- Upstream passing its own `F-1`–`F-7` kill conditions and the end-2029
  disconfirmation triggers with out-of-sample evidence.
- The engine acquiring a queue, backlog age, and calibration against measured
  telemetry (`docs/TRACEABILITY.md` §4).
- Twelve months of §3 telemetry showing that per-route backlog does diverge as
  `FT-02` predicts in a system Conxian operates.

Until then, this repository is an audit, not a dependency.
