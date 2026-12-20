# References

Every work this engine synthesises, with its verification status as of
2026-12-20. Nothing here is claimed to be endorsed by the cited authors.

Verification vocabulary follows `upstream/research/PROGRAM_SPEC.md`:

| Status | Meaning |
| --- | --- |
| Metadata checked | Author, title, venue, volume, pages and year confirmed against a registration agency (Crossref) on 2026-12-20. |
| Metadata unchecked | Cited from the upstream repository or standard bibliography; not re-confirmed here. |
| Dataset terms checked | Licence and coverage confirmed from the owner's documentation (via `upstream/research/DATA_SOURCE_AUDIT.md` or the owner's own page). |

A metadata check confirms the citation exists and is described correctly. It
confirms nothing about whether the work supports the use made of it here.

## 1. Verification and error-correction dynamics

| # | Work | Status |
| --- | --- | --- |
| R1 | Hopfield, J. J. (1974). Kinetic proofreading: a new mechanism for reducing errors in biosynthetic processes requiring high specificity. *Proceedings of the National Academy of Sciences*, 71(10), 4135–4139. https://doi.org/10.1073/pnas.71.10.4135 | Metadata checked |
| R2 | McKeithan, T. W. (1995). Kinetic proofreading in T-cell receptor signal transduction. *Proceedings of the National Academy of Sciences*, 92(11), 5042–5046. https://doi.org/10.1073/pnas.92.11.5042 | Metadata checked |

R1 and R2 are the origin of the multi-stage proofreading trade-off used by
`hopfieldFloorPct` and `tauN`. The engine's *structure* (error falls
geometrically with stage count; latency rises linearly) follows R1. The
coefficients do not — see `docs/TRACEABILITY.md` §3.

## 2. Queueing and flow

| # | Work | Status |
| --- | --- | --- |
| R3 | Kingman, J. F. C. (1961). The single server queue in heavy traffic. *Mathematical Proceedings of the Cambridge Philosophical Society*, 57(4), 902–904. https://doi.org/10.1017/S0305004100036094 | Metadata checked |
| R4 | Little, J. D. C. (1961). A proof for the queuing formula: L = λW. *Operations Research*, 9(3), 383–387. https://doi.org/10.1287/opre.9.3.383 | Metadata checked |
| R5 | Allen, A. O. (1990). *Probability, Statistics, and Queueing Theory with Computer Science Applications* (2nd ed.). Academic Press. | Metadata unchecked |
| R6 | Hopp, W. J., & Spearman, M. L. (2001). *Factory Physics* (2nd ed.). McGraw-Hill. | Metadata unchecked |

R3 is the heavy-traffic approximation behind `kingmanIndex`. R5 and R6 are the
standard sources for the VUT (variance–utilisation–time) form that R3 implies;
the engine uses a simplified two-parameter version. R4 is the conservation
identity that makes backlog *age* measurable — the engine does not implement
it, which is a documented gap (§4).

## 3. Coupling, modularity and cascades

| # | Work | Status |
| --- | --- | --- |
| R7 | Perrow, C. (1984). *Normal Accidents: Living with High-Risk Technologies*. Basic Books. | Metadata unchecked |
| R8 | Simon, H. A. (1962). The architecture of complexity. *Proceedings of the American Philosophical Society*, 106(6), 467–482. | Metadata unchecked |

R7 supplies the interactive-complexity / tight-coupling argument behind
`cascadeRisk` and the "buffers amplify cascades" term. R8 supplies
near-decomposability, the basis for treating modularity as a mitigating
variable. Neither work proposes a quantitative risk score; the scoring
function is original to this engine.

## 4. Long-run scale and adaptation

| # | Work | Status |
| --- | --- | --- |
| R9 | von Foerster, H., Mora, P. M., & Amiot, L. W. (1960). Doomsday: Friday, 13 November, A.D. 2026. *Science*, 132(3436), 1291–1295. https://doi.org/10.1126/science.132.3436.1291 | Metadata checked |
| R10 | Panov, A. D. (2005). Scaling law of the biological evolution and the hypothesis of the self-consistent Galaxy origin of life. *Advances in Space Research*, 36(2), 220–225. | Metadata unchecked |
| R11 | Snooks, G. D. (1996). *The Dynamic Society: Exploring the Sources of Global Change*. Routledge. | Metadata unchecked |
| R12 | Korotayev, A. V. (2018). The 21st century Singularity and its Big History implications: A re-analysis. *Journal of Big History*, 2(3), 71–118. | Metadata unchecked |

R9 is cited in the upstream ledger as the disconfirmed hyperbolic baseline
(`FT-07`), not as support. R10–R12 supply the phase-transition compression
series used in Pilot 5. That pilot is historical background and is **not**
used by the `dtcc_t0` profile or by anything in `docs/CONXIAN_APPLICABILITY.md`.

## 5. Epistemic and generative-model degradation

| # | Work | Status |
| --- | --- | --- |
| R13 | Shumailov, I., Shumaylov, Z., Zhao, Y., Papernot, N., Anderson, R., & Gal, Y. (2024). AI models collapse when trained on recursively generated data. *Nature*, 631(8022), 755–759. https://doi.org/10.1038/s41586-024-07566-y | Metadata checked |

R13 is the model-collapse prior behind the "unverified tail" failure branch.
It is a motivating analogy, not a measurement used in any calculation.

## 6. Datasets

Licence and coverage as recorded in `upstream/data/README.md`; terms are the
owner's, and redistribution is not claimed here (see `PROVENANCE.md` §4).

| # | Source | Licence | Status |
| --- | --- | --- | --- |
| D1 | NIST National Vulnerability Database, CVE 2.0 annual feeds 2019–2026 — https://nvd.nist.gov/feeds/json/cve/2.0/ | US Government public domain (17 U.S.C. § 105) | Dataset terms checked |
| D2 | CISA Known Exploited Vulnerabilities catalog, version 2026.12.16 — https://www.cisa.gov/known-exploited-vulnerabilities-catalog | US Government public domain | Dataset terms checked |
| D3 | arXiv monthly submission statistics — https://arxiv.org/stats/get_monthly_submissions | Publisher usage statistics; no redistribution licence asserted | Dataset terms checked |
| D4 | OpenAlex works and retractions, grouped by publication year — https://api.openalex.org/ | CC0 1.0 | Dataset terms checked |
| D5 | Our World in Data population series (OWID / HYDE 3.3 / UN WPP 2024) — https://ourworldindata.org/population-growth | CC BY 4.0 | Dataset terms checked |
| D6 | Maddison Project Database 2023 — https://www.rug.nl/ggdc/historicaldevelopment/maddison/releases/maddison-project-database-2023 | CC BY 4.0; original papers must be cited when graphed | Dataset terms checked |
| D7 | Energy Institute *Statistical Review of World Energy*; Smil, V. *Energy and Civilization* | Mixed; citation only | Metadata unchecked |
| D8 | DTCC / SEC T+1 implementation reports (May 2024) | Public filings | Metadata unchecked |
| D9 | LBNL *Queued Up* interconnection study series | Public report | Metadata unchecked |

## 7. Known citation gaps

Recorded so that a reviewer finds them here rather than in review:

1. **No citation for the right-censoring / denominator-surge diagnosis**
   (`FT-05`, `FT-06`). The diagnosis is methodologically standard — it is the
   same problem as length-biased sampling and immortal-time bias in
   observational cohorts — but the upstream repository does not cite a
   methodological source. Recommended: a survival-analysis or
   epidemiologic-bias reference.
2. **No citation for the triage odds-ratio procedure.** `OR = 46.0` (95% CI
   26.3–80.5) is reported without stating the estimator, the stratification,
   or the clustering assumption. Recommended: state the test and interval
   method explicitly.
3. **No provenance for the numeric coefficients** in the engine. This is the
   largest gap and is set out in full in `docs/TRACEABILITY.md` §3.
4. **arXiv statistics have no asserted redistribution licence** (D3). Treat
   as link-only.

## 8. How to cite this repository

See `CITATION.cff`. Cite the upstream project as well as this extension; this
repository is a derivative, not a substitute. Cite the specific commit — see
`PROVENANCE.md` §1.
