# OSF / Center for Open Science (COS) Preregistration — Prospective Window (2026–2035)

**Template:** OSF Secondary Data / Prospective Longitudinal Monitoring Registration (Short Form)  
**Baseline Freezing Snapshot:** `v1.0.0-challenge` · `2026-12-17T09:14:15Z` (`models/empirical_test_summary.json`)

---

## 1. Study Information

- **Title:** Prospective Test of Verification Conservation, Dual-Track Triage, and Detection-Lag Scissors Across Public Institutional Queues (2027–2035)
- **Research Questions:**
  - **Q1:** Under sustained exogenous or LLM/AI-driven arrival surges (`+10%–35%/yr`), do critical-infrastructure verification pipelines bifurcate further (`OR >= 20×` KEV vs. non-KEV unanalyzed backlog) or clear backlogs via upstream pre-verification (`M_parallel`)?
  - **Q2:** Do single-node rate limits without semantic filtering suppress aggregate submissions (`arXiv`), or decay transiently while co-author routing restores growth?
  - **Q3:** As `2025–2026` publication cohorts age past the `1–4 yr` audit lag window, do retracted works per 10k spike significantly above their initial `2026` right-censored baseline (`0.59/10k`)?

---

## 2. Pre-Specified Hypotheses & Exact Disconfirmation (Kill) Criteria

| ID | Pre-Specified Hypothesis | Observable Metric & Data Source | Kill / Falsification Threshold (2027–2030 Evaluation) |
| --- | --- | --- | --- |
| **H1 (Dual-Track Persistence)** | NIST NVD retains a statistically significant priority gap (`OR >> 1`) between CISA KEV and non-KEV unanalyzed shares unless automated CNA pre-verification scales upstream. | NIST NVD 2.0 annual JSON + CISA KEV JSON (`benchmarks/nvd_kev/run_nvd_kev_benchmark.mjs`). | **Falsified as structural bifurcation** if NVD clears `>= 80%` of the `65,541` unanalyzed 2026 backlog within 12 months *without* automated CNA pre-enrichment expansion, OR if KEV unanalyzed share converges statistically to non-KEV (`95% CI` of `OR` includes `1.0`). |
| **H2 (Goodhart Policy Bypass)** | Author-level submission caps (implemented Oct 1, 2026) fail to return arXiv growth to the pre-LLM `2012–2022` trajectory (`M0: +9.05%/yr`). | Official `arXiv` monthly CSV (`get_monthly_submissions`), Jan 2027–Dec 2027. | **Weakened / Transient Only** if 2027 monthly submissions fall cleanly at or below the out-of-sample `M0` prediction (`~24k–27k/mo`) for `>= 6` consecutive months with zero rule relaxation. |
| **H3 (Detection-Lag Scissors)** | Right-censored apparent retraction declines in `2024–2026` (`6.59 -> 2.56 -> 0.59 / 10k`) reverse sharply upward upon `2028–2030` cohort re-evaluation. | `api.openalex.org/works?filter=is_retracted:true,publication_year:{2025,2026}` queried in Q4 2028 & Q4 2030. | **Falsified** if `2025` and `2026` cohort retraction rates remain `< 2.0 per 10k` works after `>= 3` full years post-publication. |

---

## 3. Data & Analysis Pipeline (Frozen Prior to 2027+ Outcomes)

- **Ingestion:** `data/fetch_empirical_pilots.mjs` (deterministic public feeds only; zero imputation).
- **Statistical Test Runner:** `models/run_empirical_tests.mjs` + `benchmarks/nvd_kev/run_nvd_kev_benchmark.mjs`.
- **Simulation Kernel:** `engine/dual_spiral_engine.mjs` (6-sector parametric forecast + Pareto fix bounds).
- **Integrity Commitment:** All contradictory and null results will be appended to `models/FAILED_TESTS_LEDGER.md` (`FT-08+`) alongside any confirming updates.
