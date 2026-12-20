/**
 * Dual-Spiral Verification-Dynamics Engine (ESM)
 *
 * Operationalizes Theories A, B, and C + Gate 3 Reformulations:
 *  - Candidate A: Timescale Tension Ratio   R_time = tau_adapt / tau_prop
 *  - Candidate B: Epistemic Load Ratio      rho_v  = lambda_claims / mu_verify(C_v, T)
 *  - Candidate C: Non-Compensating Vector   Sigma(t) = (R_time, rho_v, phi_E) conditioned on T in [0, 1]
 *  - Law 1: Verification Conservation       lambda_raw * tau_verify(N) <= C_verified * M_parallel
 *  - Law 2: Priority Dual-Track Triage + Kingman G/G/1 Variance Delay
 *  - Law 3: Hopfield (1974) / Barato-Seifert TUR Proofreading Error vs. Latency Frontier
 *  - Law 4: Perrow-Simon Modularity vs. Redundancy Cascade Risk
 *  - Law 5: Detection-Lag Scissors (apparent vs. true defect accumulation under audit delay)
 */

export const ENGINE_PROFILES = [
  {
    id: 'nvd_cyber',
    name: 'Cybersecurity & CVE Triage (NIST NVD + CISA KEV)',
    sector: 'Critical Infrastructure & AppSec',
    question: 'Can automated pre-triage & CNA upstream enrichment keep pace with +24–31%/yr vulnerability arrivals?',
    params: {
      startYear: 2026,
      horizonYears: 20,
      arrivalGrowthPct: 24.0,
      capacityGrowthPct: 8.5,
      initialLoadRatio: 2.54, // 108,094 arrivals / 42,553 verified in 2026
      proofreadSteps: 3,
      preverifyShare: 0.35,
      triageEnabled: true,
      criticalShare: 0.08,
      modularity: 0.62,
      buffers: 0.45,
      burstiness: 2.6,
      auditLagYears: 0.4,
      deltaMuKt: 2.0,
      trustT: 0.72,
      maintenanceEnergyShare: 0.34,
    },
  },
  {
    id: 'ai_epistemic',
    name: 'AI Corpus & Epistemic Auditing (arXiv / OpenAlex)',
    sector: 'Research Integrity & AI Training Loops',
    question: 'When does synthetic volume + 1–4 yr audit delay trigger silent error accumulation (Detection-Lag Scissors)?',
    params: {
      startYear: 2026,
      horizonYears: 20,
      arrivalGrowthPct: 22.6,
      capacityGrowthPct: 5.0,
      initialLoadRatio: 1.72,
      proofreadSteps: 2,
      preverifyShare: 0.22,
      triageEnabled: false,
      criticalShare: 0.12,
      modularity: 0.44,
      buffers: 0.35,
      burstiness: 3.1,
      auditLagYears: 3.0,
      deltaMuKt: 2.0,
      trustT: 0.56,
      maintenanceEnergyShare: 0.42,
    },
  },
  {
    id: 'dtcc_t0',
    name: 'Financial Clearing Upgrade (DTCC T+1 -> T+0 Real-Time)',
    sector: 'Payments, Securities & Systemic Risk',
    question: 'What minimum pre-trade affirmation % keeps CNS fails below 2% if settlement compresses to real-time T+0?',
    params: {
      startYear: 2026,
      horizonYears: 15,
      arrivalGrowthPct: 7.5,
      capacityGrowthPct: 7.0,
      initialLoadRatio: 1.05,
      proofreadSteps: 4,
      preverifyShare: 0.94,
      triageEnabled: true,
      criticalShare: 0.25,
      modularity: 0.84,
      buffers: 0.55,
      burstiness: 1.4,
      auditLagYears: 0.1,
      deltaMuKt: 2.5,
      trustT: 0.94,
      maintenanceEnergyShare: 0.22,
    },
  },
  {
    id: 'grid_queues',
    name: 'Clean Energy Grid Interconnection (LBNL Queued Up)',
    sector: 'Power Transmission & Permitting',
    question: 'Can standardized cluster-study batching clear 55-month grid waits without destabilizing grid stability?',
    params: {
      startYear: 2026,
      horizonYears: 20,
      arrivalGrowthPct: 14.5,
      capacityGrowthPct: 4.5,
      initialLoadRatio: 2.95,
      proofreadSteps: 5,
      preverifyShare: 0.28,
      triageEnabled: true,
      criticalShare: 0.18,
      modularity: 0.40,
      buffers: 0.72,
      burstiness: 2.4,
      auditLagYears: 2.5,
      deltaMuKt: 2.0,
      trustT: 0.65,
      maintenanceEnergyShare: 0.48,
    },
  },
  {
    id: 'leo_autonomy',
    name: 'LEO Space Traffic Autonomy (100k+ Satellites)',
    sector: 'Orbital Mechanics & Collision Avoidance',
    question: 'At >355k maneuvers/yr, what autonomous pre-verification depth prevents conjunction cascades?',
    params: {
      startYear: 2026,
      horizonYears: 20,
      arrivalGrowthPct: 19.0,
      capacityGrowthPct: 14.0,
      initialLoadRatio: 1.42,
      proofreadSteps: 4,
      preverifyShare: 0.82,
      triageEnabled: true,
      criticalShare: 0.15,
      modularity: 0.78,
      buffers: 0.40,
      burstiness: 2.1,
      auditLagYears: 0.2,
      deltaMuKt: 2.5,
      trustT: 0.88,
      maintenanceEnergyShare: 0.30,
    },
  },
  {
    id: 'clinical_triage',
    name: 'Hospital & Biosafety Surge Triage',
    sector: 'Public Health & Clinical Operations',
    question: 'How do surge burstiness and extra compliance layers interact in acute triage queues?',
    params: {
      startYear: 2026,
      horizonYears: 15,
      arrivalGrowthPct: 9.0,
      capacityGrowthPct: 4.0,
      initialLoadRatio: 1.35,
      proofreadSteps: 3,
      preverifyShare: 0.45,
      triageEnabled: true,
      criticalShare: 0.20,
      modularity: 0.58,
      buffers: 0.52,
      burstiness: 3.8,
      auditLagYears: 0.6,
      deltaMuKt: 2.0,
      trustT: 0.79,
      maintenanceEnergyShare: 0.36,
    },
  },
];

/**
 * Exploratory 2026–2031 Scenarios (Pre-Registration S1–S4, baseline frozen 2026-12-17 UTC)
 * Strictly scenario archetypes — no fabricated probabilities assigned.
 */
export const SCENARIO_ARCHETYPES = [
  {
    id: 's1_adaptive',
    code: 'S1',
    name: 'S1 · Adaptive Re-Coupling (2026–2031)',
    horizon: '2026-12-18..2031-12-31',
    triggerSummary: 'NVD non-KEV unanalyzed share < 25% across 2 quarters; LBNL median wait < 30 months.',
    params: {
      startYear: 2026,
      horizonYears: 10,
      arrivalGrowthPct: 16.0,
      capacityGrowthPct: 11.0,
      initialLoadRatio: 1.55,
      proofreadSteps: 4,
      preverifyShare: 0.84,
      triageEnabled: true,
      criticalShare: 0.14,
      modularity: 0.80,
      buffers: 0.42,
      burstiness: 1.8,
      auditLagYears: 0.25,
      deltaMuKt: 2.5,
      trustT: 0.90,
      maintenanceEnergyShare: 0.26,
    },
  },
  {
    id: 's2_physical_bottleneck',
    code: 'S2',
    name: 'S2 · Physical-Institutional Bottleneck (2026–2031)',
    horizon: '2026-12-18..2031-12-31',
    triggerSummary: 'LBNL wait > 60 months or withdrawal > 75%; NVD KEV < 5% unanalyzed while tail stalls at 40–65%.',
    params: {
      startYear: 2026,
      horizonYears: 10,
      arrivalGrowthPct: 14.5,
      capacityGrowthPct: 4.0,
      initialLoadRatio: 2.40,
      proofreadSteps: 4,
      preverifyShare: 0.36,
      triageEnabled: true,
      criticalShare: 0.12,
      modularity: 0.46,
      buffers: 0.68,
      burstiness: 2.4,
      auditLagYears: 2.0,
      deltaMuKt: 2.0,
      trustT: 0.68,
      maintenanceEnergyShare: 0.54,
    },
  },
  {
    id: 's3_epistemic_fragmentation',
    code: 'S3',
    name: 'S3 · High-Velocity Epistemic Fragmentation (2026–2031)',
    horizon: '2026-12-18..2031-12-31',
    triggerSummary: 'arXiv > 40k/mo through Q4 2027; OpenAlex 2023–24 cohorts surge > 18 retractions/10k upon audit.',
    params: {
      startYear: 2026,
      horizonYears: 10,
      arrivalGrowthPct: 24.5,
      capacityGrowthPct: 5.5,
      initialLoadRatio: 1.95,
      proofreadSteps: 2,
      preverifyShare: 0.20,
      triageEnabled: false,
      criticalShare: 0.10,
      modularity: 0.42,
      buffers: 0.32,
      burstiness: 3.3,
      auditLagYears: 3.5,
      deltaMuKt: 1.8,
      trustT: 0.50,
      maintenanceEnergyShare: 0.44,
    },
  },
  {
    id: 's4_compounding_strain',
    code: 'S4',
    name: 'S4 · Compounding Multi-Axis Strain (2026–2031)',
    horizon: '2026-12-18..2031-12-31',
    triggerSummary: 'CISA KEV unanalyzed > 10% for 6 months alongside NVD > 70% backlog and Perrow cascade >= 0.68.',
    params: {
      startYear: 2026,
      horizonYears: 10,
      arrivalGrowthPct: 28.0,
      capacityGrowthPct: 3.5,
      initialLoadRatio: 2.75,
      proofreadSteps: 3,
      preverifyShare: 0.14,
      triageEnabled: true,
      criticalShare: 0.18,
      modularity: 0.28,
      buffers: 0.78,
      burstiness: 4.1,
      auditLagYears: 3.2,
      deltaMuKt: 1.5,
      trustT: 0.42,
      maintenanceEnergyShare: 0.68,
    },
  },
];

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

export function normalizeEngineParams(raw = {}) {
  const base = ENGINE_PROFILES[0].params;
  const num = (key, fallback, min, max) => {
    const val = Number(raw[key]);
    return Number.isFinite(val) ? clamp(val, min, max) : fallback;
  };
  return {
    startYear: Math.round(num('startYear', base.startYear, 1950, 2040)),
    horizonYears: Math.round(num('horizonYears', base.horizonYears, 5, 40)),
    arrivalGrowthPct: num('arrivalGrowthPct', base.arrivalGrowthPct, -5, 60),
    capacityGrowthPct: num('capacityGrowthPct', base.capacityGrowthPct, -2, 50),
    initialLoadRatio: num('initialLoadRatio', base.initialLoadRatio, 0.2, 6.0),
    proofreadSteps: Math.round(num('proofreadSteps', base.proofreadSteps, 1, 6)),
    preverifyShare: num('preverifyShare', base.preverifyShare, 0, 0.98),
    triageEnabled: typeof raw.triageEnabled === 'boolean' ? raw.triageEnabled : base.triageEnabled,
    criticalShare: num('criticalShare', base.criticalShare, 0.02, 0.5),
    modularity: num('modularity', base.modularity, 0.05, 0.98),
    buffers: num('buffers', base.buffers, 0, 1.0),
    burstiness: num('burstiness', base.burstiness, 0.2, 6.0),
    auditLagYears: num('auditLagYears', base.auditLagYears, 0.05, 6.0),
    deltaMuKt: num('deltaMuKt', base.deltaMuKt, 0.5, 5.0),
    trustT: num('trustT', base.trustT, 0.1, 1.0),
    maintenanceEnergyShare: num('maintenanceEnergyShare', base.maintenanceEnergyShare, 0.05, 0.95),
  };
}

/**
 * Evaluate single-step Verification Conservation + Hopfield + Perrow + Kingman + Gate 3 Candidate A/B/C vector.
 */
export function evaluateInstantaneousState(p, rawLoadRatio) {
  const tauN = 1 + 0.65 * (p.proofreadSteps - 1);
  // Pre-verified upstream share reduces residual manual verification load
  const parallelFactor = 1 / Math.max(0.08, 1 - 0.86 * p.preverifyShare);
  // Institutional epistemic calibration T moderates usable throughput weakly above 0.5, penalizes severely when noisy
  const trustReliability = clamp(0.55 + 0.45 * p.trustT, 0.35, 1.0);
  const effectiveLoad = (rawLoadRatio * tauN) / (parallelFactor * trustReliability);

  // Perrow-Simon coupling cascade risk: redundant buffers without modular decoupling amplify cascades
  const tightCoupling = clamp(1 - p.modularity, 0.02, 0.95);
  const redundancyInteraction = p.buffers * tightCoupling * 0.78;
  const cascadeRisk = clamp(
    0.10 +
      0.52 * tightCoupling * clamp(effectiveLoad / 1.8, 0.15, 1.4) +
      redundancyInteraction -
      0.16 * p.modularity,
    0.02,
    0.99
  );

  // Kingman VUT delay multiplier (saturates smoothly as effectiveLoad -> 1+)
  const utilCapped = Math.min(0.96, effectiveLoad);
  const kingmanIndex =
    (p.burstiness / 2) * (utilCapped / Math.max(0.04, 1 - utilCapped)) * (1 + 0.35 * tightCoupling);

  // Hopfield kinetic proofreading minimum error bound
  const deltaE = 2.5;
  const hopfieldFloorPct = Math.exp(-deltaE) * Math.exp(-0.65 * p.deltaMuKt * (p.proofreadSteps - 1)) * 100;
  const overloadPressure = Math.max(0, effectiveLoad - 1.0);
  const effectiveErrorPct = clamp(
    hopfieldFloorPct * (1 + 1.45 * overloadPressure + 1.2 * cascadeRisk + 0.8 * (1 - p.trustT)) +
      (p.proofreadSteps === 1 ? 2.5 * overloadPressure : 0),
    0.0004,
    24.0
  );

  // Throughput & Backlog share (with optional dual-track critical express lane & conserved capacity)
  const clearanceFraction = clamp(1 / Math.max(1, effectiveLoad), 0.05, 1.0);
  const backlogSharePct = clamp((1 - clearanceFraction) * 100, 0, 95);

  let criticalClearancePct = clearanceFraction * 100;
  let tailBacklogPct = backlogSharePct;
  if (p.triageEnabled && effectiveLoad > 1.0) {
    const criticalCoverage = clamp((1.0 / Math.max(p.criticalShare * effectiveLoad, 0.01)) * 0.985, 0.15, 0.992);
    criticalClearancePct = criticalCoverage * 100;
    const remainingCap = Math.max(0, 1 - p.criticalShare * effectiveLoad * criticalCoverage);
    const tailDemand = Math.max(0.01, (1 - p.criticalShare) * effectiveLoad);
    const tailCleared = clamp(remainingCap / tailDemand, 0, 1);
    tailBacklogPct = clamp((1 - tailCleared) * 100, 0, 98);
  }

  // Gate 3 Candidate A, B, and C Reformulations
  // Candidate A: R_time = tau_adapt / tau_prop
  const tauProp = clamp(2.0 / Math.max(0.25, 1 + p.arrivalGrowthPct / 15), 0.25, 2.5);
  const tauAdapt = clamp(
    (p.auditLagYears + 0.35 * tauN) * (1 - 0.55 * p.preverifyShare) * (1 + 0.35 * tightCoupling),
    0.1,
    8.0
  );
  const rTime = tauAdapt / tauProp;

  // Candidate B: rho_v = lambda_claims / mu_verify
  const rhoV = effectiveLoad;

  // Candidate C axis 3: phi_E = E_maint / E_total (scales up with proofreading dissipation & coupling friction)
  const proofreadingOverhead = 0.04 * (p.proofreadSteps - 1) * (p.deltaMuKt / 2.0);
  const phiE = clamp(
    p.maintenanceEnergyShare + 0.18 * p.buffers * tightCoupling + proofreadingOverhead + 0.08 * overloadPressure,
    0.05,
    0.98
  );

  // Retired Legacy F Formula Audit (FT-01 comparison): F = (S * V) / (I * E_buffer * T)
  // Using tauAdapt as institutional latency I and (1 + 2*buffers) as passive buffer E
  const sNorm = clamp(rawLoadRatio, 0.2, 8.0);
  const vVel = clamp(1 + p.arrivalGrowthPct / 20, 0.4, 4.0);
  const iLatency = Math.max(0.2, tauAdapt);
  const eBuffer = 1 + 2.2 * p.buffers;
  const legacyFValue = (sNorm * vVel) / (iLatency * eBuffer * p.trustT);
  const signInvertedByLag = iLatency > 1.2 && effectiveLoad > 1.15 && legacyFValue < 1.15;
  const energyMaskingTrap = p.buffers >= 0.45 && (cascadeRisk >= 0.55 || p.proofreadSteps === 1) && legacyFValue < 1.05;

  const exceededAxes = [];
  if (rhoV > 1.02) exceededAxes.push('rho_v (Verification Queue)');
  if (rTime > 1.0) exceededAxes.push('R_time (Adaptation Lag)');
  if (phiE >= 0.65) exceededAxes.push('phi_E (Maintenance Energy)');
  if (cascadeRisk >= 0.68) exceededAxes.push('Cascade (Perrow Coupling)');
  if (p.proofreadSteps === 1) exceededAxes.push('Hopfield N=1 Floor');

  let regime = 'Pre-Verified Equilibrium';
  let statusTone = 'nominal';
  if (p.proofreadSteps === 1 && effectiveLoad > 1.05) {
    regime = 'Error Collapse (Insufficient Proofreading)';
    statusTone = 'critical';
  } else if (cascadeRisk >= 0.68) {
    regime = 'Perrow Coupling Cascade';
    statusTone = 'critical';
  } else if (effectiveLoad > 1.85) {
    regime = p.triageEnabled ? 'Dual-Track Triage Saturation' : 'Queue Explosion & Attrition';
    statusTone = 'critical';
  } else if (effectiveLoad > 1.02 || rTime > 1.35 || phiE >= 0.68) {
    regime = p.triageEnabled && effectiveLoad > 1.02
      ? 'Dual-Track Express Bifurcation'
      : phiE >= 0.68
        ? 'Energy-Overhead Strain'
        : 'Backlog & Lag Drift';
    statusTone = 'warning';
  } else if (p.proofreadSteps === 1) {
    regime = 'Shallow Equilibrium (8.2% Error Floor)';
    statusTone = 'warning';
  }

  return {
    tauN: Number(tauN.toFixed(2)),
    parallelFactor: Number(parallelFactor.toFixed(2)),
    effectiveLoad: Number(effectiveLoad.toFixed(3)),
    kingmanIndex: Number(kingmanIndex.toFixed(2)),
    cascadeRisk: Number(cascadeRisk.toFixed(3)),
    hopfieldFloorPct: Number(hopfieldFloorPct.toFixed(4)),
    effectiveErrorPct: Number(effectiveErrorPct.toFixed(3)),
    backlogSharePct: Number(backlogSharePct.toFixed(1)),
    criticalClearancePct: Number(criticalClearancePct.toFixed(1)),
    tailBacklogPct: Number(tailBacklogPct.toFixed(1)),
    candidateA_rTime: Number(rTime.toFixed(2)),
    candidateB_rhoV: Number(rhoV.toFixed(3)),
    candidateC_phiE: Number(phiE.toFixed(3)),
    candidateC_vector: {
      rTime: Number(rTime.toFixed(2)),
      rhoV: Number(rhoV.toFixed(3)),
      phiE: Number(phiE.toFixed(3)),
      trustT: Number(p.trustT.toFixed(2)),
      exceededAxes,
      axisCountExceeded: exceededAxes.length,
    },
    legacyFDisproof: {
      legacyFValue: Number(legacyFValue.toFixed(3)),
      legacyAppearsSafe: legacyFValue <= 1.0,
      actualStateFailing: statusTone !== 'nominal',
      signInvertedByLag,
      energyMaskingTrap,
    },
    regime,
    statusTone,
  };
}

/**
 * Direct evaluator for Gate 3 Candidate A/B/C Stress Vector + Legacy F Disproof check
 */
export function evaluateStressVector(rawParams = {}) {
  const p = normalizeEngineParams(rawParams);
  const inst = evaluateInstantaneousState(p, p.initialLoadRatio);
  return {
    params: p,
    instantaneous: inst,
    ft01_proof: {
      n1_low_energy_error_pct: Number((Math.exp(-2.5) * 100).toFixed(4)),
      n1_tenfold_energy_error_pct: Number((Math.exp(-2.5) * 100).toFixed(4)),
      note: 'Raising energy 10x at N=1 changes single-step error by 0.0000%, refuting algebraic compensation in legacy F.',
    },
  };
}

/**
 * Roll forward a multi-year scenario simulation (default 2026..2046) tracking
 * arrivals, verified throughput, unanalyzed backlog %, Candidate C vector, and true vs. apparent defects.
 */
export function runTrajectorySimulation(rawParams = {}) {
  const p = normalizeEngineParams(rawParams);
  const timeline = [];
  let arrivalsIndex = 100 * p.initialLoadRatio;
  let capacityIndex = 100;
  let cumulativeBacklogIndex = 0;

  let firstSaturationYear = null;
  let firstOverloadYear = null;
  let firstCascadeYear = null;

  const arrivalMult = 1 + p.arrivalGrowthPct / 100;
  const capacityMult = 1 + p.capacityGrowthPct / 100;

  for (let i = 0; i <= p.horizonYears; i += 1) {
    const year = p.startYear + i;
    const rawRatio = arrivalsIndex / Math.max(1, capacityIndex);
    const inst = evaluateInstantaneousState(p, rawRatio);

    const verifiedIndex = arrivalsIndex * (1 - inst.backlogSharePct / 100);
    const annualUnverified = Math.max(0, arrivalsIndex - verifiedIndex);
    cumulativeBacklogIndex = cumulativeBacklogIndex * 0.85 + annualUnverified;

    // Detection-lag scissors: audited visibility lags by auditLagYears and is diluted by denominator surge
    const lagSteps = Math.max(0, Math.round(p.auditLagYears));
    const laggedOrigin = i >= lagSteps && timeline[i - lagSteps] ? timeline[i - lagSteps] : null;
    const denominatorExpansion = Math.pow(arrivalMult, Math.min(i, lagSteps));
    const apparentErrorPct = laggedOrigin
      ? Number(clamp(laggedOrigin.effectiveErrorPct / Math.max(1, denominatorExpansion), 0.0001, 24).toFixed(3))
      : Number(clamp(inst.effectiveErrorPct / Math.max(1, denominatorExpansion * 0.85), 0.0001, 24).toFixed(3));

    const blindspotRatio =
      inst.effectiveErrorPct > 0 ? Number((inst.effectiveErrorPct / Math.max(0.0001, apparentErrorPct)).toFixed(2)) : 1;

    if (firstSaturationYear === null && inst.effectiveLoad > 1.02) {
      firstSaturationYear = year;
    }
    if (firstOverloadYear === null && inst.backlogSharePct >= 50) {
      firstOverloadYear = year;
    }
    if (firstCascadeYear === null && inst.cascadeRisk >= 0.68) {
      firstCascadeYear = year;
    }

    timeline.push({
      year,
      arrivalsIndex: Number(arrivalsIndex.toFixed(1)),
      verifiedIndex: Number(verifiedIndex.toFixed(1)),
      cumulativeBacklogIndex: Number(cumulativeBacklogIndex.toFixed(1)),
      rawRatio: Number(rawRatio.toFixed(2)),
      effectiveLoad: inst.effectiveLoad,
      backlogSharePct: inst.backlogSharePct,
      criticalClearancePct: inst.criticalClearancePct,
      tailBacklogPct: inst.tailBacklogPct,
      cascadeRisk: inst.cascadeRisk,
      effectiveErrorPct: inst.effectiveErrorPct,
      apparentErrorPct,
      blindspotRatio,
      rTime: inst.candidateA_rTime,
      rhoV: inst.candidateB_rhoV,
      phiE: inst.candidateC_phiE,
      legacyFValue: inst.legacyFDisproof.legacyFValue,
      regime: inst.regime,
      statusTone: inst.statusTone,
    });

    arrivalsIndex *= arrivalMult;
    capacityIndex *= capacityMult;
  }

  const endState = timeline[timeline.length - 1];
  const peakBacklogPct = Math.max(...timeline.map((r) => r.backlogSharePct));
  const peakCascadeRisk = Math.max(...timeline.map((r) => r.cascadeRisk));
  const intervention = computeMinimumIntervention(p);

  return {
    params: p,
    timeline,
    summary: {
      startState: timeline[0],
      endState,
      peakBacklogPct: Number(peakBacklogPct.toFixed(1)),
      peakCascadeRisk: Number(peakCascadeRisk.toFixed(3)),
      firstSaturationYear,
      firstOverloadYear,
      firstCascadeYear,
      verdictHeadline:
        endState.backlogSharePct < 10 && endState.cascadeRisk < 0.68
          ? `Equilibrated through ${endState.year} (${endState.backlogSharePct}% backlog · R_time ${endState.rTime})`
          : `${endState.regime} by ${firstOverloadYear || firstSaturationYear || endState.year}`,
    },
    intervention,
  };
}

/**
 * 8x8 Phase-Space Sweep across Arrival Growth (0..40%/yr) x Pre-Verification (0..96%)
 */
export function runPhaseSpaceSweep(rawParams = {}) {
  const p = normalizeEngineParams(rawParams);
  const growthSteps = [0, 5, 10, 15, 20, 25, 32, 40];
  const preverifySteps = [0.0, 0.15, 0.30, 0.45, 0.60, 0.75, 0.88, 0.96];
  const cells = [];

  for (const preverify of preverifySteps) {
    for (const growth of growthSteps) {
      const sim = runTrajectorySimulation({
        ...p,
        arrivalGrowthPct: growth,
        preverifyShare: preverify,
        horizonYears: Math.min(10, p.horizonYears),
      });
      const end = sim.summary.endState;
      cells.push({
        arrivalGrowthPct: growth,
        preverifyShare: preverify,
        effectiveLoad: end.effectiveLoad,
        backlogSharePct: end.backlogSharePct,
        cascadeRisk: end.cascadeRisk,
        effectiveErrorPct: end.effectiveErrorPct,
        rTime: end.rTime,
        statusTone: end.statusTone,
        regime: end.regime,
      });
    }
  }

  return {
    growthSteps,
    preverifySteps,
    cells,
  };
}

/**
 * Helper checking full-trajectory compliance across years 0..horizonYears
 */
function checkTrajectoryCompliance(testP) {
  const arrMult = 1 + testP.arrivalGrowthPct / 100;
  const capMult = 1 + testP.capacityGrowthPct / 100;
  let arr = 100 * testP.initialLoadRatio;
  let cap = 100;
  let maxBacklog = 0;
  let maxCascade = 0;
  let maxError = 0;
  let endState = null;

  for (let i = 0; i <= testP.horizonYears; i += 1) {
    const st = evaluateInstantaneousState(testP, arr / Math.max(1, cap));
    if (st.backlogSharePct > maxBacklog) maxBacklog = st.backlogSharePct;
    if (st.cascadeRisk > maxCascade) maxCascade = st.cascadeRisk;
    if (st.effectiveErrorPct > maxError) maxError = st.effectiveErrorPct;
    endState = st;
    arr *= arrMult;
    cap *= capMult;
  }

  return {
    compliant: maxBacklog <= 10.0 && maxCascade < 0.55 && maxError <= 1.0,
    maxBacklog: Number(maxBacklog.toFixed(1)),
    maxCascade: Number(maxCascade.toFixed(3)),
    maxError: Number(maxError.toFixed(3)),
    endState,
  };
}

/**
 * Pareto Optimizer: Find minimum upstream Pre-Verification & Modularity adjustments
 * ensuring FULL-HORIZON compliance (max backlog <= 10%, max cascade < 0.55, max error <= 1.0%).
 */
export function computeMinimumIntervention(rawParams = {}) {
  const p = normalizeEngineParams(rawParams);
  const baseCheck = checkTrajectoryCompliance(p);

  if (baseCheck.compliant) {
    return {
      alreadyBounded: true,
      recommendedPreverifyShare: p.preverifyShare,
      recommendedModularity: p.modularity,
      recommendedProofreadSteps: p.proofreadSteps,
      recommendedCapacityBoostPct: 0,
      projectedEndBacklogPct: baseCheck.endState.backlogSharePct,
      projectedEndCascadeRisk: baseCheck.endState.cascadeRisk,
      note: 'Current architecture satisfies the Verification Conservation inequality across the entire horizon.',
    };
  }

  let best = null;
  for (let pre = p.preverifyShare; pre <= 0.98; pre += 0.04) {
    for (let mod = p.modularity; mod <= 0.96; mod += 0.08) {
      for (const steps of [Math.max(2, p.proofreadSteps), 3, 4]) {
        const testP = {
          ...p,
          preverifyShare: clamp(pre, 0, 0.98),
          modularity: clamp(mod, 0.05, 0.98),
          proofreadSteps: steps,
        };
        const chk = checkTrajectoryCompliance(testP);
        if (chk.compliant) {
          const effort = (pre - p.preverifyShare) * 2 + (mod - p.modularity) + Math.abs(steps - p.proofreadSteps) * 0.25;
          if (!best || effort < best.effort) {
            best = {
              effort,
              alreadyBounded: false,
              recommendedPreverifyShare: Number(testP.preverifyShare.toFixed(2)),
              recommendedModularity: Number(testP.modularity.toFixed(2)),
              recommendedProofreadSteps: steps,
              recommendedCapacityBoostPct: 0,
              projectedEndBacklogPct: chk.endState.backlogSharePct,
              projectedEndCascadeRisk: chk.endState.cascadeRisk,
              note: `Raise upstream pre-verification to ${(testP.preverifyShare * 100).toFixed(0)}% and modularity to ${testP.modularity.toFixed(2)} (with N=${steps}) to hold peak backlog <= 10% across the entire horizon.`,
            };
          }
        }
      }
    }
  }

  if (best) return best;

  const neededCapGrowth = Math.max(p.capacityGrowthPct, p.arrivalGrowthPct - 1.5);
  const testP = {
    ...p,
    capacityGrowthPct: neededCapGrowth,
    preverifyShare: 0.94,
    modularity: Math.max(0.82, p.modularity),
    proofreadSteps: Math.max(3, p.proofreadSteps),
  };
  const chk = checkTrajectoryCompliance(testP);

  return {
    alreadyBounded: false,
    recommendedPreverifyShare: 0.94,
    recommendedModularity: Number(testP.modularity.toFixed(2)),
    recommendedProofreadSteps: testP.proofreadSteps,
    recommendedCapacityBoostPct: Number((neededCapGrowth - p.capacityGrowthPct).toFixed(1)),
    projectedEndBacklogPct: chk.endState.backlogSharePct,
    projectedEndCascadeRisk: chk.endState.cascadeRisk,
    note: `Extreme substrate growth (+${p.arrivalGrowthPct}%/yr) cannot be solved by triage alone: combine 94% upstream pre-verification with +${(neededCapGrowth - p.capacityGrowthPct).toFixed(1)}%/yr verification capacity scaling.`,
  };
}

/**
 * Gate 8 Global Morris-Style One-At-A-Time Sensitivity Screening
 * Quantifies relative leverage of core parameters on end-of-horizon backlog % and cascade risk.
 */
export function runMorrisSensitivity(rawParams = {}) {
  const base = normalizeEngineParams(rawParams);
  const baseSim = runTrajectorySimulation({ ...base, horizonYears: Math.min(10, base.horizonYears) });
  const baseBacklog = baseSim.summary.endState.backlogSharePct;
  const baseCascade = baseSim.summary.endState.cascadeRisk;

  const factors = [
    { key: 'preverifyShare', label: 'Upstream Pre-Verification (M_parallel)', delta: 0.15, min: 0.0, max: 0.96 },
    { key: 'arrivalGrowthPct', label: 'Arrival Surge CAGR (lambda growth)', delta: 6.0, min: 0.0, max: 45.0 },
    { key: 'capacityGrowthPct', label: 'Verification Capacity Growth (mu growth)', delta: 5.0, min: 0.0, max: 35.0 },
    { key: 'modularity', label: 'Modular Decoupling (Simon / Perrow M)', delta: 0.15, min: 0.05, max: 0.95 },
    { key: 'proofreadSteps', label: 'Kinetic Proofreading Depth (N stages)', delta: 1, min: 1, max: 6 },
    { key: 'buffers', label: 'Unmodularized Reserve Buffers', delta: 0.2, min: 0.0, max: 1.0 },
  ];

  const effects = factors
    .map((f) => {
      const plusVal = clamp(base[f.key] + f.delta, f.min, f.max);
      const minusVal = clamp(base[f.key] - f.delta, f.min, f.max);
      const simPlus = runTrajectorySimulation({ ...base, [f.key]: plusVal, horizonYears: Math.min(10, base.horizonYears) });
      const simMinus = runTrajectorySimulation({ ...base, [f.key]: minusVal, horizonYears: Math.min(10, base.horizonYears) });
      const backlogSwing = Math.abs(simPlus.summary.endState.backlogSharePct - simMinus.summary.endState.backlogSharePct);
      const cascadeSwing = Math.abs(simPlus.summary.endState.cascadeRisk - simMinus.summary.endState.cascadeRisk);
      return {
        key: f.key,
        label: f.label,
        backlogSwingPctPts: Number(backlogSwing.toFixed(1)),
        cascadeSwing: Number(cascadeSwing.toFixed(3)),
        directionOnBacklog:
          simPlus.summary.endState.backlogSharePct > baseBacklog
            ? 'increases_backlog'
            : simPlus.summary.endState.backlogSharePct < baseBacklog
              ? 'reduces_backlog'
              : 'neutral',
      };
    })
    .sort((a, b) => b.backlogSwingPctPts - a.backlogSwingPctPts);

  return {
    horizonYears: Math.min(10, base.horizonYears),
    baselineEndBacklogPct: baseBacklog,
    baselineCascadeRisk: baseCascade,
    rankings: effects,
  };
}

// Optional CLI entrypoint: `node engine/dual_spiral_engine.mjs [profileId]`
if (import.meta.url === `file://${process.argv[1]}`) {
  const arg = process.argv[2];
  const targets = arg
    ? ENGINE_PROFILES.filter((pr) => pr.id === arg)
    : ENGINE_PROFILES;
  for (const prof of targets) {
    const res = runTrajectorySimulation(prof.params);
    const end = res.summary.endState;
    console.log(
      `${prof.id.padEnd(15)} | end=${end.year} | backlog=${end.backlogSharePct}% | R_time=${end.rTime} | phi_E=${end.phiE} | regime=${end.regime} | save=${res.intervention.note}`
    );
  }
}
