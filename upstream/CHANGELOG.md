# Changelog

## [v1.1.0-expanded] — 2026-12-17

### Added & Expanded (Research & Governance Gates 2–9)
- **Literature Synthesis & Novelty Delimitation (`research/LITERATURE_REVIEW.md`):** Six-tradition scoping matrix separating verified sources from open full-text extractions, overlap audit, and two-part novelty criterion.
- **Measurement Register, Mathematical Audit & 14-Column Schema (`research/MEASUREMENT_REGISTER.md`, `data/register_schema.csv`):** Formal disproof of legacy $F$ sign inversion and energy-trust compensability (`FT-01`), Candidate A ($R_{\text{time}}$) / B ($\rho_v$) / C ($\mathbf{\Sigma}(t)$) vector definitions, `T1-OBS`..`T5-INT` local provenance conventions, train-only normalization, stock–flow checks, and strict `NA` non-imputation rules.
- **Falsification & Comparative Framework Upgrades (`research/FALSIFIABILITY.md`, `research/METHODOLOGY.md`):** Gate 5 comparative counter-case matrix across Eras 1–3, Gate 6 benchmark model suite ($M_0$–$M_5$ vs. $M_{DS}$), pre-registered `F1–F7` kill conditions with precision guardrails, and Gates 7–8 3-rung analytical ladder (QCA -> Competing-Risks -> Dynamical Simulation, plus LOEO, stationarity/first-differencing, Morris/Sobol sensitivity, and DAG/E-values).
- **Pre-Registration, Codebook & Failed Tests Index (`research/PRE_REGISTRATION.md`, `research/CODEBOOK_RUBRIC.md`, `research/FAILED_TESTS.md`):** Locked Dec 17, 2026 baseline (`2026-11` complete slice), 2026–2031 S1–S4 scenarios, end-2029 disconfirmation triggers, and `[T5-INT]` anti-hindsight dual-coding rubric.

### Upgraded & Remediated (Engine, Validation Suite & Research Atlas UI)
- **Engine Vector & Sensitivity Upgrade (`engine/dual_spiral_engine.mjs`):** Added Candidate A/B/C stress vector computation (`rTime`, `rhoV`, `phiE`, `trustT`, `legacyFDisproof`), full-trajectory compliance in `computeMinimumIntervention()`, Morris-style sensitivity screening, and S1–S4 2026–2031 scenario presets (`GET /api/engine/profiles`, `POST /api/engine/simulate`, `POST /api/engine/evaluate-vector`).
- **Empirical Validation & Gate 6–8 Diagnostics (`models/run_empirical_tests.mjs`):** Added quantitative $M_0$–$M_5$ model-comparison error/AICc checks, first-difference stationarity correlation checks on NVD & arXiv, VanderWeele–Ding E-value sensitivity on CISA KEV (`OR = 46.0×`), and `F1–F7` automated audit table exported to `GET /api/validation-summary`.
- **Visual & Accessibility Remediation (`visualization/`, `benchmarks/nvd_kev/`, `server.js`):** Fixed missing CSS `--radius` token, `.regime-bounded`/`.regime-saturated` badges, HiDPI canvas resolution on engine rollout & phase charts, and 14-domain label text; updated header navigation, typography, flat institutional surfaces, zero-pill static labels, and interactive Candidate C / Gate 6–9 panels.

## [v1.0.0-challenge] — 2026-12-17

### Added
- **Top-Level Challenge Specification (`CHALLENGE.md`):** Formal Track 2 open falsification challenge, four time-stamped 2027–2028 empirical bounties, and local reproduction instructions.
- **Standalone CISA / FIRST Practitioner Mini-Benchmark (`benchmarks/nvd_kev/`):**
  - `run_nvd_kev_benchmark.mjs`: reproducible census script quantifying NIST NVD 2.0 backlog (`60.63%` unanalyzed in 2026, `80.62%` peak in Nov 2026), dual-track CISA KEV triage (`OR = 46.0×`, 95% CI `26.3–80.5`), and sensitivity comparison against prior non-`Received` cuts.
  - Standalone practitioner explorer served at `/benchmarks/nvd_kev/` and `GET /api/benchmarks/nvd-kev`.
- **Programmable Verification-Dynamics Engine (`engine/dual_spiral_engine.mjs`):**
  - Trajectory rollout solver (`2026–2046`), `8×8` (64-cell) bifurcation phase-space sweep, Detection-Lag blindspot calculator, and minimum Pareto intervention optimizer across 6 calibrated sectors (`POST /api/engine/simulate`, `POST /api/engine/sweep`, `GET /api/engine/profiles`).
- **Unified Theory Synthesis & Interactive Arena (`research/UNIFIED_THEORY_SYNTHESIS.md`, `/api/challenges`, `/api/verify-live`):**
  - Head-to-head 6-framework juxtaposition matrix, real-time `arXiv` / `OpenAlex` / `CISA KEV` verification runner, and persisted community proof/disproof ledger.
- **External Submissions Drafts (`submissions/`):**
  - `submissions/SFI_TRACK1_BRIEF.md` (Complexity Science / Santa Fe Institute Track 1 brief).
  - `submissions/COS_OSF_PREREGISTRATION_2026_2035.md` (Shortened OSF / Center for Open Science preregistration for the prospective 2026–2035 window).
