# Model policy

## Development gate

Model specifications belong here only after the relevant constructs,
indicators and units have been reviewed in `research/MEASUREMENT_REGISTER.csv`.
The existence of this policy does not mean a model has been fitted or
validated. Begin with a written specification that states the question,
estimand or prediction target, unit of analysis, assumptions, inputs, outcome,
comparison models and evaluation plan.

## Specification and validation

Keep model inputs traceable to documented data and definitions. Distinguish
descriptive, explanatory, causal and predictive models. State assumptions,
training and evaluation periods, selection rules, uncertainty and known
failure modes. Compare against reasonable baselines and alternatives. Use
out-of-sample evaluation where the data support it; do not claim
generalization from in-sample fit.

Avoid arbitrary composite scores, post-hoc thresholds and tuning on evaluation
data. Document model changes and whether they were made before or after
examining outcomes. Report sensitivity to plausible measures and assumptions.

## Candidate friction ratio

The ratio in the README is unvalidated and must not be presented as an
established model or diagnostic. Before any implementation, establish that
each component is operationally defined, measurable, appropriately
directional and dimensionally coherent. Justify normalization and calibration
independently. The suggested \(F > 1\) threshold has no validated status.
Revise or reject the expression if its components or implications cannot be
defended.

## Reproducibility and responsible use

Version code, specifications, dependencies and random seeds where applicable.
Record provenance and permitted access for training and evaluation data.
Report limitations, uncertainty and applicable data-use restrictions. Do not
present outputs as forecasts or professional advice unless a separate,
validated design supports that use.
