# Exploratory research expansion

## Status and boundary

This is a critical, exploratory extension of the approved research direction.
It is a map of ideas and testable possibilities, not a literature review,
validated theory, result, or replacement for the working proposition. The
first source-discovery pass and its limits are recorded in
`../references/SCOPING_BIBLIOGRAPHY.md`. Some sources have only had their
bibliographic metadata checked; their full arguments have not yet been
reviewed.

The project should keep its original question while allowing mechanisms,
measures and conclusions to change. In particular, the proposed friction ratio
is a conjectural notation and is not required for the central question.

## A sharper question to investigate

The broad question is whether system expansion can outpace coordination
capacity. A more discriminating version asks:

> In a specified workflow or system, when does growth in the rate, variety or
> interdependence of work exceed the system's demonstrated ability to verify,
> decide, implement and correct actions before they matter—and which design
> features prevent that mismatch from becoming harmful?

This is a candidate refinement, not a new approved result. It shifts attention
from system size alone to the work that size creates, the dependencies among
that work, the time available to act, and the particular capacity that serves
it. These quantities may vary independently.

## Candidate causal mechanism

A useful initial causal diagram, to be drawn and revised for each case, is:

```text
scale, reach, throughput
          |
          v
workload volume + variety + interdependence
          |
          v
queues, uncertainty, cross-boundary coordination demand
          |
          +------------------------------+
          |                              |
          v                              v
verification/decision/             architecture, slack,
implementation workload           redundancy, modularity,
          |                         delegation, trust
          v                              |
time-to-correct vs. time-to-impact <----+
          |
          v
pre-specified strain outcome
          |
          v
adaptation, learning, redesign, exit
          +------ feedback into later capacity and scale
```

The arrows are hypotheses, not established causal facts. A case study should
specify the unit, ordering, mechanisms, confounders and measurement for each
relevant arrow. The final feedback loop matters: capacity is not necessarily a
fixed denominator. Successful systems may build capacity as they grow;
failures may destroy it; and a crisis may trigger investment or institutional
change.

## Three interacting trajectories

The metaphor of two spirals may be more useful as a family of trajectories
than as a single balance score:

1. **Demand trajectory:** changes in the number, rate, variety and coupling of
   tasks, transactions, participants or dependencies.
2. **Response trajectory:** changes in verified decisions and completed
   corrective actions per unit time, subject to accuracy, authority and
   implementation constraints.
3. **Adaptation trajectory:** changes in how quickly and reliably the system
   can alter its own rules, architecture, resources or response capacity.

They need not move in the same direction. Information transmission may
accelerate while verification slows; throughput may rise while quality falls;
or response capacity may improve while adaptation remains politically or
legally slow. Measure these trajectories separately before considering a
combined construct.

## Mechanisms and boundary conditions worth exploring

### 1. Workload is not the same as scale

The number of participants, territory or assets does not by itself reveal how
much coordination is required. A useful case-specific account should ask how
many consequential dependencies exist, how often state changes arrive, how
many decisions require joint agreement, and how much work crosses subsystem
boundaries. A larger but modular system may be easier to coordinate than a
smaller, tightly coupled one. Conversely, a small number of highly
interdependent actors can face severe coordination demands.

This suggests treating scale, interaction density and coupling as distinct
variables, not substituting population or total size for all of them.

### 2. Capacity is task-specific and multidimensional

Capacity may mean trained staff, timely and accurate information, decision
rights, implementation resources, trust, legal authority, or the ability to
learn. These are not interchangeable. Formal rules can exist without
implementation; fast decisions can be poorly verified; abundant data can
increase rather than reduce cognitive load. Define a service or outcome for
each capacity measure and avoid treating a proxy as capacity itself.

### 3. Time-to-impact may matter more than speed in the abstract

The same response delay can be inconsequential in one process and catastrophic
in another. A candidate comparison is the response-cycle time against the
time available before a decision becomes ineffective or a state becomes
irreversible. Define both endpoints from the case, rather than assuming a
universal speed threshold.

The response cycle should be decomposed where possible:

- detection and signal-to-noise;
- verification and diagnosis;
- decision and authorization;
- communication and coordination;
- execution and settlement;
- monitoring, correction and recovery.

Faster communication alone does not demonstrate improvement in any of the
other stages.

### 4. Architecture can buffer or amplify mismatch

Explore modularity, redundancy, delegation, hierarchy, local autonomy,
standardization, polycentric governance and cross-boundary links as potential
moderators. These designs can reduce some coordination burdens and create
others. Modularity can contain a local failure but make integration harder;
redundancy can improve resilience while adding cost; centralization can
coordinate a common response but create bottlenecks or single points of
failure.

Do not code any one architecture as universally beneficial. State the
mechanism, predicted direction, relevant conditions and trade-offs for the
specific case.

### 5. Slack may be productive capacity

Unused staff, time, inventory, energy reserve, parallel channels or spare
decision capacity can look inefficient during calm periods yet permit
response under surges. A model that equates utilization with efficiency could
therefore miss resilience. Test whether reserves, redundancy or buffers
predict lower strain during shocks, while accounting for their costs and
possible endogeneity.

### 6. Information can both solve and create coordination problems

More information and faster transmission may improve observability but can
also produce verification bottlenecks, contradictory signals, strategic
manipulation, overload or cascades of attention. Separate data volume,
accuracy, provenance, independent verification, timeliness, reach and
decision-use. Treat trust as a measurable, context-specific construct; do not
assume that more trust always means better epistemics.

### 7. Effects can be distributed unequally

An aggregate system may appear to function while costs, delays, errors or
risks are shifted to particular communities, regions, workers or network
positions. Record who defines the outcome and whose failures are observed.
Where lawful and supportable, test distributional effects rather than
collapsing all harm into a single system-wide average.

### 8. Observed failure is filtered by survival and reporting

Historical records disproportionately preserve some institutions, events and
groups. Modern reporting can rise when monitoring improves, even if underlying
failure falls. Survivorship, changing classification, archival silence and
selection into case studies can generate apparent patterns. Treat record
production as part of the measurement process, and seek negative cases and
independent outcome indicators.

## Candidate propositions, not conclusions

These are exploratory predictions to be narrowed before confirmatory
analysis:

- **P1 — conditional mismatch:** A documented rise in workload relative to
  task-specific verified response capacity should predict a pre-defined
  backlog or delay only in specified processes and under stated conditions.
- **P2 — coupling moderation:** The same mismatch may have larger spillover
  effects when dependencies are tightly coupled and fewer containment
  boundaries exist.
- **P3 — capacity is endogenous:** Lagged investment, learning or redesign
  may change later response capacity; models that assume capacity is fixed
  can misstate the relationship.
- **P4 — slack and redundancy:** Reserves may reduce strain during surges,
  even if they lower short-run utilization or output per resource.
- **P5 — speed/quality trade-off:** Shorter response times may be harmful
  when they lower verification quality, and beneficial when they shorten
  delay without reducing accuracy.
- **P6 — architecture trade-off:** Modular or polycentric arrangements may
  contain local failures but can increase cross-boundary coordination costs.
- **P7 — no size-only rule:** System size alone should add little predictive
  value once relevant workload, coupling, capacity, architecture and
  measurement differences are handled appropriately.

Each proposition needs operational definitions and plausible alternatives.
Finding a pattern compatible with one proposition would not establish a
universal law.

## The candidate ratio: critique before use

The README's candidate expression,
\(F = (V \cdot S_{\text{norm}})/(I \cdot E_{\text{buffer}} \cdot T)\),
currently has unresolved problems:

- **Dimensionality:** normalization of one component does not establish that
  the whole expression is dimensionless or comparable across cases.
- **Direction:** if \(I\) means institutional latency, placing it in the
  denominator makes higher latency reduce \(F\), which appears opposite to
  the verbal account. This is a material unresolved sign problem, not a
  cosmetic issue.
- **Construct mismatch:** energy headroom, epistemic trust, scale and
  institutional latency are different kinds of constructs and may not be
  meaningfully multiplied.
- **Arbitrary transformations:** ordinal survey scales, estimated historical
  proxies and physical units cannot be combined without justified
  transformations and uncertainty propagation.
- **Compensation:** a multiplicative score permits a high value in one
  dimension to offset a near-zero or poorly measured value in another, even
  where that dimension is a necessary bottleneck.
- **Unfounded threshold:** \(F > 1\) has no defined calibration or validated
  interpretation.

Accordingly, do not calculate, graph or interpret this ratio as a result until
these issues have been resolved. A vector of separate measures, a
case-specific queueing model, or a mechanism model may be more informative.
The core research question should survive if the ratio is discarded.

## Adjacent research to review, not claim as confirmation

The scoping sources point to different literatures rather than one established
“dual spiral” theory:

- Angus Deaton's publisher abstract explicitly advocates proposing,
  deriving, testing and revising mechanisms. It is a useful methodological
  reference, not evidence that this hypothesis is true.
- Elinor Ostrom's work is a lead for investigating polycentric governance
  rather than presuming a single centralized response capacity. Its relevance
  to any particular case must be established by full-text review.
- Haldane and May's article title and bibliographic record identify systemic
  risk in banking ecosystems as a network-risk lead. The Nature page could
  not be retrieved in this pass; do not treat it as a synthesized finding.
- Garicano's 2000 article and the later review with Rossi-Hansberg are leads
  on knowledge, hierarchy and organizations. Metadata were checked; their
  arguments have not yet been extracted here.
- Little's queueing result is a lead for narrowly specified arrival,
  throughput and time relationships. Queueing identities require their
  assumptions and do not by themselves establish a general social law.

See the annotated bibliography for identifiers and source-check status.

## What would strengthen or weaken the research program

Strengthen it if the review identifies a clear gap between established
mechanisms, an operational construct not captured by existing approaches, and
a feasible design that yields predictions distinguishable from competing
models.

Narrow or abandon a novel “Dual-Spiral” label if the work is fully explained
by established ideas without incremental explanatory or predictive value, if
the constructs cannot be measured independently, or if the effects do not
replicate beyond selected examples. Reuse established theory and terminology
where it is more precise; novelty is not a research objective.

The practical first goal is not to validate the grandest version. It is to
find one bounded case where inputs, capacity, architecture, timing and
independent outcomes can be measured well enough to rule out at least one
plausible explanation.
