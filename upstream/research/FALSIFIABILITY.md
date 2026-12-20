# Falsifiability and competing explanations

## Purpose

The working proposition must be exposed to observations that could count
against it. This framework is prospective guidance, not a report of completed
tests. It does not treat the absence of one predicted pattern as proof that
every possible version of the idea is false; it requires scope and predictions
to be specified tightly enough that revisions remain accountable.

## Testable form

For a defined system and period, specify in advance:

1. an observable measure of expansion in a stated scale or reach dimension;
2. an independently defined measure of coordination, verification or
   institutional adaptation capacity;
3. a measurable strain outcome;
4. the expected ordering and lag between expansion, a capacity gap and strain;
5. conditions under which the relationship should or should not be expected;
6. competing explanations, comparison cases and criteria for evaluation.

The hypothesis does not predict that every expansion produces strain. It does
predict that, within stated scope conditions, a specified increase in the gap
should be associated with an observable change in the specified outcome, after
the analysis addresses relevant alternatives.

## Evidence that would count against the proposition

Evidence should lead to rejection or substantial narrowing of a specified
version when one or more of the following hold under a credible design:

- the proposed gap does not precede or predict the defined strain outcome in
  cases where the pre-specified mechanism and scope conditions apply;
- cases with a larger measured gap do not show more of the defined outcome
  than suitable comparisons, and uncertainty excludes effects considered
  meaningful in the protocol;
- the outcome reliably precedes the proposed gap, contradicting the proposed
  temporal mechanism;
- the relationship disappears under reasonable, independently justified
  operationalizations or is driven by measurement artifacts;
- credible competing explanations account for the observations as well or
  better, with no distinct explanatory or predictive contribution from the
  proposed mechanism;
- out-of-sample tests fail to generalize where generalization was claimed;
- apparent support is confined to selected crises, while relevant negative
  cases contradict the predicted pattern.

The protocol must define what effect size would be substantively meaningful
for its case. A non-significant result alone is not evidence of no effect;
precision, measurement quality, statistical power and design limitations must
be considered.

## Competing explanations to consider

The relevant alternatives depend on the case, but may include:

- changes in resource scarcity, energy constraints or environmental shocks;
- conflict, coercion or strategic behavior independent of coordination
  capacity;
- economic incentives, inequality, market structure or distributional
  conflict;
- technological change affecting the outcome through a pathway other than
  coordination strain;
- institutional quality, legitimacy or prior state capacity;
- demographic change, urbanization or population scale;
- selection effects, reporting changes, archival survival or measurement
  artifacts;
- common trends, reverse causality or other omitted causes.

This list is not exhaustive. Researchers should justify case-specific
alternatives rather than treating this list as a fixed set of controls.

## Null models and comparison design

At minimum, compare against a model that does not include the hypothesized
capacity gap. Where data allow, use baselines that account for relevant
trends, seasonality or domain-specific mechanisms. State why each comparator
is credible and what it can establish.

Choose comparison cases and periods using transparent criteria. Seek
variation in both the putative gap and the outcome. Avoid selecting only
episodes that already appear to fit the proposition. Where possible, reserve
cases or periods for out-of-sample evaluation.

## Decision and revision rules

Before confirmatory evaluation, record the predicted direction, meaningful
effect range, uncertainty criteria, exclusions, alternative measures and
conditions for revising the claim. Report deviations from that plan. Separate
exploratory findings from confirmatory results and do not adjust thresholds
after observing outcomes without labeling the analysis exploratory.

The candidate friction ratio and any threshold such as \(F > 1\) are not
validated. A test of the broader proposition must not be declared successful
solely because a constructed score crosses an arbitrary cutoff. The expression
may be revised or rejected if its components cannot be measured coherently,
its dimensions or directions are inconsistent, or it provides no testable
value beyond simpler measures.

## Reporting outcomes

For every study, report the tested version of the claim, data coverage,
measurement limits, uncertainty, alternatives, sensitivity checks and
contradictory evidence. Classify results as supportive, mixed, inconclusive
or disconfirming relative to the pre-stated test; do not use these labels as
claims of universal proof. Publish negative and inconclusive results where
possible in `research/FAILED_TESTS.md` and `models/FAILED_TESTS_LEDGER.md`.

---

## Gate 6: Benchmark Model Suite ($M_0$–$M_5$ vs. $M_{DS}$)

Every bounded quantitative test evaluates the active **Dual-Spiral Non-Compensating Stress Vector** ($M_{DS}: \mathbf{\Sigma}(t) = (R_{\text{time}}, \rho_v, \phi_E)$ conditioned on $T$, with $N$-step proofreading latency $\tau_N$ and Perrow modularity $\mathcal{M}$) against six domain-specific null and rival baselines:

| Model | Theoretical Family | Operational Predictors | Key Falsifying Contrast Against $M_{DS}$ |
| --- | --- | --- | --- |
| **$M_0$** | Secular Trend / Random-Walk Null | ARIMA / log-linear extrapolation trained strictly on pre-shock window (`2012-01..2022-11` for arXiv; `2019–2023` for NVD). | If $M_0$ matches out-of-sample backlog or submission error within cross-validated prediction uncertainty, velocity decoupling adds no value (`FT-04` 60-day arXiv policy lag check). |
| **$M_1$** | Thermodynamic / Energy Exhaustion (Tainter, Smil, Hall) | EROI, primary energy headroom, maintenance cost fraction $\phi_E$ alone. | Predicts uniform slowing when energy tightens; fails where high-energy/high-throughput systems (`NVD 2026` `+63.2%` output) still build `60.63%` triage backlogs (`Pilot 1`, `Pilot 4`). |
| **$M_2$** | Structural-Demographic & Fiscal (Turchin SDT, Goldstone) | Real wages, youth cohort pressure, elite-overproduction proxy, fiscal ratio. | Explains slow multi-decade biological/political transitions; misses computational/informational substrate divergence (`Pilot 6`: `20.2×` CVE-to-population gap). |
| **$M_3$** | Technological-Financial Cycles (Perez, Minsky, Haldane–May) | Credit leverage, settlement compression, network contagion density. | Predicts synchronized crashes on speed compression; disconfirmed when pre-trade affirmation (`94.55%`, `DTCC T+1`, `FT-06`) stabilizes settlement despite halving deadlines. |
| **$M_4$** | Geopolitical & Exogenous Shock (COW, Parker Climate) | Conflict contagion, exogenous supply/climate disruptions, `2024` staff freeze (`M0b`). | Cannot account for ongoing surge saturation when capacity actually grew (`FT-03`: NVD `+63.2%` verified increase). |
| **$M_5$** | Hierarchical Queue / Requisite Variety Only (Ashby, Garicano 2000, Simple Kingman) | Homogeneous linear arrival-service mismatch without dual-track triage, $\mathcal{M}$-cascade, or Hopfield $N$-latency. | Predicts symmetric FIFO delays across all items; falsified by `OR = 46.0×` priority split (`KEV 1.92%` vs. `non-KEV 48.42%`, `FT-02`). |

---

## Pre-Registered Kill Conditions (`F1–F7`)

Per `research/PROPOSAL_AUDIT.md`, no mechanical threshold (such as raw $p < 0.05$, fixed $\Delta\text{AIC} < 2$, or standalone $\kappa < 0.60$) overrides statistical precision, power, or construct validity. The criteria below operationalize how negative outcomes force model retirement or scope narrowing:

| Rule | Kill Condition | Quantitative Decision & Precision Guardrail | Ledger Disposition |
| --- | --- | --- | --- |
| **F1** | **Construct Incoherence / Sign Error** | Predictor direction reverses substantive mechanism or forces illegal algebraic compensability between energy ($E$) and verification time ($I$/$N$). | Retire equation (`FT-01`: Legacy $F$ retired; replaced with Candidate A/B/C stress vector). |
| **F2** | **Reversed Temporal Ordering** | Strain outcome consistently precedes $\rho_v > 1$ or $R_{\text{time}} > 1$ shifts across credible longitudinal units beyond pre-specified lag windows (with uncertainty ruling out forward lag). | Reject causal velocity claim for that domain; inspect common shocks / reporting bias. |
| **F3** | **Null Additive Interaction** | Adding the non-compensating verification interaction ($\rho_v \times (1-\mathcal{M})$ or $\tau_N$) adds no substantively meaningful out-of-sample reduction in weighted MAE/RMSE over simpler additive terms when design power is sufficient to exclude the pre-stated minimum effect. | Collapse interaction to additive baseline model for that workflow. |
| **F4** | **Unified Counter-Case Contradiction** | High-velocity expansion paired with pre-verified institutional buffers (`DTCC T+1`, `Tokugawa`) fails to exhibit strain under comparable independent outcome measures. | Disconfirm universal speed determinism (`FT-06`); restrict hypothesis strictly to *unverified* arrival overload. |
| **F5** | **Rival Dominance (`M0–M5` Beat `M_DS`)** | Any baseline/rival model (`M0–M5`) achieves equal or superior out-of-sample AICc / pinball loss across held-out splits with confidence bounds excluding a meaningful $M_{DS}$ advantage (`Trigger D-2029-D`). | Publish loss in `FAILED_TESTS_LEDGER.md`; demote $M_{DS}$ mechanism in that domain. |
| **F6** | **Measurement Artifact Collapse** | Correlation vanishes upon switching from right-censored levels (`publication_year` retractions, partial months) to lagged/first-differenced series (`\Delta y_t` vs. `\Delta x_t`) or denominator-adjusted cohorts (`FT-05`). | Classify original correlation as spurious trend or censoring artifact. |
| **F7** | **Low Reliability or Era Failure (`LOEO`)** | Dual-coded `[T5-INT]` historical categories fail pre-specified reliability tolerances (e.g., Krippendorff's $\alpha < 0.67$ with persistent adjudication conflict) *or* parameter sign/direction flips across Leave-One-Era-Out folds (`1450–1648`, `1840–1945`, `1970–2026`). | Halts cross-era pooling (`TESTING_ROADMAP.md` Stage 7); confines claims strictly to within-era workflows. |

