# NIST NVD + CISA KEV Practitioner Mini-Benchmark (For CISA / FIRST / CNAs)

This standalone mini-benchmark quantifies **dual-track vulnerability verification triage** across public-domain NIST NVD 2.0 annual feeds (`2019–2026`) cross-matched against the live CISA Known Exploited Vulnerabilities (`KEV`) catalog (`2026.12.16`, `1,850` entries).

---

## Why Practitioners Need This Benchmark

1. **Capacity Did Not Freeze (`M0b` Disproved):** NIST's verified output (`Analyzed + Modified`) actually rebounded **`+63.2%`** from `26,068` (2025) to **`42,553` (2026)**.
2. **Arrivals Scaled Faster Than Analyst Bandwidth:** Non-rejected CVE arrivals jumped **`+146.9%`** in 2026 (`108,094`), pushing total unanalyzed backlog (`Received + Awaiting + Undergoing + Deferred`) to **`60.63%`** for 2026 and **`80.62%`** in peak month November 2026.
3. **Strong Priority Express-Lane Signal (`OR = 46.0×` inclusive / `49.6×` post-`Received`):**
   - Across `2024–2026`, only **`1.92%` (`12 / 624`)** of CISA KEV CVEs remained unanalyzed under the strict inclusive definition (`Received + Awaiting + Undergoing + Deferred`), vs. **`48.42%` (`91,882 / 189,766`)** of non-KEV CVEs: **`OR = 46.0×` (95% CI `26.3–80.5`)**.
   - **Reconciliation with earlier `~54.5×` notes:** Excluding initial `Received` records awaiting triage assignment lowers the KEV numerator (`12 -> 9`) and shifts the Haldane–Anscombe corrected odds ratio to **`49.6×` (95% CI `26.1–94.2`)** on the complete `2026-12-17` NVD census (earlier `54.5×` estimates reflected pre-Dec-2026 feed snapshots prior to full late-2026 `Received` ingestion). We standardize on the conservative **inclusive** definition (`OR = 46.0×`) while reporting both cuts side-by-side.

---

## Quick Reproduction

- **Run CLI Benchmark:** `node benchmarks/nvd_kev/run_nvd_kev_benchmark.mjs`
- **Interactive Browser View:** Open `/benchmarks/nvd_kev/`
- **JSON API:** `GET /api/benchmarks/nvd-kev`
- **Tracked Gaps:** Inspect exact unanalyzed CISA KEV CVE IDs (e.g., `CVE-2025-46337`, `CVE-2026-58072`, `CVE-2026-0342`) directly in the benchmark report for CNA / CISA enrichment follow-up.
