# Stage 3 Empirical & Theoretical Pilot Specification

- **Date-stamped:** 2026-12-17 (UTC)
- **Timeline root principle:** Timeline root is `1` (one continuous shared chronological/empirical reality), while institutional viewpoints, subsystem mechanisms, and disciplinary lenses diverge and produce heterogeneous effects—requiring openness to beneficial adaptations, selective triage, delayed policy breaks, measurement artifacts, and outright disconfirmation.
- **Data lineage:** `data/nvd_backlog_timeseries.json`, `data/arxiv_monthly_submissions.json`, `data/openalex_retractions_timeseries.json`.

## Pilot 1 — NIST NVD & CISA KEV Dual-Track Triage Test (2019–2026)

- **Estimand:** Does vulnerability verification overload trigger **uniform backlog buildup** (Null `M0`) or **risk-prioritized dual-track triage** (`M1`), where high-priority KEV vulnerabilities remain mostly analyzed (`>90%`) while non-KEV bulk arrivals are shunted into `Deferred` / `Awaiting Analysis`?
- **Predictors & outcomes:**
  - Arrival flow: non-rejected CVEs published per year/month ($\lambda_t$).
  - Observed verified capacity: CVEs reaching `Analyzed` or `Modified` ($\mu_t$).
  - Strain outcomes: backlog share `(Awaiting Analysis + Undergoing Analysis + Deferred) / non_rejected`, and **KEV vs. non-KEV triage odds ratio**.
- **Comparison models:**
  - `M0 (Single-queue uniform collapse)`: backlog probability applies symmetrically to KEV and non-KEV CVEs.
  - `M0b (Exogenous 2024 capacity freeze)`: backlog is explained solely by an external post-Feb-2024 capacity drop with zero arrival acceleration.
  - `M1 (Arrival-overload + triage split)`: both arrival acceleration (2024–2026 surge to 108k non-rejected CVEs) and selective KEV express-laning jointly govern outcomes.
- **Conditions that disconfirm naive Dual-Spiral:** If NVD capacity recovered sharply in 2026 OR KEV vulnerabilities stayed near 0–3% unanalyzed while non-KEV hit >50%, the naive "everything collapses together" narrative is falsified in favor of dual-speed triage!

## Pilot 2 — arXiv Submission Surge & Oct 2026 Rate-Limit Break Test (2012–2026)

- **Estimand:** Out-of-sample excess submission load (2022-12 through 2026-11) relative to pre-LLM secular log-linear growth (`2012-01` to `2022-11`, avoiding forecast leakage), plus interrupted time-series test on the **Oct 1, 2026 2-paper/month cap**.
- **Partial-data rule:** `2026-12` is excluded from monthly regression/break evaluation because it is month-to-date partial (`partial_month: true`).
- **Openness to effects:** Do NOT assume policy caps immediately curb volume. Check empirically whether Oct–Nov 2026 dropped below Sept 2026 (`40,363`) or surged past it (`>41,000`).

## Pilot 3 — OpenAlex Retractions & Epistemic Detection-Lag Bias Audit (2010–2026)

- **Estimand:** Test whether naive correlation on raw `retracted_per_10k_works` yields a false-negative "improvement" in 2024–2026 driven by (a) right-censoring detection lag (typically 1–4 years post-publication) and (b) denominator expansion (`total_works` jumping from 10.98M in 2024 to 20.86M in 2026).

## Pilot 4 — Hopfield / McKeithan Thermodynamic Kinetic-Proofreading Frontier

- **Question:** Replace the retired algebraic friction ratio $F$ with a physically coherent numerical check of Hopfield (1974) / McKeithan (1995) $N$-step irreversible verification powered by free-energy dissipation $\Delta \mu / k_B T$.
- **Target output:** Compute the Pareto trade-off surface across dissipation $\Delta\mu$, verification depth $N$, error suppression $\eta_N$, per-item verification latency $\tau_N$, and queue stability threshold $\lambda_{\max} = 1/\tau_N$. Show explicitly why increasing energy **cannot algebraically cancel missing verification steps**—it only pays the thermodynamic cost required to sustain multi-step latency without equilibrium back-slip.
