# Pre-Registration & Prospective Monitoring Protocol (2026–2031 / 2035) (Gate 9)

- **Baseline Freeze Date (UTC):** `2026-12-17T00:00:00Z`
- **Resolving the 2026 Boundary Ambiguity (`PROPOSAL_AUDIT.md` lines 266–271):**
  1. The **historical calibration window** ends strictly at the last complete observed baseline prior to freeze: **`2026-11`** for monthly feeds (`arXiv`: `41,912`; `NIST NVD` Nov 2026: `80.62%` unanalyzed backlog) and catalog snapshot `2026.12.16` for `CISA KEV` (`1,850` entries). Partial `2026-12` observations are permanently excluded from training baselines.
  2. The **prospective monitoring window** runs **`2026-12-18` through `2031-12-31`** (with end-2029 intermediate falsification checkpoints), nested inside the broader **`2026–2035` scenario horizon**. No event already realized in 2026 is treated as a prospective "future prediction."
- **Canonical Reference:** Paired with `submissions/COS_OSF_PREREGISTRATION_2026_2035.md` and `CHALLENGE.md`.

---

## 1. Four Exploratory Scenario Archetypes (2026–2031)

Consistent with `research/PROGRAM_SPEC.md` and `research/TASKS.md` (Section 7), the four archetypes below are **exploratory structural trajectories**, not forecasts, and carry **no fabricated subjective probabilities**:

| Scenario | Regime Signature (Candidate C Vector) | Required Structural Mechanism | Observable 2027–2031 Real-World Signature |
| --- | --- | --- | --- |
| **S1: Adaptive Re-Coupling** | $R_{\text{time}} < 1,\; \rho_v < 0.85,\; T \uparrow$ | Pre-verification automation (`preverifyShare >= 0.78`) and modular decoupling ($\mathcal{M} \ge 0.75$) outpace arrival CAGR (analogous to `DTCC T+1`, `FT-06`). | NVD non-KEV unanalyzed share drops back below `25%` across two consecutive quarters *without* suspending intake; LBNL cluster reform slashes median interconnection wait `< 30 months`. |
| **S2: Physical-Institutional Bottleneck** | $R_{\text{time}} > 1,\; \rho_v \in [1.0, 2.0],\; \phi_E \uparrow$ | Hardware/energy infrastructure, grid permitting, or $N$-step proofreading latency caps throughput despite steady demand. | LBNL median grid wait exceeds `60 months` or withdrawal rate stays `> 75%`; verification queues clear only priority lanes (`KEV` stays `< 5%` unanalyzed while tail stalls at `40–65%`). |
| **S3: High-Velocity Epistemic Fragmentation** | $\rho_v > 2.0,\; T \downarrow,\; \tau_{\text{audit}}$ widens | Arrival acceleration (`arXiv` post-LLM `+22.6%/yr`, CNA CVEs) outpaces moderation and human auditing, masking quality decay behind right-censoring (`FT-05`). | `arXiv` monthly submissions remain `> 40,000/mo` through Q4 2027 despite quota caps, while OpenAlex `2023–2024` retraction rates surge retrospectively (`> 18/10k`) as the detection-lag window catches up. |
| **S4: Compounding Multi-Axis Strain** | $R_{\text{time}} \gg 1,\; \rho_v > 2.5,\; \text{Cascade} \ge 0.68$ | Simultaneous exceedance on verification utilization, tight coupling ($\mathcal{M} < 0.45$), and degraded $T$ triggers Perrow cascades alongside backlog blowup. | Priority express lanes lose containment (`CISA KEV` unanalyzed share exceeds `10%` persistently over 6 months alongside NVD backlog `> 70%`) plus synchronized cross-sector clearing/operational outages. |

---

## 2. End-2029 Measurable Disconfirmation Triggers

Because an unfalsifiable scenario grid explains everything after the fact, the Dual-Spiral mechanism will record **prospective disconfirmation** by `2029-12-31` if any of the following pre-registered conditions hold cleanly:

1. **Triage Collapse Falsified (`Trigger D-2029-A`):** Both CVE arrivals continue growing `>= +15%/yr` through 2029 *and* NVD unprioritized backlog remains `>= 60%`, **yet** zero measurable downstream exploitation lag or incident severity gap appears between delayed non-KEV CVEs and verified CVEs across two independent AppSec incident datasets.
2. **Pre-Verification Null (`Trigger D-2029-B`):** Upstream CNA/SBOM pre-verification share rises past `75%` and institutional modularity increases, yet downstream false-negative defect/incident rates climb by more than `+30%` relative to 2026 baseline (supporting Perrow/Shumailov failure even under pre-verification).
3. **Detection-Lag Null (`Trigger D-2029-C`):** Retrospective maturation of the 2024–2025 OpenAlex publication cohorts through `2029` reveals normalized retractions `< 8.0 per 10k` works (lower than the 2022 `14.83/10k` peak), contradicting the hypothesis that post-2023 unreviewed synthetic/LLM growth raised latent error rates masked by 1–4 yr lag.
4. **Rival Dominance (`Trigger D-2029-D`):** Across out-of-sample 2027–2029 quarters, null/baseline models (`M0` ARIMA/ETS or rival single-domain drivers `M1–M5`) outperform `M_DS` (Dual-Spiral Stress Vector) in weighted MAE/pinball loss with non-overlapping cross-validated error bounds (`F5`).

---

## 3. Pre-Registered Protocol Locks (`F1–F7` Cross-Reference)

- Every live pull in `data/fetch_empirical_pilots.mjs` and test run in `models/run_empirical_tests.mjs` appends an immutable UTC timestamp.
- Deviations from training split (`2012-01..2022-11` for arXiv; `2019–2023` pre-surge baseline for NVD) or threshold edits made after examining 2027+ outcomes must be flagged `[EXPLORATORY_POST_HOC]` and logged in `models/FAILED_TESTS_LEDGER.md`.
- Complete kill-condition rules **`F1–F7`** are governed in `research/FALSIFIABILITY.md`.
- Post-freeze live feed checks (`2026-12-18+`) never overwrite frozen `2026-12-17` datasets; prospective deltas are quarantined in `data/prospective_reconciliation_log.json` and documented in `research/INDEPENDENCE_AND_RECONCILIATION.md`.

