# Research task backlog

## Status and source

This backlog captures suggestions in the user-provided “Pasted text #1”.
Those suggestions are leads to investigate, not verified claims, approved
methods, or changes to the project's research direction. The attachment was
read in full. Tasks are also tracked in the active session todo list.

The initial triage confirmed a useful issue already recorded in the README:
the candidate friction ratio places institutional latency in the denominator,
which reverses the verbal interpretation if larger latency means slower
adaptation. Other claims and recommendations below remain open until checked
against primary sources, data documentation, and method-specific assumptions.

## Priority tasks

### 1. Verify literature claims and assess novelty

- [x] Verify unresolved initial citations (Hayek 1945 AER 35(4): 519–530, JSTOR
  `1809376`) and extract core arguments and limitations for Haldane & May
  (2011).
- [x] Map prior-art overlaps across Tainter (1988), Turchin (SDT), Ashby (1956),
  Simon (1962), Perrow (1984), and Garicano (2000) in
  `CRITICAL_CHALLENGES_AND_EXPANSION.md`.
- [x] Narrow the surviving novelty claim: discard generic "growth outpaces
  institutions" and test **verification triage collapse under overload**.
- [ ] Complete full-text primary extraction for Deaton (2010), Ostrom (2010),
  and Garicano (2000) beyond abstracts and secondary syntheses.
- **Do not assume:** a table of famous authors establishes a coherent
  literature review or proves that a proposed construct is new.

### 2. Audit equations, constructs, and thresholds

- [x] Formally disprove compensability in the draft friction ratio \(F\) and
  disprove universal `0.70–0.85` queue utilization cutoffs via Kingman's
  \(G/G/1\) variance term (`CRITICAL_CHALLENGES_AND_EXPANSION.md`).
- [x] Document Perrow's redundancy trap as a formal counter-mechanism showing
  buffers are non-monotonic without modular decoupling.
- [x] Operationalize the narrowed **verification triage collapse** vector
  (arrival rate, verified throughput, backlog age, triage-drop rate, downstream
  failure) for the NIST NVD + CISA KEV pilot (`models/EMPIRICAL_PILOT_RESULTS.md`).
- [x] Review energy-verification coupling via Hopfield (1974), McKeithan (1995),
  and Thermodynamic Uncertainty Relations (`research/CROSS_DOMAIN_FRONTIERS.md`,
  Pilot 4), disproving mutual compensability in draft $F$.
- **Do not assume:** dimensional cleanliness alone proves construct validity,
  causality, or a critical threshold.

### 3. Audit measurement, uncertainty, and data provenance

- [ ] Assess the suggested T1–T5 evidence tiers and adapt them only if they
  improve source provenance and uncertainty reporting.
- [ ] Review the proposed variable schema, stock/flow matching, normalization,
  cross-era transformations, missing-data flags, and uncertainty propagation.
- [ ] Distinguish forecast leakage from descriptive full-period scaling:
  fit preprocessing on training data for held-out prediction, but do not
  impose a blanket prohibition on descriptive normalization without
  explaining the inferential risk.
- [ ] Check stock/flow ratios for meaningful units and interpretation;
  some, such as a compatible backlog-to-clearance rate, produce a meaningful
  duration.
- [ ] Test whether historical variables can be operationalized without
  hindsight-coded onset dates or outcomes.
- [ ] Audit each candidate data family by source, version, coverage, units,
  access, redistribution terms, licensing, and known reconstruction error
  before downloading or incorporating it.
- **Initial recheck:** official documentation states that MPD 2023 covers 169
  countries through 2022 and is CC BY 4.0 with specific attribution
  requirements; UCDP's download center states CC BY 4.0 with dataset-specific
  citations; COW prohibits commercial use and redistribution without written
  permission. WVS Wave 7 is a 2017–2022 set of 64 country/society surveys with
  registration and a non-redistribution licence; ITU's official page links
  global/regional ICT series through 2026, but its DataHub and data-specific
  reuse terms were not accessible. Neither source directly measures
  verification capacity. See `DATA_SOURCE_AUDIT.md`; these checks do not
  approve a particular variable or dataset for use.
- [ ] Keep source data, derived data, codebooks, and scripts traceable; do not
  silently impute, standardize across future observations, or treat missing as
  zero.
- **Do not assume:** a named repository or database is current, comparable,
  open-licensed, or suitable for every variable in every era.

### 4. Test historical cases and counter-cases

- [ ] Independently source and date the proposed print-era, industrial,
  financial, geopolitical, and digital episodes.
- [x] Incorporate Adrian Johns (1998) vs. Eisenstein (1979) and Rubin (2014)
  spatial-confounding critiques against naive print-velocity determinism.
- [x] Document Tokugawa Japan (1603–1867; Berry 2006, Kornicki 1998) as a
  historical counter-case showing massive print/literacy growth with >250 years
  of political stability.
- [x] Balance the 1648 "Westphalian sovereignty" debate with Osiander (2001),
  Croxton (1999), and Philpott (2001).
- [x] Add DTCC T+1 settlement (May 2024) as a contemporary falsifying
  counter-example where halving time-to-impact did not cause strain due to
  pre-deadline verification automation.
- [x] Assemble quantitative pilot datasets for NIST NVD + CISA KEV (2019–2026),
  arXiv (1991–2026), and OpenAlex retractions (2000–2026) under Stage 3
  pre-analysis specifications (`data/fetch_empirical_pilots.mjs`,
  `models/run_empirical_tests.mjs`); LBNL *Queued Up* remains scoped for future
  interconnection-queue ingestion.
- **Print / Cross-Era Scope Note:** Also remember **timeline root is 1**
  (one continuous shared historical/empirical timeline), but the **viewpoints and
  each domain's research are different**, so remain rigorously open-minded on
  **all effects produced**—including stabilizing institutional adaptations,
  pre-deadline automation, selective express-lane triage, delayed policy breaks,
  and null results—rather than forcing every window to confirm strain.
- **Do not assume:** an example is a counter-case because it is described as
  stable, or a crisis because it is historically prominent.

### 5. Evaluate rival explanations and falsification rules

- [ ] Compare the proposed null and rival explanations (energy/climate,
  demographic/fiscal, technological-financial, geopolitical, and exogenous
  shock) with domain-appropriate sources and measurable predictions.
- [ ] Review each proposed F1–F7 “kill condition” for construct validity,
  sample size, uncertainty, power, and pre-specification.
- [ ] Replace arbitrary case counts, date-window shifts, statistical cutoffs,
  and “non-significant means false” rules with effect ranges and
  design-specific decision criteria.
- [ ] Distinguish predictive precedence, causal identification, interaction
  effects, robustness, measurement reliability, and incremental value.
- [x] Maintain a failed-tests ledger (`models/FAILED_TESTS_LEDGER.md`) recording
  null, reversed, artifact-confounded, and disconfirming empirical results (`FT-01`
  through `FT-06`) rather than pruning them.
- **Do not assume:** Granger precedence establishes causality, a factor
  analysis validates constructs, or one composite score can fairly represent
  every competing theory.

### 6. Assess the proposed analysis methods

- [ ] Determine whether the eventual case count and coding support QCA and
  whether calibration, necessity/sufficiency, and limited diversity are
  defensible.
- [ ] Assess competing-risk event-history models only if event definitions,
  risk sets, timing, covariates, and event counts support them; regularization
  cannot repair invalid or sparse measures.
- [ ] Permit simulation only after specifying and validating a model, its
  parameter uncertainty, and a reason simulation answers a question the
  simpler analyses cannot.
- [ ] Evaluate leave-one-era-out validation against era count, measurement
  invariance, and dependence between periods; three broad eras cannot by
  themselves establish universal cross-era generalization.
- [ ] Assess time-series stationarity, structural breaks, common trends, and
  sample length before selecting unit-root or cointegration tests.
- [ ] Use global sensitivity analysis only with justified input distributions
  and a defined model; use DAGs and sensitivity metrics only when their
  assumptions fit the design.
- **Do not assume:** E-values apply to every estimand or design, or that
  methods named in a proposal are automatically appropriate.

### 7. Scope prospective scenarios cautiously

- [ ] Treat 2026–2031 scenario archetypes as exploratory scenarios, not
  forecasts or statements about current trends.
- [ ] For any prospective monitoring, define an observable indicator, source,
  baseline, update cadence, uncertainty, and disconfirmation criterion before
  observing the result.
- [ ] Resolve the overlap among the 1970–2026 historical window, the
  2026–2035 scenario window, and a 2026–2031 monitoring period; record an
  exact start date and identify which 2026 observations are already known.
- [ ] Test whether the proposed 2029 disconfirmation triggers are measurable,
  non-arbitrary, and distinct from the outcomes being explained.
- [ ] Avoid assigning likelihoods or a preferred scenario without an
  evidence-based forecasting design.

### 8. Review repository and administration suggestions

- [ ] Consider proposed additions such as a full literature synthesis,
  preregistration, failed-tests ledger, coding rubric, and register schema
  after their prerequisites exist.
- [ ] Review citation metadata and licensing fields against their standards;
  preserve the separate code and research-material licences.
- [ ] Make milestone, issue, release, or GitHub-write changes only when
  repository access and project governance support them.
- **Do not assume:** administrative gates, file names, or a suggested GitHub
  workflow improve the research unless they solve a real reproducibility or
  coordination need.

## Completion rule

Mark a task complete only after recording sources, verification level,
important disagreement or uncertainty, and the resulting change (or reason
for not changing the research). A bibliography or list of candidate datasets
is not, by itself, a completed review or data audit.
