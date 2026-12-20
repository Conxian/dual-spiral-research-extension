# Traceability: engine terms to source literature

Purpose: for every quantity the engine reports, state (a) the concept it
represents, (b) where that concept comes from, and (c) whether the number
attached to it is taken from that source or chosen here.

This matters more than any other document in the repository. A reviewer who
asks "where does 0.86 come from?" must be able to find the answer, and the
answer must not imply a published derivation that does not exist.

Line references are to `upstream/engine/dual_spiral_engine.mjs` at the commit
in `upstream/UPSTREAM_COMMIT`.

## 1. Provenance classes

| Class | Meaning |
| --- | --- |
| **Derived** | The functional form follows the cited work. Using a different form would misrepresent it. |
| **Inspired** | The cited work motivates the variable; the functional form is chosen here. |
| **Assumed** | No external source. A modelling choice, stated as such. |
| **Calibrated** | Fitted to measured data. **No term in this engine is in this class.** |

## 2. Term-by-term

### 2.1 Proofreading depth — `tauN`, `hopfieldFloorPct`

| Item | Value | Class | Basis |
| --- | --- | --- | --- |
| `tauN = 1 + 0.65 (N − 1)` | latency multiplier per stage | **Inspired** | R1, R2 establish that multi-stage proofreading costs time roughly linearly in stage count. The slope 0.65 is assumed. |
| `hopfieldFloorPct = e^(−ΔE) · e^(−0.65 Δμ (N−1)) · 100` | minimum error floor | **Inspired** | R1's geometric error suppression with stage count is the mechanism. R1's own treatment is a kinetic scheme, not this closed form; the exponential-in-Δμ factor is a simplification. |
| `ΔE = 2.5 k_BT` | intrinsic discrimination gap | **Assumed** | Stated as a baseline in `upstream/models/stage3_pilot_spec.md`; not measured for any Conxian system. |

Consequence: the familiar "8.21% at N=1" figure is `e^(−2.5)` — a direct
consequence of the assumed ΔE, not an empirical finding.

### 2.2 Pre-verification — `parallelFactor`

| Item | Value | Class | Basis |
| --- | --- | --- | --- |
| `parallelFactor = 1 / max(0.08, 1 − 0.86 · preverifyShare)` | divides residual verification load | **Assumed** | The *idea* is supported empirically by `FT-06` (DTCC T+1: pre-deadline affirmation decoupled latency from deadline shortening) and by the dual-track triage result. The 0.86 effectiveness coefficient and the 0.08 floor are chosen here. |

This single term carries the largest leverage in the model. At the scenario
value 0.94 it contributes a 5.22× divisor. See
`extension/FINDINGS_2026-12-20.md` §3.

### 2.3 Institutional calibration — `trustReliability`

| Item | Value | Class | Basis |
| --- | --- | --- | --- |
| `trustReliability = clamp(0.55 + 0.45 · trustT, 0.35, 1.0)` | usable-throughput moderator | **Assumed** | No cited source. `trustT` has no measurement procedure defined anywhere in the repository. |

### 2.4 Cascade risk — `cascadeRisk`

| Item | Value | Class | Basis |
| --- | --- | --- | --- |
| `0.10 + 0.52 · tightCoupling · clamp(L/1.8) + buffers · tightCoupling · 0.78 − 0.16 · modularity` | composite risk score | **Inspired** | R7 supplies tight coupling and buffer-amplification; R8 supplies modularity as mitigation. Neither proposes a score, a 0.68 threshold, or any of these coefficients. |
| `tightCoupling = 1 − modularity` | coupling proxy | **Assumed** | Asserts exact complementarity between modularity and coupling. Defensible as a convention, not as a result. |

Note the structural consequence: `cascadeRisk` does not read backlog or queue
state. It is a function of load, modularity and buffers only. This is why it
can remain low while backlog is extreme — see `FINDINGS` §4.

### 2.5 Delay — `kingmanIndex`

| Item | Value | Class | Basis |
| --- | --- | --- | --- |
| `(burstiness/2) · (ρ/(1−ρ)) · (1 + 0.35 · tightCoupling)` | queueing delay index | **Inspired** | R3 gives the heavy-traffic form ρ/(1−ρ) scaled by variability; R5/R6 give the VUT form. `burstiness/2` stands in for (C_a² + C_s²)/2 without defining either coefficient of variation. The 0.35 coupling multiplier is assumed. |

`kingmanIndex` is computed and reported but does not feed `backlogSharePct`.
Its relationship to the reported backlog is therefore illustrative, not causal.

### 2.6 Backlog — `backlogSharePct`

| Item | Value | Class | Basis |
| --- | --- | --- | --- |
| `clamp((1 − 1/max(1, L)) · 100, 0, 95)` | backlog share | **Assumed** | A deterministic fluid clearance fraction. It is not a queue: there is no arrival process, service distribution, or simulated job. R4 (Little's law) is the relevant referent for measuring backlog *age*, and is not implemented. |

Consequence: `backlogSharePct` is an algebraic function of effective load. It
cannot diverge from the load figure, so it cannot corroborate it.

### 2.7 Dual-track triage — `criticalClearancePct`, `tailBacklogPct`

| Item | Value | Class | Basis |
| --- | --- | --- | --- |
| `criticalCoverage = clamp((1/(criticalShare·L)) · 0.985, 0.15, 0.992)` | express-lane clearance | **Inspired** | The bifurcation is the engine's best-supported empirical claim (`FT-02`: OR 46.0, 95% CI 26.3–80.5, NVD/KEV 2024–2026). The 0.985 and 0.992 bounds are assumed. |
| `tailBacklogPct` from remaining capacity | tail starvation | **Inspired** | Same basis. The conservation bookkeeping (remaining capacity over tail demand) is assumed. |

### 2.8 Adaptation lag — `rTime`

| Item | Value | Class | Basis |
| --- | --- | --- | --- |
| `tauProp = clamp(2.0/max(0.25, 1 + arrivalGrowth/15), 0.25, 2.5)` | propagation timescale | **Assumed** | No cited source. |
| `tauAdapt = clamp((auditLag + 0.35·tauN)(1 − 0.55·preverify)(1 + 0.35·tightCoupling), 0.1, 8.0)` | adaptation timescale | **Assumed** | Structure is intuitive; every constant is chosen. |
| `rTime = tauAdapt / tauProp` | Candidate A ratio | **Assumed** | This is the hypothesis's own construct, not an imported result. |

### 2.9 Maintenance energy — `phiE`

| Item | Value | Class | Basis |
| --- | --- | --- | --- |
| `maintenanceEnergyShare + 0.18·buffers·tightCoupling + 0.04(N−1)(Δμ/2) + 0.08·overload` | dissipation share | **Inspired** | Thermodynamic maintenance-cost framing (R1's irreversibility argument; energy literature D7). Every coefficient assumed. |

### 2.10 Effective error — `effectiveErrorPct`

| Item | Value | Class | Basis |
| --- | --- | --- | --- |
| `hopfieldFloor · (1 + 1.45·overload + 1.2·cascade + 0.8(1−trustT)) + (N=1 ? 2.5·overload : 0)` | error inflation under strain | **Assumed** | Multipliers chosen here; no source. The N=1 penalty term encodes `FT-01`'s finding that single-stage proofreading cannot buy accuracy with energy. |

## 3. Summary of numeric constants

The engine contains roughly forty hard-coded constants. Of these:

- **0** are calibrated against measured data from any Conxian system.
- **1** is a scenario assumption with a stated rationale (ΔE = 2.5 k_BT).
- **2** are decision thresholds with a stated rationale (cascade 0.68; error
  1.0%).
- The remainder are unstated modelling choices.

This is not a defect. It is what a structured sensitivity model looks like
before calibration. It is a defect only if the output is presented as a
measurement — which is why `docs/CONXIAN_APPLICABILITY.md` restricts use to
advisory, non-operational purposes.

## 4. Known structural gaps

1. **No queue.** Backlog is algebraic, not simulated. Adding a discrete-event
   or fluid-queue layer with a service-time distribution is the single change
   that would let the model address cascades.
2. **No backlog age.** R4 gives the identity needed to convert backlog count
   to waiting time. Neither is implemented.
3. **No uncertainty.** Every reported figure is a point estimate. There are no
   intervals, no ensembles, and the sensitivity routine is one-at-a-time.
4. **No calibration hook.** No parameter is expressed as a function of an
   observable that could be measured in production. This is the change
   required before any Conxian use.
5. **Cascade axis is unreachable** in the `dtcc_t0` profile (peak 0.064
   against a 0.68 threshold) and decoupled from the backlog axis.

## 5. Change control

Any change to a coefficient in §2 must be recorded in `CHANGES.md` with the
reason, and `extension/verification/run_verification.mjs` re-run and its
`expected.json` regenerated. Do not adjust a constant to make a scenario
produce a preferred regime; that is the retrospective fitting the upstream
charter prohibits (`upstream/research/PROGRAM_SPEC.md`, out of scope).
