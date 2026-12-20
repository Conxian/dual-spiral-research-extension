# Track 1 Submission Brief (Complex Systems / Santa Fe Institute Audience)

**Title:** Verification Conservation, Substrate Migration, and Stratified Triage in Accelerating Socio-Technical Systems  
**Prepared for:** Santa Fe Institute (SFI) / Complex Systems Community Exchange  
**Date:** 2026-12-17  
**Repository Baseline:** `v1.0.0-challenge` (`Timeline Root = 1`)  
**Licensing:** CC BY 4.0 (research text) / MIT (software & simulation engine)

---

## Abstract

A recurring puzzle across evolutionary macro-history, cyber-infrastructure, and scientific publishing is why biological/demographic acceleration inflected downward in 1964 (`+2.25%/yr -> +0.88%/yr`), contradicting hyperbolic "2027–2033 Singularity" blowups, at the exact moment institutional verification bottlenecks are visibly saturating. Unifying a **4.0 Ga–2100 CE Earth continuum** (`20` Panov–Snooks phase transitions, HYDE 3.3 / UN WPP 2024 demography, Maddison GDP, Energy Institute primary energy) with three complete public-domain institutional censuses (**NIST NVD + CISA KEV 2019–2026**, **arXiv 1991–2026**, **OpenAlex 2012–2026**) and **Hopfield/Barato–Seifert kinetic proofreading**, we report three falsifiable results and seven documented disconfirmations (`FT-01..FT-07`):

1. **Retirement of Single-Scalar Strain ($F$) via Kinetic Proofreading (`Pilot 4`, `FT-01`):** Thermodynamic energy dissipation ($\Delta\mu$) cannot substitute for verification latency ($\tau_N$); at $N=1$ stage, raising energy `10×` (`0.5 -> 5.0 k_B T`) produces zero gain over the `8.21%` equilibrium error floor. Accuracy requires sequential proofreading ($N \ge 2$), imposing an inescapable **Verification Conservation Inequality**: $\lambda_{\text{raw}} \tau_{\text{verify}}(N) \le C_{\text{verified}} M_{\text{parallel}}$.
2. **Substrate Migration (`20.2×`, `Pilot 5 & Pilot 6`, `FT-07`):** Global human population exits hyperbolic extrapolation smoothly past `2033` (`8.761B`, `+0.73%/yr`), yet acceleration migrated into computational and epistemic artifacts: NIST NVD CVE arrivals grew at **`+31.25%/yr`** (`2019–2026`, `108,094` in `2026`), outpacing post-1964 biological demographic growth (`+1.55%/yr`) by **`20.2×`**.
3. **Bifurcation Over Uniform Collapse (`Pilots 1–3`, `FT-02..FT-06`):** Under overload, institutions split along two mechanisms:
   - **Pre-Verified Parallelism:** `DTCC T+1` (May 2024) halved settlement windows while lowering clearing funds `-29%` (`-$3.7B`) via `94.55%` upstream pre-affirmation (`FT-06`).
   - **Dual-Track Epistemic Triage + Detection-Lag Scissors:** NIST NVD kept CISA KEV unanalyzed backlog at **`1.92%` (`12/624`)** while non-KEV unanalyzed backlog reached **`48.42%` (`91,882/189,766`)** (`OR = 46.0×`, 95% CI `26.3–80.5`; total 2026 unanalyzed **`60.63%`**). Simultaneously, OpenAlex's `1–4 yr` audit latency + `+90.7%` denominator expansion creates an illusory drop in retractions (`14.83/10k` $\to$ `0.59/10k`) while latent defects accumulate.

---

## Key Empirical Anchors (Verified Census Output)

| Domain / Pilot | Window | Core Empirical Measurement | Theoretical Implication |
| --- | --- | --- | --- |
| **Earth Continuum (Panov + UN WPP)** | `4.0 Ga -> 2100` | Panov fit `R² = 0.9957` (`α = 2.68`); Pop peaked `1964 (+2.25%/yr)`, `8.76B` in `2033` | Fulfills Phase Compression without demographic singularity (`FT-07`). |
| **NIST NVD 2.0 + CISA KEV** | `2019–2026` | `108,094` non-rejected CVEs in 2026 (`+146.9%`); `60.63%` unanalyzed (`OR = 46.0×`) | Disproves uniform breakdown (`FT-02`) & capacity freeze (`FT-03`). |
| **arXiv Monthly Submissions** | `1991–2026` | Pre-LLM `+9.05%/yr` $\to$ Post-LLM `+22.64%/yr`; `+131,854` excess papers | Oct 2026 per-author cap yielded no Nov/Oct drop (`FT-04` Goodhart routing). |
| **OpenAlex Retractions** | `2012–2026` | `91,939` retractions; `2024–26` works `+90.7%`; naive tail `-3.27/10k/yr` | Right-censored audit lag hides quality decay (`FT-05` Detection-Lag Scissors). |
| **Hopfield / TUR Surface** | Analytic | `N=1 -> N=6` cuts error `8.21% -> 0.0004%`, cuts max arrival `1.00 -> 0.235` | Enforces $\tau_N > 0$ physical bound blocking vertical `2033` singularity. |

---

## Questions Open for SFI Discussion

1. Under what modular graph topologies ($M_{\text{parallel}}$) does adding verification layers avoid Perrow (1984) tight-coupling cascades?
2. Can **Detection-Lag Scissors** ($\tau_{\text{gen}} \ll \tau_{\text{audit}}$) be formalized as a generic phase transition preceding epistemic collapse in synthetic-data ecosystems?
3. See interactive engine & live falsification suite: `engine/dual_spiral_engine.mjs`, `models/FAILED_TESTS_LEDGER.md`, and `CHALLENGE.md`.
