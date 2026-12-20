# Measurement Register, Mathematical Audit & Provenance Protocol (Gates 3–4)

- **Status:** Operational specification governing constructs in `research/MEASUREMENT_REGISTER.csv` and schema metadata in `data/register_schema.csv`.
- **Companion Registry:** Machine-readable variable table is maintained in `data/register_schema.csv` (14 required columns).

---

## 1. Gate 3 Mathematical Audit: Why Legacy $F$ Was Retired (`FT-01`)

The project's initial draft heuristic,
$$F = \frac{V \cdot S_{\text{norm}}}{I \cdot E_{\text{buffer}} \cdot T},$$
failed three independent mathematical checks and is **permanently retired** from quantitative modeling:

1. **Sign Inversion on Latency ($I$):** When $I$ represents institutional response latency (time lag), slower adaptation makes $I$ larger—yet placing $I$ in the denominator causes $F$ to *decrease* as response slows, reversing the substantive direction of strain.
2. **Dimensional Incoherence & Proxy Conflation:** Multiplying scale ($S$), velocity ($V$), latency ($I$), energy headroom ($E_{\text{buffer}}$), and self-reported trust ($T$) mixes incomparable units (`entities`, `events/yr`, `years`, `EJ` or `EROI`, `ordinal survey units`). A dimensionless normalization does not resolve the lack of a common generative mechanism.
3. **Illegal Algebraic Compensability (`Pilot 4` Disproof):** Placing $E_{\text{buffer}}$ and $T$ asymmetrically in a product denominator implies that higher energy supply or passive reserve buffers can linearly cancel degraded epistemic verification or missing checking time. Hopfield (1974), McKeithan (1995), and Barato & Seifert (2015) prove that at single-step verification ($N=1$), increasing free-energy supply yields **zero improvement** below the Boltzmann floor ($\eta_{\text{eq}} = e^{-\Delta E / k_B T}$). Reducing error requires $N \ge 2$ irreversible proofreading steps that *increase* total latency $\tau_N$. Furthermore, Perrow (1984) proves that unmodularized reserve buffers can amplify interactive failure cascades rather than reducing risk.

---

## 2. Three Progressive Reformulations (Candidates A, B & C)

| Reformulation | Mathematical Form | What It Resolves | Residual Limits / Safeguards |
| --- | --- | --- | --- |
| **Candidate A**<br>*(Timescale Tension Ratio)* | $$R_{\text{time}} = \frac{\tau_{\text{adapt}}}{\tau_{\text{prop}}}$$ | Dimensionless when both $\tau_{\text{adapt}}$ (decision + enactment + verification cycle) and $\tau_{\text{prop}}$ (transmission or impact horizon) share exact units (hours, days, years). Correctly increases as institutional delay widens relative to propagation speed. | Ordering ratio only (`PROPOSAL_AUDIT.md`): $R_{\text{time}} > 1$ does not prove causality or inevitable crisis (e.g., `DTCC T+1` compresses settlement yet lowers fails via pre-affirmation). |
| **Candidate B**<br>*(Epistemic Verification Load)* | $$\rho_v = \frac{\lambda_{\text{claims}}(S, V)}{\mu_{\text{verify}}(C_v, T)}$$ | Quantifies queueing saturation inside well-defined workflows where eligible incoming items ($\lambda_{\text{claims}}$) and quality-checked completions ($\mu_{\text{verify}}$) share an exact count-per-interval unit. Captures scale-velocity expansion net of verification degradation. | Meaningful **only** when case mix, quality standard, and eligibility stay constant (`TESTING_ROADMAP.md` Stage 4). Kingman's approximation governs heavy-traffic delay: burstiness ($c_a^2 + c_s^2$) creates severe stalls well below $\rho_v = 1$, barring universal `0.70–0.85` cutoffs. |
| **Candidate C**<br>*(Active Non-Compensating Stress Vector)* | $$\mathbf{\Sigma}(t) = \bigl(R_{\text{time}}(t),\; \rho_v(t),\; \phi_E(t)\bigr) \quad \text{conditioned on } T(t) \in [0, 1]$$ where $\phi_E(t) = \frac{E_{\text{maint}}(t)}{E_{\text{total}}(t)}$ | **Canonical Engine Representation:** Prevents energy reserves from masking verification failure, keeps modularity ($\mathcal{M}$) and proofreading depth ($N$) decoupled from energy headroom, and detects failure whenever *any* axis crosses its domain-calibrated bound (Queue Explosion, Dual-Track Triage, Error Collapse, Perrow Cascade, or Biophysical Exhaustion). | Requires domain-specific boundary calibration and explicit epistemic-tier tagging for every input; $T \in [0, 1]$ acts as a conditional reliability multiplier on verification capacity ($\mu_{\text{verify}}$), never as an additive substitute for $N$. |

---

## 3. Core Construct Operationalization

| Construct | Conceptual Definition | Primary Observable / Proxy | Original Unit | Critical Operational Guardrail |
| --- | --- | --- | --- | --- |
| **Scale ($S$)** | Active nodes, volume of artifacts, or demographic/economic throughput | CVE volume, preprint count, active projects, real GDP/cap, population | Counts / 2011 Intl-$ | Never equate population headcount with artifact velocity (`Pilot 6` shows 20.2× divergence). |
| **Velocity ($V$, $\tau_{\text{prop}}$)** | Arrival rate ($\lambda$), propagation time, or clearing deadline compression | Monthly submissions/yr, settlement window (`T+1`), diffusion time | Events/interval or Days | Channel speed $\ne$ epistemic verification (`Shannon 1948` limit). |
| **Verification Capacity ($C_v$, $\mu_{\text{verify}}$)** | Rate of independent quality-controlled completion | NVD `Analyzed + Modified`, DTCC same-day affirmation `%`, $N$-step proofreading rate | Verified items/yr | Exclude self-approved or `Received`-only stubs from verified throughput. |
| **Adaptation Latency ($\tau_{\text{adapt}}$)** | Elapsed time from shock/overload to effective rule or pipeline adaptation | Time to NVD risk-triage pivot, FERC cluster reform lag, arXiv cap lag (`FT-04`) | Months or Years | Formal rule enactment without throughput execution does not reduce $\tau_{\text{adapt}}$. |
| **Energy / Complexity Load ($\phi_E$)** | Maintenance energy or dissipation fraction consumed by system overhead | Global primary energy (`TWh`), thermodynamic dissipation ($N \cdot \Delta\mu/k_B T$) | TWh or $k_B T$/item | Cannot substitute for $N$ or modular decoupling ($\mathcal{M}$). |
| **Epistemic Calibration ($T$)** | Structural signal-to-noise fidelity and institutional validation reliability | Non-retracted signal share, audit detection lag ($\tau_{\text{audit}}$), WVS confidence (survey) | Proportion `[0,1]` / Ordinal | Survey trust is **not** accuracy; raw recent retractions are right-censored (`FT-05`). |

---

## 4. Epistemic Tiering (`T1–T5` Local Convention)

Adopting the clarification in `research/PROPOSAL_AUDIT.md`, these five provenance codes are **project-local metadata tags** (not universal hierarchies of empirical truth):

- **`[T1-OBS]` Direct Operational Telemetry:** Timestamped census logs or sensor feeds (`NIST NVD 2.0`, `CISA KEV`, `arXiv` monthly CSV, `DTCC T+1` clearing fails, `LBNL Queued Up` filing logs).
- **`[T2-HIS]` Harmonized Historical Series:** Peer-reviewed macroeconomic or historical demographic compilations (`Maddison Project 2023`, `OWID / HYDE 3.3`, `Energy Institute / Smil`, `UCDP / COW` where verified).
- **`[T3-ARC]` Archival / Institutional Proxies:** Catalogue counts or periodic institutional indices (`USTC` print editions, `V-Dem v16`, `ITU ICT` subscriptions, `WVS` wave items) requiring survivorship/reporting caveats.
- **`[T4-MOD]` Model-Derived / Thermodynamic Estimates:** Parameters inferred via physical equations or statistical calibration (Kingman $G/G/1$ variance indices, Hopfield $\eta_N$ bounds, Panov log-linear fits).
- **`[T5-INT]` Qualitative Interpretive / Projected:** Structured comparative coding (`CODEBOOK_RUBRIC.md`) and future scenario baselines (`UN WPP 2024` projections flagged `is_projection: true`).

---

## 5. Strict Measurement Hygiene Rules

1. **Train-Only Scaling (Anti-Leakage Rule):** In any held-out out-of-sample test (`Pilot 2` arXiv `2012-01..2022-11` -> `2022-12..2026-11`), means, variances, and trends are estimated strictly on the training slice and applied frozen to the evaluation slice. Full-period scaling is permitted *only* for descriptive visualization with explicit disclosure (`PROPOSAL_AUDIT.md`).
2. **Stock–Flow Consistency:** Never divide an unaligned stock by an incompatible flow. Ratios are valid only when the denominator clears the exact numerator stock (e.g., `Active Unanalyzed Queue / Annual Clearance Rate = Mean Implied Clearance Wait Time in Years`).
3. **Generational Fold-Change Reference (`25–30 yr`):** Multi-decade fold-change sensitivity windows (`25–30 yr`) may be used as a comparative macro-historical smoothing benchmark, *not* as a fixed universal law, and raw original units must always be preserved alongside derived ratios.
4. **Strict Non-Imputation (`NA` Gap Discipline):** Missing periods, anti-bot blocked series (`CERL ISTC`), or uncollected indicators must remain `NA` in CSV schemas with explicit gap explanations (`no_record`, `censored`, `access_restricted`). Never zero-fill missing observations.

---

## 6. Dataset Ingestion Status Audit (As of 2026-12-17 UTC)

- **Ingested & Audited (`data/`):** `NIST NVD 2.0 (2019–2026)`, `CISA KEV (v2026.12.16)`, `arXiv Monthly Submissions (1991–2026)`, `OpenAlex Works & Retractions (2000–2026)`, `OWID / HYDE 3.3 / UN WPP 2024 Population`, `Maddison Project Database 2023 (Global Benchmark)`, `Energy Institute Primary Energy`, `Panov 20-Transition Table`.
- **Audited Documentation Only (NOT Downloaded / NOT Bundled):** `Correlates of War (COW)` (commercial/redistribution restricted), `World Values Survey (WVS) Wave 7` (registration & non-redistribution), `USTC` (TDM/scraping prohibited without written St Andrews approval), `ITU DataHub` (HTTP 403 on DataHub country tables), `V-Dem v16` (`CC BY-SA` documentation verified), `LBNL Queued Up` (documentation audited; raw Excel ingestion queued).
- **Unaudited Leads (No Quantitative Claims Made):** `Clio Infra`, historical rail/telegraph abstracts, `IEA` country tables.
