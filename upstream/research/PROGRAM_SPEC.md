# Research Program Specification

## Status and authority

This specification makes the approved research direction operational. It
does not validate the Dual-Spiral Hypothesis, select a case, authorize a
composite score, or replace the research charter. The charter governs the
proposition and scope; the methodology, falsifiability framework and testing
roadmap govern research conduct. If wording here conflicts with those
documents, preserve the approved charter and resolve the conflict explicitly.

The project is exploratory and has not completed a systematic review or
empirical pilot. All listed mechanisms, measures and historical windows remain
candidates until their evidence gates are met.

## Need and intended users

Research materials currently span a charter, methods, measurement proposals,
source audits, literature leads and test plans. Researchers and critical
readers need to be able to trace a proposition to a measurable claim, an
appropriate source, a design and a decision rule without confusing a
candidate with a finding.

Primary users:

- **Research contributors** need repeatable source screening, construct
  definitions, provenance and analysis decisions.
- **Critical reviewers** need the strongest rival explanations, boundary
  conditions, access limits and evidence against the proposition.
- **Readers and data stewards** need transparent status, citations, terms of
  use and a clear separation between observed results and scenarios.

## Program objectives

1. Define a bounded, falsifiable mechanism rather than assume a universal
   historical law.
2. Identify cases where workload, response capacity, timing and strain can be
   observed independently.
3. Audit source definitions, versions, access, licensing, coverage and
   uncertainty before using data.
4. Compare the candidate mechanism with a null model and domain-appropriate
   rivals.
5. Report null, mixed, contradictory and inconclusive results without
   redefining the proposition after seeing outcomes.
6. Preserve enough provenance and code to reproduce permitted analyses.

## Out of scope

- Treating the Dual-Spiral Hypothesis as established or claiming novelty before
  a fair literature review.
- Producing a universal civilizational stability score, risk ranking or
  forecast from the current proposed ratio.
- Treating faster transmission, internet access, social trust, GDP, conflict
  counts or institutional rules as interchangeable measures of coordination
  capacity.
- Treating prominent crises as confirming cases or stable societies as
  counter-cases without common definitions and evidence.
- Redistributing third-party data or claiming a licence that the source owner
  has not granted.
- Presenting 2026–2035 scenario indicators as observed future facts.

## Requirements

### Research question and theory

- **R-01:** Each empirical claim must identify a system boundary, unit of
  analysis, observation interval, mechanism, expected ordering, outcome and
  scope conditions.
- **R-02:** Separate demand/workload, response capacity, adaptation, timing,
  potential moderators and outcome. Do not silently combine distinct
  constructs.
- **R-03:** For each proposed mechanism, state at least one observation that
  would count against it and compare with a relevant rival and a null model.
- **R-04:** Distinguish an exploratory observation from a confirmatory test.
  Record hypotheses, exclusions, transformations and analysis choices before
  outcome analysis where feasible.

### Evidence and data

- **R-05:** Every cited claim must link to the source actually checked and
  state whether the work was verified from metadata, abstract, full text,
  source documentation, replication or original data.
- **R-06:** Every data input must have a release/version, retrieval date,
  source URL, unit, coverage, codebook, licence/access conditions and
  transformation history.
- **R-07:** Report missingness, uncertainty, changed definitions,
  survivorship, recording practices and source limitations. Missing records
  are not zeros or proof of non-occurrence.
- **R-08:** Keep raw observations separate from derived measures; preserve
  original units and document preprocessing.
- **R-09:** Do not import data until the use and redistribution terms for the
  selected release have been checked.

### Analysis and reporting

- **R-10:** Begin with feasibility and descriptive checks. Use methods only
  when the unit, sample, temporal structure, assumptions and data support
  them.
- **R-11:** Define practical effect ranges, uncertainty procedures,
  robustness checks and decision rules for the specific design; no arbitrary
  universal cutoff is presumed.
- **R-12:** Separate descriptive, predictive, explanatory and causal claims.
  Do not describe association as causal without a defensible identification
  strategy.
- **R-13:** Report negative, mixed and inconclusive findings and explain when
  design imprecision prevents a conclusion.
- **R-14:** Release code and derived data only where permitted; document
  non-releasable inputs and reproducible alternatives.

## Evidence-state vocabulary

Use the strongest applicable status without implying more than was checked:

| Status | Minimum meaning |
| --- | --- |
| Candidate | Proposed source, construct, case or mechanism; no direct validation |
| Citation metadata checked | Author, title and publication details checked; no claim about findings |
| Abstract checked | Only the abstract-level claim is reported and attributed |
| Full text reviewed | Relevant methods, measures and findings extracted with page/section references |
| Source documentation checked | Owner's definitions, version, coverage or terms checked; no empirical validity implied |
| Data audited | The selected release and variables inspected for units, coverage, missingness and transformations |
| Reproduced | A stated result was independently recalculated from permitted data/code |
| Replicated | A new analysis tests the result using independent data or a prespecified replication design |

These are descriptive states, not a universal evidence-quality ranking.

## Research gates and acceptance

### Gate A — Review readiness

- Search and screening methods are documented.
- Major claims have source-level status and relevant contrary evidence.
- Novelty is described cautiously and against prior formulations.

### Gate B — Case feasibility

A candidate proceeds only when the Stage 1 fields in
`TESTING_ROADMAP.md` are inventoried: workload, response capacity, timing,
independent outcome, architecture, context, provenance and comparison.
Missing fields are reported; proxies do not silently substitute for direct
measures.

### Gate C — Analysis readiness

- Unit, estimand or prediction target and data inclusion rules are fixed.
- Inputs and outcome are operationally distinct.
- Baselines, rivals, uncertainty and falsification criteria are specified.
- The analysis plan is dated before confirmatory outcome analysis where
  feasible; prior data exposure is disclosed.

### Gate D — Publication readiness

- Data rights and citations are satisfied.
- Code and transformations can be followed by another researcher.
- Results, limits, negative findings and sensitivity analyses are reported.
- Wording does not exceed the design's evidence.

Passing a gate authorizes the next research activity, not a positive
conclusion.

## Traceability

| Requirement area | Governing project record |
| --- | --- |
| Scope and proposition | `CHARTER.md` and `../README.md` |
| Design conduct | `METHODOLOGY.md` |
| Disconfirmation | `FALSIFIABILITY.md` |
| Source discovery | `LITERATURE_REVIEW_PROTOCOL.md` and `../references/SCOPING_BIBLIOGRAPHY.md` |
| Constructs and limits | `MEASUREMENT_REGISTER.csv` |
| Source rights and coverage | `DATA_SOURCE_AUDIT.md` and `../data/README.md` |
| Pilot feasibility | `TESTING_ROADMAP.md` |
| Current unresolved tasks | `TASKS.md` |

The visual atlas is a navigation aid, not a research record or analytical
result. Its own requirements are in `../visualization/PRD.md`.
