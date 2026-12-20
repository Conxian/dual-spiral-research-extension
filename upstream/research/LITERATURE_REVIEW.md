# Literature Review & Novelty Delimitation (Gate 2)

- **Status:** Living systematic scoping synthesis anchored to `references/SCOPING_BIBLIOGRAPHY.md`, `research/PROPOSAL_AUDIT.md`, and `research/CRITICAL_CHALLENGES_AND_EXPANSION.md`.
- **Verification Discipline (`PROGRAM_SPEC.md` R-05):** No work is cited as read in full unless primary-text extraction is recorded. Each entry retains its explicit verification state (`Metadata checked`, `Abstract checked`, `Secondary synthesis`, or `Full-text / equation verified`).

---

## 1. Six-Tradition Prior-Art Matrix

| Tradition | Key Authors & Works | Verification State (2026-12-17) | Core Argument / Mechanism | Overlap & Redundancy Risk with Dual-Spiral |
| --- | --- | --- | --- | --- |
| **1. Information, Media & Epistemic Systems** | **Innis** (1950); **Eisenstein** (1979); **Johns** (1998); **Shannon** (1948); **Hayek** (1945); **Habermas** (1962) | Shannon (`DOI metadata`); Hayek (`AER 35(4):519-530` metadata); Johns & Eisenstein (`Secondary syntheses`) | Medium biases, distributed local knowledge (Hayek), channel bounds (Shannon), and social construction of print trust/errata (Johns) rather than automatic print "fixity." | **High risk if unnarrowed:** Generic "faster media outpace governance" restates Innis/Eisenstein without adding formal verification mechanics. |
| **2. Institutions & State Capacity** | **North** (1990); **Olson** (1982); **Ostrom** (2010); **Tilly** (1990); **Scott** (1998); **Acemoglu & Robinson** (2012); **Garicano** (2000) | Ostrom (`AER 100(3):641-672` publisher page + Crossref); Garicano (`JPE 108(5)` OpenAlex DOI); others (`Lead list`) | Polycentric governance (Ostrom), knowledge-based exception hierarchies (Garicano), legibility vs. local knowledge (Scott), and institutional adaptation lag. | **Moderate–High risk:** Garicano (2000) already models cognitive overload in hierarchical problem-solving queues. |
| **3. Complexity, Cybernetics & Energy** | **Ashby** (1956); **Simon** (1962); **Perrow** (1984); **Tainter** (1988); **Hopfield** (1974); **Barato & Seifert** (2015); **Smil / Hall**; **Meadows** (World3) | Hopfield (`PNAS 71(10):4135`); Barato–Seifert (`PRL 114`); Ashby/Simon/Perrow/Tainter (`Secondary + model equations tested in Pilot 4`) | Law of Requisite Variety (Ashby), near-decomposability (Simon), interactive coupling cascades (Perrow), diminishing returns on complexity (Tainter), irreversible kinetic proofreading & TUR precision–dissipation–latency bounds. | **Direct risk:** Ashby's requisite variety and Tainter's complexity exhaustion already cover mismatch; **Perrow** actively *contradicts* naive buffer-helps assumptions (redundancy trap without modularity). |
| **4. Demographic & Geopolitical Strain** | **Turchin** (SDT, 2003/2023); **Goldstone** (1991); **Wallerstein** (1974); **Parker** (2013); **Kennedy** (1987); **Panov / Snooks / Von Foerster** | Panov/Snooks/Von Foerster (`Extracted & numerically re-fitted in Pilot 5`); others (`Lead list / secondary`) | Fiscal-demographic stress & elite overproduction (Turchin/Goldstone), Little Ice Age exogenous climate shocks (Parker), hyperbolic growth scaling (Panov/Von Foerster). | **Competing rival (`M2`):** If elite overproduction or demographic pressure predicts instability without verification variables, Dual-Spiral adds zero incremental value. |
| **5. Technological & Financial Cycles** | **Schumpeter** (1939); **Polanyi** (1944); **Kindleberger** (1978); **Minsky** (1986); **Perez** (2002); **Haldane & May** (2011) | Haldane & May (`Nature 469`, OpenAlex + secondary synthesis); others (`Lead list`) | "Robust-yet-fragile" contagion in dense networks (Haldane–May), endogenously unstable credit expansion (Minsky), market-speed vs. social protection (Polanyi). | **Competing rival (`M3`):** Financial fragility and credit cycles can generate systemic breaks independently of information propagation speed. |
| **6. Digital Networks, AI & Operations** | **Little** (1961); **Kingman** (1961); **Brock & Carpenter** (2007); **Dittmar** (2011); **Rubin** (2014); **Shumailov et al.** (2024); **Benkler**; **Osiander** (2001) / **Croxton** (1999) | Little & Kingman (`Crossref/OpenAlex metadata + G/G/1 formula tested`); Brock–Carpenter & Osiander (`Abstracts retrieved`); Dittmar & Rubin (`RePEc abstracts`); Shumailov (`Nature 631` verified) | Heavy-traffic queue variance inflation (Kingman), spatial IV limits on print growth (Dittmar/Rubin), recursive model collapse (Shumailov), challenge to monolithic 1648 sovereignty (Osiander). | **Boundary condition & methodology guard:** Dittmar proves fast print drove +60% city growth *without* simple strain; Kingman invalidates universal utilization cutoffs (`0.70–0.85`). |

---

## 2. Two-Part Novelty Delimitation

A literature review cannot establish novelty by listing famous scholars. To survive peer critique (`PROPOSAL_AUDIT.md`), the project enforces a strict **two-part criterion**:

1. **Retired Generic Claim (Non-Novel):**
   *"Technological or scale growth outpaces institutional adaptation, causing instability."*
   This statement overlaps extensively with Ashby (1956), Polanyi (1944), Tainter (1988), and Eisenstein (1979), and is **rejected** as a standalone hypothesis.

2. **Narrowed Candidate Novelty Under Empirical Test (`Dual-Spiral Conservation & Epistemic Triage`):**
   Specifically, whether decoupled arrival velocity across physical/informational substrates ($\lambda_{\text{claims}}$) interacts **non-linearly and non-compensatingly** with multi-step verification capacity ($\mu_{\text{verify}}(N)$, $C_v$), Perrow modularity ($\mathcal{M}$), and epistemic calibration/trust ($T \in [0, 1]$) such that:
   - Passive energy/buffers ($E_{\text{buffer}}$) **cannot compensate** for missing verification checkpoints ($N$) without adding latency $\tau_N$ (via Hopfield/TUR bounds);
   - Under overload, institutions do not collapse uniformly—they bifurcate into **Pre-Verified Equilibrium** (e.g., `DTCC T+1`, `94.55%` affirmation), **Dual-Track Priority Triage** (e.g., `NIST NVD + KEV`, `OR = 46.0×` separating critical clearance from unanalyzed tail buildup), or **Detection-Lag Scissors** (`OpenAlex` 1–4 yr right-censoring + synthetic feedback);
   - Adding this interaction component vector improves out-of-sample prediction of **triage abandonment and verification lag** beyond null (`M0`) and domain-specific rival models (`M1–M5`).

If an established hierarchical-queue model (e.g., Garicano 2000) or single-sector mechanism accounts for the same out-of-sample variance equally well or better (`F5`, `F6`), the surviving contribution is classified strictly as a **cross-domain empirical benchmark and operational synthesis**, not a new universal macro-historical law.

---

## 3. Open Full-Text Extraction Queue

Consistent with `research/TASKS.md` and `references/SCOPING_BIBLIOGRAPHY.md`, full-text reading and page-level extraction remain open before claiming primary verification for:
- **Methodological & Governance Core:** Deaton (2010), Ostrom (2010), Garicano (2000), Garicano & Rossi-Hansberg (2015), Little (1961), Kingman (1961), Brock & Carpenter (2007), VanderWeele & Ding (2017).
- **Historical Causal Identification:** Dittmar (2011), Becker, Pfaff & Rubin (2016), Rubin (2014), Osiander (2001), Croxton (1999), Philpott (2001), Berry (2006), Kornicki (1998).
