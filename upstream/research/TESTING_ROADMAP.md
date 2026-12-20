# Empirical testing roadmap

## Status

This is a proposed sequence for turning the exploratory question into
testable work. It is not a preregistration, completed case selection, analysis
or empirical result. No candidate domain is approved by being listed here.
The first task is a feasibility audit; do not choose a case only because its
story appears to fit.

## Stage 0 — Resolve the research object

For each candidate, state:

- what the system is and what is outside its boundary;
- the unit of analysis and observation interval;
- the expansion or workload process;
- the exact coordination task and observable capacity;
- the independent strain outcome;
- the mechanism, expected ordering and plausible lag;
- the scope conditions and strongest competing explanations.

If these cannot be stated without using the outcome to define the predictor,
the candidate is not ready for a confirmatory test.

## Stage 1 — Feasibility audit

Before full-text case selection or modeling, create a compact data inventory:

| Requirement | Minimum evidence to proceed |
| --- | --- |
| Workload or demand | A time series or repeated observations with a defensible unit and source |
| Response capacity | Directly observed throughput, staffing, resources or performance—not only a formal mandate |
| Timing | Comparable event, decision, verification or resolution timestamps |
| Outcome | Independently defined backlog, error, delay, failure, loss or recovery measure |
| Architecture | At least one observable measure of coupling, modularity, redundancy or governance arrangement |
| Context | A limited, theory-based set of confounders and data on major regime changes |
| Provenance | Versioned sources, access terms, units, coverage and transformations |
| Comparison | Variation over time, across units, or against a credible baseline |

Record which fields are missing, selectively observed or non-comparable. Do
not convert a failed feasibility audit into an improvised proxy without
documenting and evaluating the new measurement choice.

## Stage 2 — Candidate domains

Use the following as a search portfolio, not a ranked list of established
cases:

1. **Financial transaction and supervisory systems.** Potentially informative
   about fast transactions, verification and cross-institution links.
   Challenges include proprietary network data, strategic behavior, changing
   regulation and confounding by common shocks.
2. **Public health surveillance and response.** Separates hazard transmission,
   detection, verification, decision and implementation. Challenges include
   changing tests and reporting, policy endogeneity, behavior, clinical
   capacity and non-independent policy choices.
3. **Electricity or other critical infrastructure operations.** Offers
   physical constraints and short control loops, useful for distinguishing
   automated operational capacity from slow institutional adaptation.
   Challenges include restricted operational data and strong engineered
   protections that may make it unlike broader governance systems.
4. **Transboundary resource governance.** Makes institutional boundaries,
   nested authority and polycentric arrangements visible. Challenges include
   long time scales, difficult counterfactuals and uneven monitoring.
5. **Historical communications and administration.** Tests whether a new
   transmission technology changed the timing of information and decisions.
   Challenges include sparse records, non-comparable archival survival,
   endogenous technology adoption and uncertain event timing.

Select one pilot only after checking that its data satisfy Stage 1. A
contemporary repeated-unit case is likely easier to measure first than a
1450–2035 cross-era composite. Historical comparison can follow as a separate
design, with its own constructs and evidential limits.

## Stage 3 — Pre-analysis specification

For the chosen case, register or date-stamp before confirmatory outcome
analysis:

- primary estimand or predictive target;
- predictor, moderator, outcome and unit definitions;
- inclusion/exclusion rules and observation window;
- expected direction, lag and effect range considered meaningful;
- missing-data and measurement-error treatment;
- baseline model, alternatives and comparison strategy;
- primary metric and uncertainty procedure;
- robustness checks and conditions that would count against the claim;
- exploratory versus confirmatory analyses.

Do not treat registration as a substitute for a credible design. If data were
already inspected, disclose that and classify resulting hypotheses
appropriately.

## Stage 4 — Start with transparent measures

Where inputs and service outputs are countable, homogeneous and observed over
the same interval, a process-specific workload ratio can be considered:

\[
\rho_t = \frac{\text{arrival rate of eligible work in interval }t}
{\text{verified completion rate for that work in interval }t}.
\]

This is only a candidate workload measure. It is meaningful only if
“arrival,” “eligible,” “verified completion,” interval, case mix and service
quality are defined consistently. It is not the README friction ratio and
does not have a universal threshold. Queueing models may help derive
case-specific predictions; their assumptions must be checked against the
process.

Also retain the observed backlog, age distribution, error rate and resolution
time separately. A ratio can hide whether a change came from demand,
throughput or quality. If valid rates cannot be constructed, report the
components rather than forcing a composite.

For a deadline-sensitive process, separately measure response-cycle duration
and a defensible time-to-impact or decision deadline. Treat any normalized
comparison as case-specific and test sensitivity to alternative endpoints.

## Stage 5 — Design and analysis

Start with source audits, plots, descriptive summaries and distributional
checks. Then use a design appropriate to the case, for example:

- repeated observations within units, with unit and time structure accounted
  for;
- event studies or interrupted time series only when timing and comparison
  assumptions are credible;
- matched comparisons where selection can be addressed and overlap exists;
- network analysis when ties and exposure are measured, not inferred from
  labels alone;
- process or queueing models where event-arrival and service assumptions fit;
- historical process tracing for mechanism evidence, without implying
  population-level estimation from a few cases.

For each design, address confounding, reverse causality, selection, common
shocks, changing definitions, spillovers, measurement error and policy
responses. Do not control mechanically for variables that may be mediators or
post-treatment outcomes.

Compare a baseline without the proposed mismatch with domain-appropriate
alternatives. Evaluate predictive improvement out of sample when the data
support it. A fitted narrative or in-sample association is not verification.

## Stage 6 — Robustness and decision rules

Before analysis, define:

- reasonable alternative measures of workload, capacity and strain;
- lag windows and why they are plausible;
- checks for pre-existing trends and reverse ordering;
- treatment of outliers, missingness and recording changes;
- negative-control outcomes or exposures where defensible;
- sensitivity to major confounders and measurement uncertainty;
- which effect sizes would matter and what precision is needed to rule them
  in or out.

Support for one bounded mechanism requires a reliable, distinguishable result
under its specified conditions, not merely a positive coefficient or a
threshold crossing. A null result is informative when the design is precise
enough to exclude meaningful effects. Mixed results should narrow the claim
by domain or mechanism rather than being averaged into a universal verdict.

## Stage 7 — Cross-domain comparison

Only after separate case studies have defensible constructs should the project
ask whether mechanisms recur across domains or eras. Compare mechanism
patterns and boundary conditions first. Do not pool unlike indicators into
one century-spanning score. State which constructs are genuinely invariant
and where historical comparison is analogical rather than measurement
equivalence.

## Deliverables for the first pilot

1. A completed feasibility table with source links and known gaps.
2. A case boundary, causal diagram and testable mechanism statement.
3. A dated analysis plan and an updated measurement register.
4. A source/data provenance log and reproducible transformation plan.
5. Results including negative, mixed and sensitivity findings.

The pilot succeeds as research even if it rejects the proposed mechanism,
provided the question, measures and decision rules were credible.
