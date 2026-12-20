# Upstream report

Findings suitable for filing at
https://github.com/botshelomokoka/dual-spiral-hypothesis/issues, against
commit `616829c` (v1.1.0). Written to be filed as-is.

---

## Title

`runMorrisSensitivity` reports `preverifyShare` as directionally neutral because it compares only the positive delta arm

## Body

**Engine:** `engine/dual_spiral_engine.mjs` at `616829c`
**Profile:** `dtcc_t0`

### What happens

`runMorrisSensitivity` classifies direction by comparing only the *positive*
delta arm against the baseline:

```js
directionOnBacklog:
  simPlus.summary.endState.backlogSharePct > baseBacklog ? 'increases_backlog'
  : simPlus.summary.endState.backlogSharePct < baseBacklog ? 'reduces_backlog'
  : 'neutral',
```

For `preverifyShare` the base is 0.94 and the delta is 0.15, so the positive arm
clamps to the factor maximum of 0.96. At 0.96 end-of-horizon backlog is 0, which
equals the baseline, so the row reports `neutral`.

The negative arm is 0.79, where end-of-horizon backlog is non-zero. So the
parameter with the largest leverage in the model is reported as having no
directional effect, while its `backlogSwingPctPts` correctly shows 6.5.

### Reproduce

```bash
node -e "
import('./engine/dual_spiral_engine.mjs').then(m => {
  const p = m.ENGINE_PROFILES.find(x=>x.id==='dtcc_t0').params;
  const r = m.runMorrisSensitivity(p).rankings.find(x=>x.key==='preverifyShare');
  console.log(r);
});"
```

Observed:

```json
{ "key": "preverifyShare", "backlogSwingPctPts": 6.5, "cascadeSwing": 0.023, "directionOnBacklog": "neutral" }
```

### Why it matters

`preverifyShare` is the assumption carrying the `dtcc_t0` equilibrium verdict:
it supplies a 5.22× divisor to an over-capacity raw ratio. A reader consulting
the sensitivity ranking is told the most important input has no direction.

### Suggested fix

Compare both arms, or report direction as the sign of the swing:

```js
const swing = simPlus.summary.endState.backlogSharePct - simMinus.summary.endState.backlogSharePct;
directionOnBacklog: swing > 0 ? 'increases_backlog' : swing < 0 ? 'reduces_backlog' : 'neutral',
```

Also consider reporting which arm was clamped, so saturation at a factor bound
is visible rather than silent.

---

## Title

Sensitivity routine is one-at-a-time and cannot detect interaction in a fully multiplicative model

## Body

Every term in `evaluateInstantaneousState` enters as a product or ratio
(`tauN`, `parallelFactor`, `trustReliability`, `tightCoupling`, `buffers`). An
OAT ± delta cannot observe the interaction between, for example,
`preverifyShare` and `proofreadSteps`, because the effect of one depends on the
level of the other.

Suggest either:
- Morris with trajectory randomisation (elementary effects, μ* and σ), which is
  what the function name implies; or
- a variance-based decomposition (Sobol) over the six declared factors.

Both are cheap here: the model is closed-form, so an ensemble of a few thousand
evaluations is instantaneous.

---

## Title

`cascadeRisk` is unreachable in `dtcc_t0` and decoupled from `backlogSharePct`

## Body

Across `preverifyShare` 0.94 → 0.0, `cascadeRisk` moves 0.064 → 0.151 while
`backlogSharePct` moves 0 → 70.7 and `tailBacklogPct` moves 0 → 94.0. The
cascade threshold is 0.68, so `firstCascadeYear` is `null` for every run.

`cascadeRisk` is a function of `effectiveLoad`, `modularity` and `buffers`; it
does not read backlog. A system can therefore report 94% tail starvation and
"safe" cascade risk simultaneously.

This may be intentional — cascade risk is meant to capture coupling, not
volume. If so, a note in `research/ENGINE_CAPABILITIES.md` stating that the two
axes are independent and can disagree would prevent readers from treating low
cascade risk as reassurance when backlog is high.

---

## Title

Document that `dtcc_t0` begins over capacity, and that `verifiedIndex` and `backlogSharePct` are identities

## Body

Three properties of the reported output are not stated in the capability docs:

1. `dtcc_t0` sets `initialLoadRatio: 1.05`, so raw demand exceeds modelled
   capacity from 2026 and throughout the horizon. The "equilibrated" headline
   is produced by dividing that ratio by `parallelFactor` (5.22 at the scenario
   value).
2. `verifiedIndex = arrivalsIndex × (1 − backlogSharePct/100)`, and
   `backlogSharePct = 0` whenever effective load < 1. `verifiedIndex` therefore
   equals `arrivalsIndex` identically. It is not an independent throughput
   measure.
3. `backlogSharePct = (1 − 1/max(1, L)) × 100`. It is an algebraic function of
   effective load and cannot corroborate the load figure.

None of this is a computational error. It does mean that "verified tracks
arrivals exactly, backlog 0%" carries no information beyond "effective load < 1",
and the docs currently invite the stronger reading.

Suggested addition to `research/ENGINE_CAPABILITIES.md`:

> The trajectory runner evaluates a closed-form stress vector at annual
> intervals. It does not simulate a queue, an arrival process, or a service
> distribution. `verifiedIndex`, `backlogSharePct` and `criticalClearancePct`
> are algebraic functions of `effectiveLoad`; they are not independent
> measurements and cannot corroborate one another.

---

## Title

Add a coefficient provenance table

## Body

The engine contains roughly forty hard-coded constants. None are calibrated
against measured data. Several — `0.86` (pre-verification effectiveness),
`0.65` (proofreading latency slope), `0.52`/`0.16`/`0.78` (cascade scoring),
`0.55`/`0.45` (trust moderator) — have no stated basis.

For readers outside the project this is the most likely source of
misattribution: it is easy to assume these numbers come from Hopfield,
Perrow, Simon or Kingman, and none of them do.

A table in `research/` classifying each constant as derived, inspired, or
assumed would close this. A worked example of the classification, applied to
this engine, is in the Conxian audit at
`docs/TRACEABILITY.md` of `Conxian/dual-spiral-research-extension` and may be
reused freely under CC BY 4.0.

---

## Note on circulated artifacts

A `dtcc_t0` export circulating externally reports cascade risk 5.5% for 2026,
which corresponds to `modularity = 0.85`. The profile at `616829c` uses `0.84`
and produces 0.062. Both are internally consistent; they are different
artifacts. Consider stating in the export format which commit and full parameter
set produced a figure, so that quoted numbers remain reproducible.
