# Dual-Spiral Challenge (`v1.0.0-challenge` · Track 2 Open Falsification)

> **Status:** Open for adversarial testing, counter-cases, live feed verification, and community disproofs.  
> **Timeline Root:** `1` (one continuous calendar from `4.0 Ga` planetary transitions through `2026` live telemetry and `2033–2100` scenarios, while keeping every institutional domain independent).

We invite systems theorists, historians, cybersecurity practitioners, econometricians, and complexity researchers to **disprove, refine, or extend** the three surviving empirical laws of this repository.

---

## 1. What We Claim Survived (and What We Already Retired)

After retiring the early scalar friction ratio $F$ (`FT-01`) and falsifying a literal 2033 demographic infinity (`FT-07`), three testable propositions remain standing across **Pilots 1–6**:

1. **Law A — Verification Conservation Inequality:**
   $$\lambda_{\text{raw}} \cdot \tau_{\text{verify}}(N) \le C_{\text{verified}} \cdot M_{\text{parallel}}$$
   Systems facing arrival surges above $C_{\text{verified}} \cdot M_{\text{parallel}}$ have only four mathematical exits: queue explosion (`LBNL Grid Queues`: `55-mo` wait), proofreading error collapse (`N=1`: `8.21%` Boltzmann floor), upstream pre-verification (`DTCC T+1`: `1.90%` fails, `-29%` clearing funds), or dual-track triage (`NIST NVD + KEV`: `OR = 46.0×`).
2. **Law B — Substrate Migration (`20.2×`):**
   Human biological growth peaked in **`1964` (`+2.25%/yr`)** and crosses `2033` smoothly at **`8.761B` (`+0.73%/yr`)**, refuting literal population singularities. Acceleration migrated into software and epistemic artifacts: NIST NVD CVE arrivals grew **`+31.25%/yr`** (`2019–2026`), **`20.2×`** faster than post-1964 biological headcount (`+1.55%/yr`).
3. **Law C — Detection-Lag Scissors & Goodhart Routing:**
   When generation latency drops far below audit latency (`1–4 yr`), live retraction/defect rates appear to fall (`OpenAlex`: `14.83/10k` in 2022 $\to$ `0.59/10k` in 2026) at the exact moment unvetted volume doubles (`+90.7%`). Single-node rate caps (`arXiv Oct 2026`: 2 papers/month/author) trigger co-author routing (`42,152` Oct > `40,363` Sept) rather than aggregate deceleration.

---

## 2. Four Open Falsification Bounties (How to Disprove Us)

1. **Bounty 1 (`arXiv` 2027 Structural Break Test):**  
   Re-fetch `https://arxiv.org/stats/get_monthly_submissions` across Jan–Dec 2027. If total monthly submissions fall sustainably back toward or below the pre-LLM baseline (`~24,000–27,000/mo`) without exemptions, **`FT-04` was only a 60-day carryover transient**, refuting our Goodhart lateral-routing claim.
2. **Bounty 2 (`NIST NVD` Retroactive Backlog Clearing Test):**  
   Re-run the standalone benchmark (`node benchmarks/nvd_kev/run_nvd_kev_benchmark.mjs`) in Q2/Q4 2027. If NIST clears `>80%` of the `65,541` unanalyzed 2026 CVEs (`Received + Awaiting + Deferred`) within 12 months without proportional headcount/automation triage drops, permanent dual-track abandonment is weakened.
3. **Bounty 3 (`OpenAlex` 2028 Cohort Re-Pull):**  
   Re-query `publication_year = 2025` and `2026` retracted counts in OpenAlex in 2028. If retractions per 10k remain `< 2.0/10k` after a 2–3 year audit window, the Detection-Lag Scissors failed to materialize as predicted.
4. **Bounty 4 (Tokugawa-Grade Historical Counter-Cases):**  
   Provide reproducible time series (USTC `1450–1700`, Clio Infra, telegraph/clearinghouses, or modern regulatory pipelines) where high-velocity information shock caused **neither** upstream `M_parallel` pre-verification **nor** backlog/triage bifurcation **nor** error inflation.

---

## 3. Reproduce, Stress-Test, or Challenge Locally

- **Launch Interactive Atlas, Juxtaposition Arena & Verification Engine:** `npm start` (`http://127.0.0.1:3000/`)
- **Run Standalone CISA / FIRST Practitioner Benchmark:** `node benchmarks/nvd_kev/run_nvd_kev_benchmark.mjs` (or open `/benchmarks/nvd_kev/`)
- **Run Programmable Verification Engine (6 sectors):** `node engine/dual_spiral_engine.mjs`
- **Re-run Empirical Pilots (`FT-01..FT-07`):** `node models/run_empirical_tests.mjs`
- **Submit a Disproof, Counter-Case, or New Theory:** Use Section `07` (`#arena`) in the UI or `POST /api/challenges`.

---

## 4. Release Packaging Notes (`v1.0.0-challenge`)

- Release contents, checksums/verification scripts, and public-domain/open-API provenance remain documented in `CHANGELOG.md`, `data/README.md`, `LICENSE-RESEARCH.md` (CC BY 4.0), and `LICENSE-CODE` (MIT).
- Track 1 synthesis & SFI/COS prospective drafts live in `submissions/`.
