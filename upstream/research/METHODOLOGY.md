# Methodology

## Status

This document defines a research workflow, not a completed study. No data have
been analyzed and no empirical result is claimed here. The workflow is intended
to reduce retrospective fitting and to make revisions auditable.

## 1. Specify the claim

Before selecting outcome data for a confirmatory test, document:

- the system and unit of analysis;
- the scale or reach dimension being studied;
- coordination, verification and institutional mechanisms that could link
  expansion to strain;
- the strain outcome and its measurement;
- the expected time ordering and plausible lag;
- scope conditions, exclusions and the period of observation;
- at least one credible competing explanation and one null model.

Distinguish a general exploratory question from a confirmatory prediction.
Record hypotheses, exclusions, transformations and analysis choices in a
dated protocol before testing when feasible. Label analyses made after seeing
outcomes as exploratory.

## 2. Review evidence and select cases

Use the protocol in `LITERATURE_REVIEW_PROTOCOL.md` to search and screen
research. Select cases using stated criteria rather than choosing only
well-known crises or apparent successes. Include cases with expansion but no
observed strain, and cases of strain without the proposed expansion where
evidence permits.

For historical comparison, state what is being held comparable and what
cannot be harmonized. Do not treat calendar-period labels as equivalent
observations or presume that records have comparable coverage.

## 3. Operationalize constructs

Maintain one record per proposed measure in `MEASUREMENT_REGISTER.csv`.
Document the construct, indicator, unit, source, temporal and spatial
coverage, transformations, uncertainty, missingness and known validity
limitations. Keep raw observations separate from derived measures.

Do not combine indicators into a composite score until the construct,
direction, normalization, weighting and validation procedure are justified.
Check whether a candidate measure is an input, mechanism, outcome, confounder
or proxy; avoid using the same evidence to define both the proposed gap and
the outcome it is meant to explain.

## 4. Gather and preserve data

Follow `data/README.md`. Retain source-level provenance, retrieval dates,
versions, licences, units and transformation history. Record missing or
inaccessible observations rather than silently imputing or substituting
values. Document any estimation or imputation and report sensitivity to it.

Assess measurement error, changing definitions, survivorship and archival
selection. A missing historical record is not evidence that an event did not
occur.

## 5. Analyze alternatives

Begin with descriptive summaries and data-quality checks. Use analysis methods
appropriate to the measurement level, time structure and sample size. Do not
interpret correlation as causation without a design that supports causal
identification and explicit treatment of confounding, reverse causality and
selection.

Evaluate the proposed explanation against:

- a null model that does not assume the hypothesized gap;
- plausible domain-specific explanations;
- relevant baseline or trend models;
- alternative measures and defensible lag specifications.

Choose evaluation criteria before comparing predictive performance where
feasible. Use held-out cases, periods or other out-of-sample strategies when
the amount and structure of evidence permit. State when they do not.

## 6. Treat the candidate friction ratio cautiously

The README gives an initial candidate expression,
\(F = (V \cdot S_{\text{norm}})/(I \cdot E_{\text{buffer}} \cdot T)\).
It is a research prompt, not a validated index. Before any calculation,
specify every variable, its unit, direction, time basis, normalization and
evidence. Check dimensional consistency and whether the expression's
mathematical direction matches the verbal meaning of each construct. In
particular, latency, capacity and buffer measures must not be substituted for
one another or assigned directions by convenience.

The suggested \(F > 1\) threshold has no established scientific status. Do not
use it to label a system as safe, unstable or in transition without independent
theoretical and empirical justification. The ratio may be revised or rejected.

## 7. Uncertainty, robustness and reporting

Report uncertainty intervals or other suitable uncertainty summaries, data
limitations, alternative operationalizations and sensitivity analyses.
Distinguish robust findings from results that depend on a particular
definition, source or modeling choice. Explain null, mixed and contradictory
results without redefining the hypothesis after the fact.

Release code, derived data and analysis materials when lawful and safe.
Document non-releasable materials and provide reproducible descriptions where
possible. Follow the policies in `data/README.md`, `references/README.md` and
`models/README.md`.

---

## 8. Gate 5: Comparative Case & Mandatory Counter-Case Matrix

In alignment with `research/TASKS.md` (Section 4) and `research/PROPOSAL_AUDIT.md`, cross-era analysis **must not** cherry-pick famous collapses. Every study era pairs high-strain episodes against stabilizing counter-cases governed under unified timeline root `1`—checking whether institutional pre-verification, polycentric autonomy, or spatial confounding explain divergent outcomes:

| Era Window | High-Strain / Bifurcation Episodes | Mandatory Stabilizing Counter-Cases | Primary Observational Variable | Critical Methodological Caution |
| --- | --- | --- | --- | --- |
| **Era 1: 1450–1648**<br>*(Print & Institutional Change)* | Reformation print pamhpleteering + Imperial fragmentation leading into the Thirty Years' War; early modern heresy/censorship conflicts. | **Tokugawa Japan (1603–1867)** (massive woodblock literacy & >250 yrs domestic stability; Berry 2006 / Kornicki 1998); **Dutch Republic** polycentric urban printing & provincial Estates; **16th-century high-growth press cities** (Dittmar 2011: `+60%` city growth). | `[T3-ARC]`/`[T5-INT]` coded institutional gates (`CODEBOOK_RUBRIC.md`) vs. `[T2-HIS]` conflict/economic proxies. | Spatial confounding (`Mainz` vs. `Wittenberg`, Rubin 2014); 1648 "Westphalian sovereignty" debate (Osiander 2001 vs. Philpott 2001); USTC TDM restrictions. |
| **Era 2: 1840–1945**<br>*(Industrial & Telegram Networks)* | 1848–1914 Alliance mobilization rigidity ("cult of the offensive"), 1929–1933 credit-clearing breakdown, interwar gold-standard rigidity. | **Britain (1870–1913)** administrative & central-bank lender-of-last-resort scaling; **Swiss Federalism** & **Nordic Tripartite Labor Compacts (1930s)** polycentric bargaining institutions. | Rail/telegraph expansion proxies paired with institutional settlement/bargaining cadence. | Archival macro series (Maddison 2023) measure GDP scale, not verification throughput; avoid conflating wartime shocks with endogenous coordination collapse. |
| **Era 3: 1970–2026**<br>*(Digital, AI & Operational Queues)* | **NIST NVD + CISA KEV (2019–2026)** (`60.63%` unanalyzed, `OR = 46.0×` dual-track split); **arXiv Post-LLM Surge** (`+131,854` excess papers, `FT-04` policy lag); **OpenAlex 1–4 yr Retraction Lag** (`FT-05`); **LBNL Grid Queues** (`55 mo` wait); **LEO Orbital** (`~355k` maneuvers/yr). | **DTCC T+1 Clearing (May 2024)** (`94.55%` pre-affirmation -> `1.90%` lower fail rate, `FT-06`); **Y2K Remediation (1998–2000)** proactive global code verification; **TCP/IP & TLS Protocol Governance** modular decentralized standards; **Singapore / Estonia / Nordic Digital ID** federated verification. | `[T1-OBS]` timestamped operational telemetry ($\lambda$, $\mu$, backlog %, fail rate, `OR`). | Partial 2026 data exclusions (`2026-12`); distinguish engineered automated utilities (`DTCC`, `TLS`) from human-heavy vetting queues (`NVD`, `OpenAlex`). |

---

## 9. Gates 7–8: Three-Rung Modeling Ladder & Validation Suite

Empirical testing moves sequentially up a three-rung analytical ladder—never jumping directly to parameter-heavy simulation before simpler identification checks pass:

1. **Rung 1 — Crisp/Fuzzy-Set QCA (Qualitative Comparative Analysis):**
   Applied strictly to small-$N$ comparative historical or organizational panels when case boundaries and `CODEBOOK_RUBRIC.md` anchors are satisfied. Evaluates whether combinations of high arrival pressure ($\rho_v > 1$), tight Perrow coupling ($1 - \mathcal{M}$), and weak upstream pre-verification form **sufficient/necessary pathways** across counter-cases without claiming global statistical generalization (`PROPOSAL_AUDIT.md`).
2. **Rung 2 — Competing-Risks Survival & Interrupted Time-Series Models:**
   Applied to rich timestamped workflows (`NVD` CVE resolution/deferral states, `LBNL` queue completion vs. withdrawal, `arXiv` Oct 2026 structural-break window). Models time-to-verified-clearance alongside competing failure/abandonment hazards (`Analyzed` vs. `Deferred` vs. `Withdrawn`), paired directly against $M_0$–$M_5$ baselines.
3. **Rung 3 — Dynamical Simulation & Global Sensitivity (`engine/dual_spiral_engine.mjs`):**
   Permitted *only* after structural equations are grounded by Rung 1–2 checks (`Hopfield` proofreading $\tau_N$, `Kingman` $G/G/1$ variance, `Perrow` modularity). Propagates multi-year `2026–2046` phase-space trajectories and computes Pareto-minimal engineering fixes.

### Mandatory Validation & Sensitivity Suite (Gate 8)

1. **Stationarity & First-Difference De-Trending:** On longitudinal series (`NVD`, `arXiv`, `OpenAlex`, demographic/energy baselines), run first-difference ($\Delta y_t$ vs. $\Delta x_t$) and unit-root diagnostics alongside levels so monotonic historical growth cannot produce spurious $R^2$ correlations (`F6`).
2. **Leave-One-Era-Out (`LOEO`) Cross-Validation:** Verify parameter sign stability (`tau_adapt / tau_prop` and $\rho_v$ saturation directions) when each historical era (`1450–1648`, `1840–1945`, `1970–2026`) is held out—while explicitly noting that $K=3$ macro-eras cannot alone prove universal social laws (`PROPOSAL_AUDIT.md` lines 220–222).
3. **Global Parameter Sensitivity (Morris / Sobol Screening):** Sweep core engine parameters (`arrivalGrowthPct`, `preverifyShare`, `modularity`, `proofreadSteps`, `auditLagYears`) across empirically justified support bounds to quantify first-order ($S_i$) vs. total interaction sensitivity on `backlogSharePct` and `cascadeRisk`.
4. **DAGs & VanderWeele–Ding E-Values (Observational Estimands):** For non-experimental contrasts (`NVD` non-KEV vs. KEV `OR = 46.0×`, `95% CI [26.3, 80.5]`), construct explicit causal DAGs separating confounders (e.g., CNA publisher pre-scoring priority) from mediators, and report **E-values** ($E = OR + \sqrt{OR \cdot (OR - 1)}$) showing the minimum unmeasured confounder strength required to explain away the observed prioritization wedge.

