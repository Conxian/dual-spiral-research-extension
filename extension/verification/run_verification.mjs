#!/usr/bin/env node
/**
 * Deterministic verification of the vendored engine (`upstream/engine/dual_spiral_engine.mjs`).
 *
 * These checks do not validate the hypothesis. They establish what the engine
 * actually computes, so that reported figures can be traced to code rather than
 * to prose. Every assertion is a property of the code at the pinned upstream
 * commit recorded in `upstream/UPSTREAM_COMMIT`.
 *
 * Run: node extension/verification/run_verification.mjs [--write-expected]
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

import {
  ENGINE_PROFILES,
  evaluateInstantaneousState,
  normalizeEngineParams,
  runMorrisSensitivity,
  runTrajectorySimulation,
} from '../../upstream/engine/dual_spiral_engine.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const EXPECTED_PATH = join(HERE, 'expected.json');
const WRITE_EXPECTED = process.argv.includes('--write-expected');

const round = (v, d = 4) => Number(Number(v).toFixed(d));
const results = [];
const record = (id, description, passed, observed) => {
  results.push({ id, description, passed, observed });
};

const profile = ENGINE_PROFILES.find((p) => p.id === 'dtcc_t0');
if (!profile) throw new Error('dtcc_t0 profile not found in engine');

const params = profile.params;
const sim = runTrajectorySimulation(params);
const timeline = sim.timeline;
const first = timeline[0];
const last = timeline[timeline.length - 1];
const p = normalizeEngineParams(params);

// V1 — the scenario is defined as over capacity for the whole horizon.
record(
  'V1',
  'dtcc_t0 raw arrival/capacity ratio exceeds 1.0 at both ends of the horizon',
  first.rawRatio > 1 && last.rawRatio > 1,
  { rawRatio2026: first.rawRatio, rawRatio2041: last.rawRatio }
);

// V2 — effective load is a closed-form rescaling of the raw ratio, not a queue outcome.
const tauN = 1 + 0.65 * (p.proofreadSteps - 1);
const parallelFactor = 1 / Math.max(0.08, 1 - 0.86 * p.preverifyShare);
const trustReliability = Math.min(1, Math.max(0.35, 0.55 + 0.45 * p.trustT));
const recomputed = (first.rawRatio * tauN) / (parallelFactor * trustReliability);
record(
  'V2',
  'effectiveLoad = rawRatio * tauN / (parallelFactor * trustReliability) to 3 dp',
  round(recomputed, 3) === first.effectiveLoad,
  { effectiveLoad: first.effectiveLoad, recomputed: round(recomputed, 3), tauN, parallelFactor: round(parallelFactor, 2), trustReliability: round(trustReliability, 3) }
);

// V3 — verified throughput is copied from arrivals; there is no service process.
record(
  'V3',
  'verifiedIndex equals arrivalsIndex at every step of the horizon',
  timeline.every((r) => r.verifiedIndex === r.arrivalsIndex),
  { checked: timeline.length, distinctDeltas: [...new Set(timeline.map((r) => round(r.arrivalsIndex - r.verifiedIndex, 6)))] }
);

// V4 — backlog share is an identity in effective load.
record(
  'V4',
  'backlogSharePct = (1 - 1/max(1, effectiveLoad)) * 100 to 1 dp',
  timeline.every((r) => {
    const expected = Math.max(0, (1 - 1 / Math.max(1, r.effectiveLoad)) * 100);
    return Math.abs(expected - r.backlogSharePct) < 0.05;
  }),
  { peakBacklogPct: sim.summary.peakBacklogPct }
);

// V5 — the cascade axis cannot fire in this profile.
record(
  'V5',
  'cascadeRisk stays below the engine\'s own 0.68 cascade threshold across the horizon',
  sim.summary.peakCascadeRisk < 0.68,
  { peakCascadeRisk: sim.summary.peakCascadeRisk, threshold: 0.68, firstCascadeYear: sim.summary.firstCascadeYear }
);

// V6 — pre-verification is the dominant lever; degrading it moves regime.
const sweep = [0.94, 0.9, 0.8, 0.7, 0.6, 0.4, 0.2, 0.0].map((preverifyShare) => {
  const s = runTrajectorySimulation({ ...params, preverifyShare });
  const e = s.summary.endState;
  return {
    preverifyShare,
    effectiveLoad: e.effectiveLoad,
    backlogSharePct: e.backlogSharePct,
    criticalClearancePct: e.criticalClearancePct,
    tailBacklogPct: e.tailBacklogPct,
    cascadeRisk: e.cascadeRisk,
    effectiveErrorPct: e.effectiveErrorPct,
    regime: e.regime,
  };
});
record(
  'V6',
  'pre-verification sweep: baseline is equilibrated and 0% pre-verification starves the tail',
  sweep[0].backlogSharePct === 0 && sweep[sweep.length - 1].tailBacklogPct >= 90,
  sweep
);

// V7 — dual-track triage holds the critical lane while the tail starves.
const starved = sweep[sweep.length - 1];
record(
  'V7',
  'with triage enabled the critical lane clears >99% while the tail backlog exceeds 90%',
  starved.criticalClearancePct > 99 && starved.tailBacklogPct > 90,
  { criticalClearancePct: starved.criticalClearancePct, tailBacklogPct: starved.tailBacklogPct }
);

// V8 — sensitivity reporting compares only the positive arm against the baseline.
const morris = runMorrisSensitivity(params);
const pvRow = morris.rankings.find((r) => r.key === 'preverifyShare');
const plusVal = Math.min(0.96, Math.max(0.0, p.preverifyShare + 0.15));
const minusVal = Math.min(0.96, Math.max(0.0, p.preverifyShare - 0.15));
const plusSim = runTrajectorySimulation({ ...params, preverifyShare: plusVal, horizonYears: Math.min(10, params.horizonYears) });
const minusSim = runTrajectorySimulation({ ...params, preverifyShare: minusVal, horizonYears: Math.min(10, params.horizonYears) });
record(
  'V8',
  'Morris row reports "neutral" for preverifyShare even though its negative arm moves backlog',
  pvRow.directionOnBacklog === 'neutral' &&
    minusSim.summary.endState.backlogSharePct > plusSim.summary.endState.backlogSharePct,
  {
    reportedDirection: pvRow.directionOnBacklog,
    reportedSwingPctPts: pvRow.backlogSwingPctPts,
    plusArm: { preverifyShare: plusVal, backlogPct: plusSim.summary.endState.backlogSharePct },
    minusArm: { preverifyShare: minusVal, backlogPct: minusSim.summary.endState.backlogSharePct },
  }
);

// V9 — cascade and backlog axes are decoupled: modularity moves one, not the other.
const modRow = morris.rankings.find((r) => r.key === 'modularity');
record(
  'V9',
  'modularity moves cascade risk while leaving backlog unchanged',
  modRow.backlogSwingPctPts === 0 && modRow.cascadeSwing > 0.1,
  { backlogSwingPctPts: modRow.backlogSwingPctPts, cascadeSwing: modRow.cascadeSwing }
);

const passed = results.filter((r) => r.passed).length;
const payload = {
  upstreamCommit: readFileSync(join(HERE, '../../upstream/UPSTREAM_COMMIT'), 'utf8').trim(),
  profile: 'dtcc_t0',
  generatedAt: new Date().toISOString().slice(0, 10),
  summary: { total: results.length, passed, failed: results.length - passed },
  results,
};

if (WRITE_EXPECTED) {
  writeFileSync(EXPECTED_PATH, `${JSON.stringify(payload, null, 2)}\n`);
  console.log(`wrote ${EXPECTED_PATH}`);
}

console.log(JSON.stringify(payload, null, 2));
if (passed !== results.length) {
  console.error(`\n${results.length - passed} verification check(s) failed`);
  process.exit(1);
}
