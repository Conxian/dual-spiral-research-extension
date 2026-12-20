# Codebook Rubric & Dual-Coding Protocol for `[T5-INT]` Series (Gate 9)

- **Purpose:** Prevent hindsight bias ("post-hoc crisis hunting") when coding qualitative historical or institutional governance attributes (such as `T5-INT` adaptation timing, modularity, or epistemic verification regime) across comparative case studies (`METHODOLOGY.md` Section 8).
- **Guardrail (`PROPOSAL_AUDIT.md` lines 92–95):** A high inter-coder reliability statistic ($\kappa$ or $\alpha$) verifies coder *consistency*, **not** construct validity. Reliability metrics must be reported alongside adjudication logs, base-rate prevalence, and construct-validity checks rather than treated as a stand-alone binary approval cutoff.

---

## 1. Anti-Hindsight Blinding Rule (`PROGRAM_SPEC.md` R-04 / R-07)

Historical coding frequently suffers from **outcome contamination**: researchers infer that an institution "lacked capacity" or suffered "epistemic collapse" purely because a famous war or regime crisis happened afterward. To stop circular measurement:

1. **Source Separation:** Packet A (institutional structure, verification rules, communication topology) and Packet B (strain outcomes: settlement fails, mortality, fiscal default, civil war onset) are prepared by separate steps with outcome dates redacted from Packet A excerpts whenever chronologically feasible.
2. **Pre-Crisis Anchor Dates:** Predictors ($\tau_{\text{adapt}}$, $\mathcal{M}$, $N$, $T$) must be scored exclusively on documented structures observable **strictly prior** to the defined onset boundary of the outcome window.
3. **Missingness Preservation:** Undocumented administrative practices are coded `NA_UNDOCUMENTED`, never inferred as `"0"` or `"collapsed"` from hindsight outcome failure.

---

## 2. Primary Anchored Coding Dimensions (`[T5-INT]`)

| Dimension | Score `0` (Low / Absent) | Score `1` (Partial / Transitional) | Score `2` (High / Institutionalized) | Explicit Disqualifier (Cannot Score `2`) |
| --- | --- | --- | --- | --- |
| **`C_MOD` (Modular Containment)** | Monolithic hierarchy or densely chained clearing without circuit breakers (`tight coupling`). | Partial jurisdictional buffers exist, but systemic spillover crosses core hubs. | Explicit decoupled subdomains, compartmentalized failure zones, or autonomous local edge overrides (Ostrom polycentric / DTCC clearing separation). | Presence of paper contingency plans never exercised or tested prior to shock. |
| **`C_PRE` (Upstream Pre-Verification)** | Zero pre-screening prior to core bottleneck intake; raw unvetted flood hits central reviewers. | Advisory self-reporting without cryptographic, contractual, or structured gate enforcement. | Mandatory multi-step ($N \ge 2$) upstream affirmation or distributed verification prior to core commit (`DTCC 94.55%`, formal guild/peer gate). | Speeding up transmission or removing checks solely to reduce raw queue length (`N -> 1`). |
| **`C_TRIAGE` (Selective Prioritization)** | Uniform FIFO queue processing regardless of hazard or criticality. | Informal ad-hoc expediting without auditable risk criteria. | Formal risk-stratified express lanes preserving critical throughput while quarantining unverified tail (`NVD + CISA KEV OR >= 10×`). | Dropping safety checks silently without logging deferred/unanalyzed status. |
| **`C_OBS` (Verification Observability)** | Unverified or unlogged completions; massive post-hoc silent failure (`>2 yr` audit blindspots). | Aggregate counts logged, but error audits lag intake by multi-year windows. | Real-time audit logging of backlog age, rejection reason, and independent error checks. | Measuring raw volume published instead of independently verified accuracy. |

---

## 3. Dual-Coding Workflow & Contextual Reliability Criteria

1. **Independent Coding Pass:** Two coders score identically bounded primary-source packets independently using `C_MOD`, `C_PRE`, `C_TRIAGE`, `C_OBS`, plus binary boundary flags (`no_record`, `censored`).
2. **Reliability Reporting:** Compute **Krippendorff's $\alpha$ (ordinal)** and **weighted Cohen's $\kappa$** with bootstrap 95% confidence intervals alongside category prevalence tables (since high skew depresses $\kappa$ even under high percent agreement).
3. **Rule of Thumb & Remediation (`F7`):** As a project hygiene benchmark, dimensions falling below $\alpha < 0.67$ (with lower CI below `0.50`) trigger **codebook revision, ambiguous anchor rewriting, and full packet re-coding** prior to downstream QCA or regression entry. Borderline cases (`0.60–0.67`) are reported transparently as noisy indicators with sensitivity regressions excluding those dimensions.
4. **Adjudication Record:** Disagreements resolved by consensus must preserve both original scores (`coder_1`, `coder_2`), the reconciled score (`adjudicated`), and a one-sentence citation justification so sensitivity runs can test pre-adjudication variance.
