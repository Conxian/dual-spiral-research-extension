# Attribution

This repository is a derivative of an existing open research project. It is
not the original work, it is not endorsed by the original author, and it does
not replace the original.

## 1. Upstream project

| Field | Value |
| --- | --- |
| Title | The Dual-Spiral Hypothesis: Verification-Dynamics Engine & Empirical Research Atlas |
| Author | Botshelo Mokoka |
| Repository | https://github.com/botshelomokoka/dual-spiral-hypothesis |
| Version | 1.1.0 (released 2026-12-17) |
| Commit vendored | `616829ce6e8bb64170dbfefcafc1588bd0c3cd03c4b9aacda668a01a10f7ba0b` (2026-12-20) |
| Code licence | MIT — see `LICENSE-CODE` |
| Research licence | CC BY 4.0 — see `LICENSE-RESEARCH.md` |

The vendored material is under `upstream/`. It is unmodified. Any file in that
directory is the upstream author's work; corrections and criticism of it belong
in `extension/` or upstream, not in place.

## 2. The research this engine synthesises

The engine is a combination of concepts drawn from other researchers. Those
researchers did not contribute to this engine, have not reviewed it, and are
not responsible for any claim made with it. Naming them credits the ideas; it
does not transfer authorship.

| Contribution to the engine | Originating work |
| --- | --- |
| Multi-stage proofreading; error falls geometrically with stages while latency rises | Hopfield (1974); McKeithan (1995) — R1, R2 |
| Heavy-traffic queueing delay as a function of utilisation and variability | Kingman (1961) — R3; VUT form in Allen (1990), Hopp & Spearman (2001) — R5, R6 |
| Conservation identity linking backlog count, arrival rate and waiting time | Little (1961) — R4 |
| Tight coupling and interactive complexity amplify cascades | Perrow (1984) — R7 |
| Modularity / near-decomposability mitigates coupling | Simon (1962) — R8 |
| Hyperbolic growth baseline (used as a disconfirmed null) | von Foerster, Mora & Amiot (1960) — R9 |
| Phase-transition compression series (historical background only) | Panov (2005); Snooks (1996); Korotayev (2018) — R10–R12 |
| Generative-model collapse as an analogy for unverified-tail degradation | Shumailov et al. (2024) — R13 |

Full citations, with verification status, are in `docs/REFERENCES.md`. Which
engine term came from which source, and which numbers are assumptions rather
than derivations, is in `docs/TRACEABILITY.md`.

**Read `docs/TRACEABILITY.md` §3 before quoting any coefficient.** Most numeric
constants in the engine are modelling choices. Attributing them to the
literature above would misrepresent that literature.

## 3. Data

The empirical pilots use public datasets owned by third parties: NIST, CISA,
arXiv/Cornell, OpenAlex, Our World in Data, the Maddison Project, the UN, and
the Energy Institute. Their terms are recorded in `docs/REFERENCES.md` §6 and
`upstream/data/README.md`.

**No third-party dataset is redistributed in this repository.** The ingestion
scripts are included so results can be regenerated from the owners' sources.
See `PROVENANCE.md` §4.

## 4. What Conxian contributed here

The original work in this repository is:

- the verification harness (`extension/verification/`) and its nine checks;
- the term-by-term traceability matrix (`docs/TRACEABILITY.md`);
- the defect report (`extension/UPSTREAM_REPORT.md`);
- the applicability assessment (`docs/CONXIAN_APPLICABILITY.md`);
- the provenance ledger and change record (`PROVENANCE.md`, `CHANGES.md`).

Nothing here is a new scientific result. It is an audit of an existing model
plus a statement of what Conxian will and will not do with it.

## 5. How to attribute

When citing this repository, cite upstream as well. Suggested form:

> Mokoka, B. (2026). *The Dual-Spiral Hypothesis: Verification-Dynamics Engine
> & Empirical Research Atlas* (Version 1.1.0, commit 616829c) [Computer
> software and research repository]. https://github.com/botshelomokoka/dual-spiral-hypothesis.
> CC BY 4.0 for research text, MIT for code.
>
> Conxian (2026). *Dual-Spiral Research Extension* (commit `<sha>`).
> https://github.com/Conxian/dual-spiral-research-extension. Audit and
> applicability assessment; no new scientific claims.

If you reuse a concept from §2, cite the originating work directly, not this
repository. If you reuse an engine coefficient, state that it is an
uncalibrated modelling assumption.

## 6. No endorsement

Neither Botshelo Mokoka, nor the upstream repository, nor any author in §2 has
reviewed, approved, or endorsed this repository, its findings, or any use
Conxian makes of them. Do not describe this work as peer-reviewed, validated,
or as representing the views of the cited researchers.

## 7. Corrections

If anything here misattributes a work, misstates a licence, or misdescribes the
upstream project, that is a defect. Open an issue or a pull request; the
correction will be made in place and recorded in `CHANGES.md`.
