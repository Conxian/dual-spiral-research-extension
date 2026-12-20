# Audit of new research suggestions

## Status

This is a partial, independent audit of ideas in the user-provided research
proposal. It distinguishes metadata checks, retrieved abstracts, mathematical
consequences under stated assumptions, and claims that remain open. It is not
a completed review of every cited work, historical episode or dataset, and it
does not validate the Dual-Spiral Hypothesis.

The proposal's claims and proposed tasks remain listed in
`TASKS.md`. A source being cited below means only that the stated bibliographic
information or abstract was checked; it does not mean the full work was read.

## Findings that can be carried forward now

### The original friction expression has a sign and interpretation problem

If \(I\) is institutional latency, a larger \(I\) means a slower response.
Placing \(I\) in the denominator makes the proposed \(F\) decrease as response
slows. Replacing latency with its reciprocal could repair that sign in a
formula, but it would not resolve the measurement, construct-validity,
normalization, causal or threshold questions. Do not silently make this
substitution.

The proposed factors also combine unlike concepts: reach or scale, a velocity,
institutional timing, energy, and trust. A score can be dimensionless and
still be invalid. A product additionally assumes particular functional
relationships and compensability; for example, it would permit more energy
headroom to offset less epistemic reliability. The rationale for those
relationships is not yet established.

### A timescale ratio can express an ordering, not a universal tipping point

If two case-defined times are measured in the same units,
\[
R_{\mathrm{time}} = \frac{\tau_{\mathrm{adapt}}}{\tau_{\mathrm{prop}}}
\]
is dimensionless. \(R_{\mathrm{time}}>1\) then says only that the specified
adaptation cycle takes longer than the specified propagation interval. It
does not by itself show that an outcome occurred, that the two processes are
causally linked, or that a system is unstable. Definitions of the event,
propagation path, adaptation endpoint, and relevant observation window are
part of the hypothesis, not implementation details.

### A queue-utilization ratio has useful but narrow mathematical meaning

For a queue with a stable long-run regime, the arrival rate and service rate
must be defined in compatible units and for eligible work of comparable
case mix. In the illustrative single-server M/M/1 model, with arrival rate
\(\lambda\), service rate \(\mu\), and \(\rho=\lambda/\mu<1\), expected time
in the system is \(1/(\mu-\lambda)\). It grows without bound as \(\rho\)
approaches one from below. This is a result of that queueing model, not a
general critical threshold for a polity, institution, or network.

If average demand persistently exceeds service capacity, an infinite-buffer
queue has no stable stationary backlog. Real systems may instead accumulate
backlog, reject work, abandon tasks, ration service, change capacity, or have
finite buffers. Burstiness and service-time variation can produce substantial
delays below \(\rho=1\); no universal `0.7–0.85` safe/unsafe cutoff follows.
The proposed \(\rho_v\) is worth testing only in a measurable verification
workflow with defined arrivals, quality-controlled completions, and observed
backlog or delay.

Little's law and heavy-traffic queue research are appropriate leads for
well-defined workflows. They do not prove that historical print, political
trust, or institutional adaptation can be modeled as one queue.

### Some proposed data rules need context rather than blanket application

- The suggested T1–T5 labels can be a local provenance convention; they are
  not established universal evidence grades. Definitions and tagging rules
  must be documented before use.
- Fitting a normalization on future observations is data leakage in a
  prospective or held-out prediction test. For a descriptive analysis of a
  completed historical series, use of a full-series scale is not inherently
  future leakage, though it can impair interpretation and cross-era
  comparability. In predictive validation, fit preprocessing on training data
  only and apply it unchanged to held-out data.
- A 25–30 year “generation” is a candidate reference interval, not a universal
  constant. Historical generation length, event cadence and data resolution
  differ; test any such transformation against substantive alternatives and
  retain the original units.
- Stock divided by flow is not automatically incoherent: a defined backlog
  stock divided by a compatible clearance rate, for example, can represent
  time. Reject a ratio when its units or constructs lack a meaningful
  interpretation, not merely because one quantity is a stock and the other a
  flow.
- Monte Carlo or interval propagation is only as defensible as the
  measurement-error model and dependence assumptions supplied to it.
  Inventing distributions does not create empirical uncertainty estimates.
- A reliability coefficient does not establish that a historical codebook
  measures the intended construct. Coding rules, unit selection, prevalence,
  adjudication and uncertainty all matter; a fixed \(\kappa \ge 0.60\) is not
  a universal validation standard.

## Source checks from the first audit pass

| Source or claim | What was verified | What remains open |
| --- | --- | --- |
| Deaton (2010), mechanism testing | AEA publisher page and abstract; Crossref record | Full article extraction and application to this project |
| Ostrom (2010), polycentric governance | AEA publisher citation page; Crossref metadata | Full article, conditions, and counterarguments |
| Osiander (2001), Westphalian framing | Crossref metadata and abstract; abstract challenges a simple 1648-to-modern-sovereignty origin story | Full text and competing historiography; one abstract is not a settled verdict |
| Shannon (1948), communication theory | OpenAlex DOI metadata confirms author, title, venue, volume and pages | Full text and exact construct mapping; channel transmission is not by itself truth verification, trust, or institutional capacity |
| Dittmar (2011), printing press and economic change | Crossref metadata; RePEc abstract reports city-level growth estimates and an instrumental-variable strategy | OUP page blocked and full text restricted; evaluate instrument, measures and robustness before accepting the estimate; it does not test the proposed political-strain mechanism |
| Becker, Pfaff and Rubin (2016), Reformation causes and consequences | Crossref citation metadata and RePEc abstract for the journal article and working-paper version | Abstract identifies it as a social-science survey; read the review and its underlying studies before drawing historical conclusions |
| Kingman (1961), heavy-traffic queue | Crossref and Cambridge publisher page confirm title, author, publication details; Cambridge page says no abstract is available | Full article and precise assumptions/results |
| Brock and Carpenter (2007), environmental policy | Crossref abstract and metadata; abstract discusses multiple ecological timescales, uncertainty, adaptive learning and policy diversification | Full article and whether its mechanisms generalize outside social-ecological policy |
| Haldane and May (2011); Garicano (2000); Garicano and Rossi-Hansberg (2015); Little (1961) | OpenAlex DOI metadata checked in the scoping pass | Primary-text reading and evidence extraction |
| VanderWeele and Ding (2017), E-value | Crossref metadata confirms title, authors, journal and DOI | Full article and applicability to a specified estimand/design |
| Hayek, “The Use of Knowledge in Society” | The attempted AEA/DOI page request returned 404; this does not establish that the citation is incorrect | Confirm the original AER record through an authoritative catalog or issue archive; do not infer a DOI from page numbering |

These are source-access results, not evidence grades. The full citation list
and reading status are maintained in
`../references/SCOPING_BIBLIOGRAPHY.md`.

## Literature-cluster triage

The six clusters below reproduce the proposal's search map, not a validated
taxonomy of scholarship. The named authors are leads to verify individually;
their presence in a cluster does not mean they make the same argument or
support the project's proposition.

| Proposed cluster | Leads named in the proposal | Research question for the review |
| --- | --- | --- |
| Information, media and epistemic systems | Innis, Eisenstein, Hayek, Shannon, Simon, Habermas | Separate channel capacity, distributed knowledge, media institutions, public-sphere change and organizational information processing. Which works measure response or verification rather than only transmission or broad historical change? |
| Institutions and state capacity | North, Olson, Ostrom, Tilly, Chandler, Scott, Acemoglu and Robinson | Separate institutional change, collective-action problems, state formation, organizational scale and legibility. Which mechanisms already model delay, capacity, and feedback? |
| Complexity, cybernetics and energy | Ashby, Tainter, Smil, Hall, West, Homer-Dixon, Meadows | Do not merge requisite variety, costs of complexity, energy-return measures, scaling laws and system-dynamics models into one established theory. Identify unit, assumptions, and outcome in each. |
| Demographic and geopolitical strain | Turchin, Goldstone, Wallerstein, Kennedy, Parker | Define the dependent outcome and unit for each account; test whether these are genuinely rival predictions or operate at different levels and timescales. |
| Technological and financial cycles | Schumpeter, Polanyi, Kindleberger, Minsky, Perez, Gordon | Determine which mechanisms are tied specifically to capitalist finance, industrial investment or social protection, and what they predict outside those settings. |
| Digital information and algorithmic governance | Benkler, Faris and Roberts; Zuboff; O'Neil | Distinguish empirical network/polarization studies from interpretive or normative accounts; identify measures and causal designs rather than treating critical analysis as a quantitative proxy. |

### Novelty claim requiring a fair test

The proposal's possible novelty is a non-additive interaction: expansion and
propagation would have different effects depending on verification/trust and
energy headroom, potentially across pre-industrial, industrial and digital
settings. This is a useful candidate prediction, but neither a unique
prediction nor cross-era invariance has been established.

To test novelty, translate it into observables and state which rival models
would predict a different result. Show that the proposed interaction improves
on measured rival explanations in a specified case and survives independent
validation. If the interaction is already implied by established network,
organizational, information-processing or energy theories, the contribution
may be synthesis or application rather than a new general theory. No novelty
claim should be made from an author-cluster table alone.

## What the checked datasets do and do not supply

The source-owner pages checked so far support a few contextual or outcome
measures, not the full proposed mechanism. MPD 2023 provides long-run
comparative economic estimates through 2022; COW offers several separate
conflict, state, alliance and capability products with use restrictions; UCDP
provides versioned organized-violence products with differing coverage and
resolution. None of these source pages supplies a harmonized panel of
information propagation, independently verified throughput, institutional
adaptation latency, epistemic trust and energy headroom from 1450 to the
present.

This is a central feasibility result: the named datasets may help measure
some scale, context or outcome variables, but they do not by themselves
operationalize the core “capacity gap.” Historical catalogue sources such as
ISTC/USTC were not accessible for verification in this pass and would measure
recorded editions/catalogue items, not circulation, verification capacity or
trust. Before selecting a model, establish whether a bounded case has direct
capacity and timing observations; otherwise narrow the claim or state that a
key construct is unavailable.

## Methodological checks on the proposal

### Competing explanations

The proposed energy/climate, structural-demographic/fiscal,
technological-financial, geopolitical, and exogenous-shock categories are
plausible research families, not yet operational models. To compare them,
specify observable predictors, time ordering, scope, outcome, and data for
each. A label such as “Tainter model” or “Minsky model” is not a benchmark
until its variables and predictions are defined. Test whether a proposed
Dual-Spiral interaction adds predictive or explanatory value to measured
alternatives rather than comparing slogans.

### Proposed falsification rules

The proposed numeric rules should not be adopted as written:

- A rule requiring temporal ordering in two of three eras is arbitrary and
  cannot overcome uncertain event dates, small effective case counts or
  non-comparable measures.
- \(\Delta\mathrm{AIC}<2\) is a model-comparison heuristic under particular
  likelihood and dataset conditions; it is not proof of no meaningful
  incremental prediction or a universal retirement rule.
- A non-significant interaction does not establish absence of an interaction.
  Specify a meaningful effect range and evaluate precision and uncertainty.
- A fixed twenty-year “high-stress” period, “major crisis,” or “external
  windfall” requires an independent case definition; otherwise cases can be
  reclassified after outcomes are known.
- Factor analysis or principal components describe covariance; they do not
  alone establish that constructs are valid, distinct, or reduced to
  “modernity.”
- A single kappa cutoff is not a universal stopping rule. Report the coding
  process and uncertainty and justify any reliability criterion for the
  intended use.
- Boundary, lag and normalization checks are useful when specified from
  substantive reasons. Testing arbitrary \(\pm10\)–\(20\%\) shifts is not a
  substitute for uncertainty in chronology or measurement.

### Proposed analysis ladder

QCA, event-history models, simulation, out-of-era validation, time-series
tests, global sensitivity analysis, DAGs and E-values answer different
questions and each has prerequisites. None should be selected just because
it appears in the proposal.

- QCA requires defensible case selection, set definitions and calibration;
  small-N results do not automatically generalize or identify causal effects.
- Competing-risk event history needs meaningful event types, risk sets, event
  timing and enough events. Regularization cannot rescue invalid constructs
  or near-empty data.
- Three broad historical eras yield at most three leave-one-era-out tests.
  This is weak evidence for universality, especially if measures and event
  definitions change by era.
- ADF/KPSS results do not repair structural breaks, measurement changes,
  common causes or spurious associations; test choice depends on the data
  length and data-generating process.
- Sobol sensitivity analysis requires a defined quantitative model and
  justified input distributions. It cannot determine arbitrary theoretical
  weights in the absence of a defensible model.
- E-values are a specific sensitivity-analysis tool with defined target
  measures and assumptions, not a generic adjustment for all unobserved
  confounding.

The empirical design should begin with a case and a measurement feasibility
audit, then select methods. Method selection should not dictate the
constructs.

## Initial historical caution

The proposal's chronology—print technology and Reformation-era events,
Augsburg (1555), and the 1648 settlements—does not by itself establish a
single information-velocity mechanism. Event dating, communication routes,
institutional responses, counter-cases, and other drivers require separate
evidence. The word “Westphalian” should not be used as if a simple 1648
sovereignty system were an uncontested historical fact. Osiander is one
identified challenge to that narrative; specialist counterarguments are still
needed.

The RePEc abstract for Dittmar (2011) reports that European cities with
fifteenth-century presses grew 60% faster from 1500 to 1600 than otherwise
similar cities; it also reports no prior growth advantage for adopters and
uses distance from Mainz as an instrument. This is a relevant economic
outcome and a reminder that the printing transition should not be framed only
as destabilization. The abstract's claims are not an independent replication.
The publisher's full text was restricted in this pass, so assess the
instrument's relevance and exclusion assumptions, possible geographic
channels, treatment timing and robustness before relying on the estimate. The
study's reported outcome does not directly test religious conflict, trust,
verification or institutional strain.

The same standard applies to proposed counter-cases such as Tokugawa Japan,
the Dutch Republic, Nordic or Swiss arrangements, Y2K remediation, and
internet protocols. Describe them as candidates until they have comparable
outcome definitions, independently sourced evidence, and a plausible
counterfactual.

There is also a time-boundary ambiguity: the candidate historical window
ends in 2026, the scenario window begins in 2026, and the proposed
2026–2031 monitoring horizon is described as beginning in December 2026.
Those are not automatically the same start boundary. Define an exact date,
time zone, baseline period, and treatment of events/data already observed in
2026 before calling the exercise prospective or “at the opening edge.”

## Next actions

The full action list is in `TASKS.md`. The immediate sequence is:

1. verify the original citations and complete a balanced literature map;
2. choose one bounded case with measurable workload, response, architecture,
   timing and independent outcomes;
3. audit its data and licensing before collecting;
4. predefine competing predictions, uncertainty and disconfirmation;
5. run simple descriptive and baseline analyses before considering a
   cross-era model or simulator.
