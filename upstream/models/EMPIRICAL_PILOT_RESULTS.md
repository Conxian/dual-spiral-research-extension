# Empirical & Thermodynamic Pilot Results

- **Execution script:** `models/run_empirical_tests.mjs`
- **Machine-readable output:** `models/empirical_test_summary.json`
- **Specification:** `models/stage3_pilot_spec.md`
- **Date run:** 2026-12-17 (UTC)
- **Timeline root:** `1` (shared empirical calendar across distinct institutional mechanisms and measurement lenses; findings include mixed, nuanced, and policy-lag results rather than a single monolithic curve).

---

## 1. Pilot 1 — NIST NVD & CISA KEV Dual-Track Triage (2019–2026)

Data: Full census parsed from NIST NVD 2.0 annual feeds (`nvdcve-2.0-{2019..2026}.json.gz`) cross-checked with CISA KEV catalog `2026.12.16` (1,850 KEV entries).

| Year | Non-rejected CVEs ($\lambda_t$) | Analyzed + Modified ($\mu_t$) | Unanalyzed (`Received` + `Awaiting` + `Deferred`) | Unanalyzed share | KEV CVEs | KEV unanalyzed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 2019 | 16,107 | 15,846 | 261 | 1.62% | 119 | 0 |
| 2020 | 19,405 | 19,058 | 347 | 1.79% | 146 | 0 |
| 2021 | 22,620 | 22,318 | 302 | 1.34% | 216 | 0 |
| 2022 | 26,469 | 25,967 | 502 | 1.90% | 135 | 0 |
| 2023 | 30,680 | 29,028 | 1,652 | 5.38% | 169 | 0 |
| 2024 | 38,520 | 29,875 | 8,645 | 22.44% | 170 | 0 |
| 2025 | 43,776 | 26,068 | 17,708 | 40.45% | 197 | 1 |
| 2026 | 108,094 | 42,553 | 65,541 | 60.63% | 257 | 11 |

### Key findings & falsifications
1. **Rejection of Null `M0b` ("capacity froze in 2024"):** NIST's verified output rebounded **+63.2%** from 26,068 (2025) to **42,553 (2026)**—proving real throughput expansion. Yet arrivals surged **+146.9%** in 2026 (`108,094` non-rejected CVEs, including `9,571` in `Received` awaiting triage), pushing total unanalyzed backlog to **60.63%** (`65,541`, peaking in **November 2026 at 80.62%**).
2. **Confirmation of Dual-Track Epistemic Triage (`OR = 46.0×`):** Across 2024–2026, only **1.92%** (`12 / 624`) of CISA KEV vulnerabilities remained unanalyzed (`Received`, `Awaiting/Undergoing Analysis`, or `Deferred`), compared to **48.42%** (`91,882 / 189,766`) of non-KEV CVEs—an odds ratio of **`46.0×` (95% CI: `26.3 – 80.5`)**. Institutions under overload do **not** fail symmetrically; they bifurcate into a high-reliability express lane and an unverified tail.

---

## 2. Pilot 2 — arXiv Submission Acceleration & Oct 2026 Rate-Limit Check (2012–2026)

Data: Official arXiv monthly submissions (`data/raw_arxiv_monthly_submissions.csv`, 426 months through partial Dec 2026).

- **Strict out-of-sample secular baseline (`2012-01..2022-11`):** Log-linear fit $R^2 = 0.9312$, annualized pre-LLM growth **`+9.05%/yr`**.
- **Out-of-sample post-LLM shift (`2022-12..2026-11`, excluding partial Dec 2026):** Annualized growth more than doubled to **`+22.64%/yr`**, yielding **`+131,854` cumulative excess manuscripts** above the pre-2023 baseline.
- **Peak vs. baseline:**
  - Sept 2026: `40,363` vs `23,598` baseline (**`+71.0%` excess**)
  - Oct 2026: `42,152` vs `23,769` baseline (**`+77.3%` excess**)
  - Nov 2026: `41,912` vs `23,941` baseline (**`+75.1%` excess**)
- **Policy-break null observation:** Despite arXiv's Oct 1, 2026 rate-limit rule (2 papers/month), Oct (`+4.43%` vs Sept) and Nov (`+3.84%` vs Sept) arrivals **did not fall** in the immediate two-month window—consistent with multi-author co-authorship redistribution, exemptions, or pipeline carryover.

---

## 3. Pilot 3 — OpenAlex Retractions & Epistemic Detection-Lag Trap (2000–2026)

Data: OpenAlex API aggregate census (`91,939` total retracted works across all years).

- **2022 peak:** `14,821` retracted works out of `9,997,133` (`14.825` per 10k works), reflecting the Hindawi/Wiley special-issue collapse.
- **Naive tail slope (`2022–2026`):** `-3.269` retractions/10k/yr (2024: `6.588`; 2025: `2.558`; 2026: `0.591`).
- **Diagnosis (Measurement Artifact):** Driven by (1) **1–4 year post-publication detection lag** (right-censoring of 2025–2026 cohorts) and (2) a **`+90.7%` jump in indexed `total_works`** (`10.98M` in 2024 to `20.94M` in 2026). Treating recent low retraction counts by publication year as "improved integrity" is a textbook observational bias.

---

## 4. Pilot 4 — Hopfield / McKeithan Kinetic-Proofreading Pareto Surface

Baseline intrinsic discrimination gap $\Delta E = 2.5\,k_B T$ (equilibrium single-step minimum error $= 8.21\%$).

| Stages ($N$) | Free energy/step ($\Delta\mu$) | Energy/item ($k_B T$) | Min error bound (%) | Latency multiplier ($\tau/\tau_0$) | Max sustainable arrival ($\lambda_{\max}$) |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 0.5–5.0 | 0.5–5.0 | 8.2085% | 1.00× | 1.000 |
| 2 | 2.0 | 4.0 | 1.1109% | 1.65× | 0.606 |
| 4 | 2.0 | 8.0 | 0.0203% | 2.95× | 0.339 |
| 6 | 2.0 | 12.0 | 0.0004% | 4.25× | 0.235 |

**Structural takeaway:** Energy dissipation ($\Delta\mu$) does **not** cancel missing verification time as the retired friction ratio $F$ assumed. At $N = 1$, spending `10×` more energy (`0.5 -> 5.0 k_B T`) produces **zero error reduction** (`8.2085%`). Energy buys accuracy **only by driving irreversible multi-step kinetic proofreading ($N \ge 2$)**, which necessarily slows per-item cycle time and tightens the queueing ceiling $\lambda_{\max}$—requiring parallel decoupling or express triage under overload.

---

## 5. Pilot 5 — Earth Planetary Continuum (4.0 Ga → 2100 CE) & Does History Continue Past 2033?

Data: `data/planetary_earth_history.json` unifying OWID / HYDE 3.3 / UN WPP 2024 global population (`-10000` BCE to `2100` CE, `338` world checkpoints), Maddison 2023 world GDP/capita (`1820–2022`), Energy Institute / Smil global primary energy (`1800–2025`), and Panov (2005) / Snooks (1996) / Korotayev (2018) 20 biospheric & historical phase transitions (`4.0 Ga -> 1991 CE`).

1. **Panov–Snooks Geometric Compression (`R² = 0.9957`):** Across 9 orders of magnitude (`4.0 Ga` Origin of Life to `1991 CE` global integration), phase-transition intervals contract by **`α = 2.679` (`t* = 2027`)** / **`α = 2.669` (`t* = 2033`)**, reproducing the published **2027–2033 Singularity Zone**.
2. **Demographic Singularity Falsified (`FT-07`):** Fitting Von Foerster's 1960 hyperbolic equation ($N(t) = 1.79\times 10^{11} / (2026.87 - t)^{0.99}$) predicted **`46.88 billion`** humans by `2023` and blowup around `2027–2033`. In reality, global demographic growth peaked in **`1964` (`+2.25%/yr`)**, slowed to **`+0.88%/yr` (`8.092B`) in `2023`**, and UN WPP 2024 crosses **`2033` smoothly at `8.761B` (`+0.73%/yr`)**, peaking near **`10.289B` in `2084`** (`10.180B` in `2100`).
3. **Post-2033 Verdict:** History **continues past 2033**. Because Pilot 4's Hopfield/TUR bound enforces positive verification latency ($\tau_N > 0$), intervals cannot shrink to zero; instead, the `2026–2035` zone splits into three post-2033 branches measured across Pilots 1–4: **Pre-Verified Stabilization** (`DTCC T+1`), **Stratified Dual-Track Triage** (`NVD + KEV`, `OR = 46.0×`), or **Epistemic Lag / Simplification Reset** (`OpenAlex / Shumailov / World3`).
