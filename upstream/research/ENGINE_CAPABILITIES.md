# Dual-Spiral Verification-Dynamics Engine

Turning the empirical findings (`Pilots 1–6`, `FT-01..FT-07`, and `UNIFIED_THEORY_SYNTHESIS.md`) into a parametric computational engine (`engine/dual_spiral_engine.mjs` + `/api/engine/*`) shifts this project from passive historical retrospection to **programmable operational foresight and quantitative stress-testing**.

---

## 1. What Making This an Engine Enables

| Domain / Use Case | Engine Input & Calibration | Decision Output Enabled |
| --- | --- | --- |
| **1. Cybersecurity & SOC Triage (`NIST NVD + KEV`)** | `+24%–31%/yr` CVE arrivals vs. analyst staffing, CNA pre-scoring % | Computes exact **backlog saturation year**, priority express-lane survival (`OR = 46×`), and minimum automated SBOM/pre-verification share needed to prevent `>50%` blindspots. |
| **2. AI Safety & Epistemic Auditing (`arXiv / OpenAlex`)** | Post-LLM submission surge (`+22.6%/yr`), audit latency (`1–4 yrs`) | Quantifies the **Detection-Lag Scissors blindspot multiplier** (true vs. observed retraction/error rate) so labs stop trusting lagging quality dashboards during denominator jumps. |
| **3. Real-Time Finance (`DTCC T+1 -> T+0`)** | Settlement window compression, pre-trade affirmation % | Calculates exact **pre-affirmation floor (`>=94%`)** required before shrinking clearing windows from T+1 to T+0 without inflating CNS fails or margin risk. |
| **4. Clean Energy & Grid Permitting (`LBNL Queues`)** | Interconnection demand vs. engineering review capacity, safety buffers | Separates genuine safety-check depth ($N$) from **Perrow coupling cascades**, predicting when standardized cluster-study automation unlocks stalled gigawatts. |
| **5. Autonomous Space Traffic (`LEO Mega-Constellations`)** | Maneuver cadence (`>355k/yr`), human-in-the-loop vs. onboard autonomy | Maps the latency boundary where human command loops fail and onboard modular proofreading becomes mandatory. |
| **6. Hospital & Biosafety Surge Operations** | Arrival burstiness ($c^2_a$), critical vs. routine mix, compliance steps | Stress-tests acute triage queues and computes Pareto-optimal **upstream pre-screening + modular decoupling** before surge saturation hits. |

---

## 2. Programmable Engine Architecture (`engine/dual_spiral_engine.mjs`)

1. **`runTrajectorySimulation(params)` -> `POST /api/engine/simulate`**
   Rolls forward a 5–40 year timeline tracking raw arrival index, verified throughput index, cumulative unanalyzed queue backlog, critical express-lane survival %, Perrow cascade risk, and **true vs. lag-blinded defect rates**.
2. **`runPhaseSpaceSweep(params)` -> `POST /api/engine/sweep`**
   Evaluates an **`8 × 8` (64-cell) bifurcation grid** sweeping Arrival CAGR (`0%–40%/yr`) against Upstream Pre-Verification Share (`0%–96%`) so teams can locate exact phase-boundary cliffs.
3. **`computeMinimumIntervention(params)`**
   Searches across feasible upstream pre-verification (`preverifyShare`), modular decoupling (`modularity`), proofreading depth ($N$), and capacity scaling to output the **minimum intervention vector** that brings long-run backlog `<= 10%`, cascade risk `< 0.55`, and defect rate `<= 1.0%`.

---

## 3. Running Directly via CLI or HTTP API

- **CLI batch diagnostic:** `node engine/dual_spiral_engine.mjs`
- **Get built-in calibrated profiles:** `GET /api/engine/profiles`
- **Run custom simulation:** `POST /api/engine/simulate`
- **Run 64-cell phase diagram:** `POST /api/engine/sweep`
