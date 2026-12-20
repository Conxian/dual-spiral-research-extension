# Research Independence & Live Discrepancy Reconciliation Ledger

- **Authoritative Baseline Freeze:** `2026-12-17T00:00:00Z` (`v1.0.0` / `v1.1.0-expanded`, `models/empirical_test_summary.json`)
- **First Live Reconciliation Audit:** `2026-12-20T04:30:47Z` (`2026-12-19 PST`, stored separately in `data/prospective_reconciliation_log.json`)

---

## 1. Research Independence Protocol

To maintain strict scientific, institutional, and statistical independence across live operations and prospective 2026–2035 monitoring:

1. **Pre-Registration Baseline Quarantine (No Silent Overwrites):**
   - Frozen baseline files in `data/` (`nvd_backlog_timeseries.json`, `raw_cisa_kev_catalog.json`, `raw_arxiv_monthly_submissions.csv`, `arxiv_monthly_submissions.json`, `openalex_retractions_timeseries.json`) remain **immutable** to preserve the `2026-12-17` pre-registration calibration boundary (`research/PRE_REGISTRATION.md`).
   - Live API checks (`GET /api/verify-live` and `GET /api/reconcile-live`) compare upstream feeds strictly read-only against the frozen baseline and write prospective deltas to `data/prospective_reconciliation_log.json`, never leaking post-freeze observations back into historical training splits (`arXiv 2012-01..2022-11`, `NVD 2019–2023`).
2. **Predictor–Outcome & Cross-Agency Independence:**
   - **Institutionally independent triage test (`Pilot 1`):** Active exploitation inclusion is assigned by **CISA** (`KEV`), whereas enrichment completion (`vulnStatus`) is executed by **NIST NVD**. That cross-agency separation prevents predictor-outcome tautology in the dual-track odds ratio (`OR = 46.0×`, `95% CI 26.3–80.5`).
   - **Kronmal denominator-coupling control:** Because `backlog_share = unanalyzed / non_rejected` contains `non_rejected` arrivals in the outcome denominator (Kronmal 1993 ratio coupling), `models/run_empirical_tests.mjs` explicitly reports denominator-free monthly correlations between `non_rejected` arrivals (as well as 1-month lagged $\lambda_{t-1}$) and raw unanalyzed counts in both levels and first differences.
   - **Model parity under falsification (`M_DS` vs `M4`):** Any lagged-capacity forecast ($\mu_{t-1}$) that misses the `2026` `+63.2%` NVD verified throughput rebound (`26,068` lagged forecast vs. `42,553` actual) must report the identical `-38.7%` throughput error alongside `M4`, never an exempt `0.0%`.
3. **Institutional Non-Endorsement:**
   - This repository is independent exploratory research and is unaffiliated with NIST, CISA, arXiv/Cornell, OpenAlex/OurResearch, DTCC, LBNL, the Santa Fe Institute, or the Center for Open Science.

---

## 2. Reconciled Live Discrepancies (`2026-12-17` Frozen Baseline vs. `2026-12-19/20` Live Upstream)

All four monitored public endpoints were queried live on `2026-12-20T04:30Z` (`2026-12-19 PST`) and reconciled item-by-item against the frozen `2026-12-17` baseline:

| Source Feed | Frozen Baseline (`2026-12-17`) | Live Upstream (`2026-12-19/20`) | Observed Delta | Reconciliation Finding |
| --- | --- | --- | --- | --- |
| **NIST NVD 2.0 (`2026` Feed)** | Feed ts `2026-12-10T03:01:10` · `108,094` non-rejected · `42,553` analyzed · `65,541` unanalyzed (`60.63%`) · `11 / 257` KEV unanalyzed (`4.28%` in 2026) | Feed ts `2026-12-19T03:00:07` · `113,864` non-rejected · `44,011` analyzed · `69,853` unanalyzed (`61.35%`) · `10 / 272` KEV unanalyzed (`3.68%` in 2026) | `+5,770` arrivals · `+1,458` analyzed · `+4,312` unanalyzed (`+0.72` pts) · `-1` KEV unanalyzed | **Discrepancy resolved:** `2026-12-17` retrieval reflected NIST's `2026-12-10` annual snapshot timestamp; post-freeze 9-day intake further widened non-KEV backlog while slightly improving KEV triage clearance. |
| **CISA KEV Catalog** | `2026.12.16` (`1,850` total entries) | `2026.12.18` (`1,861` total entries) | `+11` KEV CVEs | **Prospective advance:** Normal catalog growth (`dateAdded` Dec 17–18); frozen benchmark denominator remains locked at `2026.12.16`. |
| **arXiv Monthly Submissions** | `426` rows · Last complete `2026-11 = 41,912` · Partial `2026-12` MTD = `25,150` | `426` rows · `2026-11 = 41,912` · Partial `2026-12` MTD = `29,450` | `2026-11`: `0` (`100%` exact) · Partial `2026-12`: `+4,300` MTD | **Discrepancy resolved:** Completed pre-freeze `2026-11` series is bit-identical (`41,912`); December delta reflects expected intra-month MTD accumulation. |
| **OpenAlex Retracted Works** | `91,939` all-years retracted · `2024`: `7,235` (`6.588/10k`) · `2025`: `3,741` (`2.558/10k`) · `2026`: `1,237` (`0.591/10k`) | `92,910` all-years retracted · `2024`: `7,756` (`7.058/10k`) · `2025`: `3,958` (`2.705/10k`) · `2026`: `1,256` (`0.594/10k`) | `+971` total (`+521` in 2024, `+217` in 2025, `+19` in 2026) | **Retroactive detection catch-up (`H3` / `FT-05`):** Just 72 hours of new retraction indexing lifted `2024` (`+7.2%`) and `2025` (`+5.8%`) cohort rates while leaving `2022` virtually flat (`+0.2%`), directly validating detection-lag censoring. |
